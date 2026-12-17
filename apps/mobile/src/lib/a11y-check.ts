// Checks what VoiceOver and TalkBack get from a rendered screen, in tests (`src/a11y.test.tsx`). It reads the host tree
// of @testing-library/react-native, so it needs no simulator. It finds what code can see: controls without a role,
// a name or their state, fields without a label, images without a description, controls inside controls.
// It cannot see touch size, contrast, reading order or how a screen sounds. Check those on a device (design rule A-01).
import { screen } from '@testing-library/react-native';

type Node = { type: unknown; props: Record<string, any>; children: (Node | string)[] };

const INTERACTIVE = new Set(['button', 'link', 'tab', 'switch', 'checkbox', 'radio', 'menuitem', 'combobox', 'adjustable', 'slider', 'togglebutton', 'spinbutton', 'searchbox']);
const STATEFUL: Record<string, string> = { switch: 'checked', checkbox: 'checked', radio: 'checked', tab: 'selected', togglebutton: 'checked' };

const role = (props: Node['props']): string | undefined => props.role ?? props.accessibilityRole;
const hidden = (props: Node['props']) =>
  props['aria-hidden'] === true || props.accessibilityElementsHidden === true || props.importantForAccessibility === 'no-hide-descendants';
const label = (props: Node['props']) =>
  props['aria-label'] ?? props.accessibilityLabel ?? props['aria-labelledby'] ?? props.accessibilityLabelledBy;

function text(node: Node | string): string {
  if (typeof node === 'string') return node;
  if (hidden(node.props)) return '';
  return node.children.map(text).join(' ');
}

const describe = (node: Node, name: string) =>
  `${role(node.props) ?? String(node.type)}${name ? ` "${name.trim().slice(0, 40)}"` : ''}${node.props.testID ? ` #${node.props.testID}` : ''}`;

/** The problems of the screen rendered now; an empty list means none were found. */
export function a11yProblems(root: Node = (screen as unknown as { root: Node }).root): string[] {
  const problems: string[] = [];
  const visit = (node: Node | string, insideControl: string | null) => {
    if (typeof node === 'string' || hidden(node.props)) return;
    const { props } = node;
    const kind = role(props);
    const pressable = Boolean(props.onPress || props.onLongPress || props.onClick);
    const control = pressable || (kind !== undefined && INTERACTIVE.has(kind));
    const name = String(label(props) ?? text(node)).trim();
    let inside = insideControl;
    if (control && props.accessible !== false) {
      const what = describe(node, name);
      if (!kind) problems.push(`${what}: can be pressed but has no role (button, link, tab, switch…)`);
      if (!name) problems.push(`${what}: has no name. Give it a label (icon-only buttons need accessibilityLabel)`);
      const state = kind ? STATEFUL[kind] : undefined;
      const states = { ...props.accessibilityState, ...(props['aria-checked'] !== undefined && { checked: props['aria-checked'] }), ...(props['aria-selected'] !== undefined && { selected: props['aria-selected'] }) };
      if (state && states[state] === undefined) problems.push(`${what}: does not say if it is ${state}`);
      if (insideControl) problems.push(`${what}: is inside ${insideControl}, so screen readers cannot reach it on its own`);
      inside = what;
    }
    if (node.type === 'TextInput' && !label(props)) problems.push(`field${props.placeholder ? ` "${props.placeholder}"` : ''}: has no label. Put it in a Field with a label, or give it accessibilityLabel (a placeholder is not a label)`);
    if ((node.type === 'Image' || kind === 'img' || kind === 'image') && props.accessible !== false && !label(props)) {
      problems.push(`${describe(node, '')}: an image without a description. Describe it, or hide it from screen readers if it is decoration`);
    }
    for (const child of node.children) visit(child, inside);
  };
  visit(root, null);
  return [...new Set(problems)];
}
