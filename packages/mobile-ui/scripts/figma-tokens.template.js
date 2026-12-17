// The part of figma-tokens.mjs that runs inside Figma. `known` and `fingerprint` are printed above it.
const KEPT = {
  '1. TailwindCSS': ['primitive', ['spacing', 'border-radius', 'border-width', 'opacity']],
  '2. Theme': ['theme', ['font', 'elements', 'text', 'font-weight', 'radius', 'shadow', 'drop-shadow']],
  '3. Mode': ['color', ['base', 'alpha', 'custom']],
};
// Standard Tailwind lists and headings of web pages. The library uses none of them.
const IGNORED = {
  '1. TailwindCSS': ['breakpoint', 'max-width', 'tailwind colors', 'width', 'height', 'min-width', 'line-height', 'stroke-width'],
  '2. Theme': ['colors', 'breakpoint', 'container', 'blur', 'inset-shadow'],
  '4. Custom': ['heading-xl', 'heading-lg', 'heading-md', 'heading-sm', 'container-padding-x', 'section-padding-y', 'section-title-gap-xl', 'section-title-gap-lg', 'section-title-gap-md', 'section-title-gap-sm'],
};
const collections = await figma.variables.getLocalVariableCollectionsAsync();
const variables = await figma.variables.getLocalVariablesAsync();
const byId = Object.fromEntries(variables.map((v) => [v.id, v]));
const collectionOf = (v) => collections.find((c) => c.id === v.variableCollectionId);
const two = (n) => Math.round(n * 255).toString(16).padStart(2, '0');
const plain = (value) => {
  if (typeof value === 'number') return +value.toFixed(3);
  if (typeof value !== 'object') return value;
  return `#${two(value.r)}${two(value.g)}${two(value.b)}${value.a === undefined || value.a >= 1 ? '' : two(value.a)}`;
};
const resolve = (variable, modeId) => {
  let value = variable.valuesByMode[modeId];
  let from = null;
  while (value?.type === 'VARIABLE_ALIAS') {
    const target = byId[value.id];
    if (!target) throw new Error(`${variable.name} points to a variable from another file or a deleted one`);
    from = target.name;
    value = target.valuesByMode[target.variableCollectionId === variable.variableCollectionId ? modeId : collectionOf(target).defaultModeId];
  }
  return { value: plain(value), from };
};

const found = { color: {}, theme: {}, primitive: {} };
const unknownGroups = new Set();
for (const v of variables) {
  const collection = collectionOf(v);
  const prefix = v.name.split('/')[0];
  const [group, prefixes] = KEPT[collection.name] ?? [];
  if (!prefixes?.includes(prefix)) {
    if (!IGNORED[collection.name]?.includes(prefix)) unknownGroups.add(`${collection.name}: ${prefix}`);
  } else if (group === 'color') {
    const mode = (name) => resolve(v, collection.modes.find((m) => m.name === name).modeId);
    const light = mode('Light');
    const dark = mode('Dark');
    found.color[v.name] = { light: light.value, dark: dark.value, from: { light: light.from, dark: dark.from } };
  } else {
    found[group][v.name] = resolve(v, collection.defaultModeId).value;
  }
}
const changed = Object.fromEntries(Object.entries(found).filter(([name, group]) => fingerprint(group) !== known[name]));
return { same: Object.keys(changed).length === 0 && unknownGroups.size === 0, unknownGroups: [...unknownGroups], ...changed };
