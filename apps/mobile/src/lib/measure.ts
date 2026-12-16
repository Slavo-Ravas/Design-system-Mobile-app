import { Platform, StyleSheet } from 'react-native';

type Host = {
  childNodes?: ArrayLike<Host>;
  getBoundingClientRect?: () => { x: number; y: number; width: number; height: number };
  __internalInstanceHandle?: { type?: unknown; memoizedProps?: Record<string, unknown> };
  nodeName?: string;
  textContent?: string;
};
export type Measured = Record<string, unknown> & { tag: string; d: number; x: number; y: number; w: number; h: number };

const KEYS = [
  'backgroundColor', 'color', 'fontSize', 'lineHeight', 'fontFamily', 'letterSpacing', 'opacity', 'boxShadow', 'fontStyle', 'textAlign',
  'borderRadius', 'borderTopLeftRadius', 'borderTopRightRadius', 'borderBottomLeftRadius', 'borderBottomRightRadius',
  'borderWidth', 'borderTopWidth', 'borderRightWidth', 'borderBottomWidth', 'borderLeftWidth',
  'borderColor', 'borderTopColor', 'borderRightColor', 'borderBottomColor', 'borderLeftColor',
  'borderStartStartRadius', 'borderStartEndRadius', 'borderEndStartRadius', 'borderEndEndRadius',
] as const;

/** Reads what is really on the screen: place, size, colors and type of every element under `root`. */
export function measureTree(root: unknown): Measured[] {
  const base = (root as Host).getBoundingClientRect?.();
  const out: Measured[] = [];
  if (!base) return out;
  const walk = (node: Host, depth: number) => {
    const rect = node.getBoundingClientRect?.();
    if (!rect) return;
    const props = node.__internalInstanceHandle?.memoizedProps ?? {};
    const style = (StyleSheet.flatten(props.style as never) ?? {}) as Record<string, unknown>;
    const entry: Measured = {
      tag: String(node.nodeName), d: depth, x: rect.x - base.x, y: rect.y - base.y, w: rect.width, h: rect.height,
    };
    for (const key of KEYS) if (style[key] !== undefined) entry[key] = style[key];
    for (const key of ['stroke', 'placeholder', 'placeholderTextColor', 'value', 'defaultValue', 'fill', 'strokeWidth']) {
      const value = props[key];
      if (typeof value === 'string' || typeof value === 'number') entry[key] = value;
      else if (value && typeof value === 'object') entry[key] = JSON.stringify(value);
    }
    const isText = /Text$|Paragraph/.test(entry.tag) && !/Input/.test(entry.tag);
    if (isText) entry.text = node.textContent;
    out.push(entry);
    if (!isText) for (const child of Array.from(node.childNodes ?? [])) walk(child, depth + 1);
  };
  for (const child of Array.from((root as Host).childNodes ?? [])) walk(child, 0);
  return out;
}

export function report(name: string, data: unknown) {
  return fetch(`http://localhost:8099/${Platform.OS}-${name}`, { method: 'POST', body: JSON.stringify(data) }).catch(() => console.warn('Start scripts/figma-compare/recv.mjs first.'));
}
