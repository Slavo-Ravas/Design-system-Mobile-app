// Starts a prototype in the mobile app (DESIGN_SYSTEM.md, 1.2): the folders of one assignment, named like its branch.
//   node scripts/new-prototype.mjs <name>     lowercase kebab-case, e.g. orb-142-trip-report
// Creates
//   docs/research/<name>/README.md            source, status, decisions, open questions (ui-design-flow fills it)
//   apps/mobile/src/app/<name>/_layout.tsx    the prototype's stack and its tool: one small button that opens a sheet
//                                             with the variant switch and every state (lib/prototype-tools.tsx)
//   apps/mobile/src/app/<name>/states.tsx     the "All states" screen, where the prototype opens
//   apps/mobile/src/features/<name>/states.ts the list of states and the screens with variants, used by both
//   a line in apps/mobile/src/features/prototypes.ts, the list on the Prototypes screen (not ready for a client yet)
//   apps/mobile/src/features/<name>/          made-up data, queries and the prototype's own parts
// A prototype is a folder of routes in the one app, not an app of its own: each app would need its own native build.
// Routes outside the sign-in guard in app/_layout.tsx open without signing in, which is what a prototype wants.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const name = process.argv[2];
if (!name || !/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name)) {
  console.error('Use: node scripts/new-prototype.mjs <name>   (lowercase kebab-case, e.g. orb-142-trip-report)');
  process.exit(1);
}
const routes = join(ROOT, 'apps/mobile/src/app', name);
if (existsSync(routes)) {
  console.error(`apps/mobile/src/app/${name} already exists.`);
  process.exit(1);
}
const title = name.replace(/^[a-z]+-\d+-/, '').replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());
const today = new Date().toISOString().slice(0, 10);

const files = {
  [`docs/research/${name}/README.md`]: `# ${title}

| | |
|---|---|
| Source | <Jira link or "brief from <who>, ${today}"> |
| Branch | \`${name}\` |
| Status | Phase 1 — Understanding |
| Prototype | \`apps/mobile/src/app/${name}/\`, all states: \`<scheme>://${name}/states\` |
| Figma page | — |

## Decisions

## Open questions

## Glossary

## For the library
`,
  [`apps/mobile/src/features/${name}/states.ts`]: `import type { PrototypeState } from '../../lib/prototype-tools';

/** Every screen, variant and state of the prototype: what it shows and how it comes up in real use. */
export const states: PrototypeState[] = [
  // { title: 'List · Empty', description: 'No trips yet, the first visit.', href: '/${name}?state=empty' },
];

/** Screens with variants a, b and c (phase 4), e.g. '/${name}/list'. Empty once one variant is chosen. */
export const variantScreens: string[] = [];
`,
  [`apps/mobile/src/app/${name}/_layout.tsx`]: `import { Stack } from 'expo-router';
import { View } from 'react-native';

import { states, variantScreens } from '../../features/${name}/states';
import { PrototypeTools } from '../../lib/prototype-tools';

export default function PrototypeLayout() {
  return (
    <View className="flex-1">
      <Stack screenOptions={{ headerShown: false }} />
      <PrototypeTools name="${name}" states={states} variantScreens={variantScreens} />
    </View>
  );
}
`,
  [`apps/mobile/src/app/${name}/states.tsx`]: `import { Item, ItemGroup } from '@vacuumlabs/mobile-ui';
import { router } from 'expo-router';

import { states } from '../../features/${name}/states';
import { goBack } from '../../lib/go-back';
import { Screen } from '../../lib/screen';

/** The prototype's first screen: every screen, variant and state, one tap each. */
export default function States() {
  return (
    <Screen title="All states" onBackPress={goBack}>
      <ItemGroup className="-mx-4">
        {states.map((state) => (
          <Item key={state.title} title={state.title} description={state.description} onPress={() => router.push(state.href)} />
        ))}
      </ItemGroup>
    </Screen>
  );
}
`,
};

for (const [path, text] of Object.entries(files)) {
  mkdirSync(dirname(join(ROOT, path)), { recursive: true });
  writeFileSync(join(ROOT, path), text);
  console.log(`Created ${path}`);
}
const list = join(ROOT, 'apps/mobile/src/features/prototypes.ts');
const entry = `  { name: '${name}', title: '${title}', description: '', start: '/${name}/states', ready: false },\n`;
writeFileSync(list, readFileSync(list, 'utf8').replace(/\];\n$/, `${entry}];\n`));
console.log('Added to apps/mobile/src/features/prototypes.ts');
console.log(
  `Next: build the screens in apps/mobile/src/app/${name}/, list each state and the screens with variants in features/${name}/states.ts, and add the screens to apps/mobile/src/a11y.test.tsx. Reload the app to see the new folder.`,
);
