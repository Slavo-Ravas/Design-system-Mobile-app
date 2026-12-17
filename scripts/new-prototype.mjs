// Starts a prototype in the mobile app (DESIGN_SYSTEM.md, 1.2): the folders of one assignment, named like its branch.
//   node scripts/new-prototype.mjs <name>     lowercase kebab-case, e.g. orb-142-trip-report
// Creates
//   docs/research/<name>/README.md            source, status, decisions, open questions (ui-design-flow fills it)
//   apps/mobile/src/app/<name>/states.tsx     the "All states" screen: every screen, variant and state, one tap each
//   apps/mobile/src/features/<name>/          made-up data, queries and the prototype's own parts
// A prototype is a folder of routes in the one app, not an app of its own: each app would need its own native build.
// Routes outside the sign-in guard in app/_layout.tsx open without signing in, which is what a prototype wants.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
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
  [`apps/mobile/src/app/${name}/states.tsx`]: `import { Item, ItemGroup } from '@vacuumlabs/mobile-ui';
import { type Href, router } from 'expo-router';

import { goBack } from '../../lib/go-back';
import { Screen } from '../../lib/screen';

/** Every screen, variant and state of the prototype: what it shows and how it comes up in real use. */
const states: { title: string; description: string; href: Href }[] = [
  // { title: 'List · Empty', description: 'No trips yet, the first visit.', href: '/${name}?state=empty' },
];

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
  [`apps/mobile/src/features/${name}/.gitkeep`]: '',
};

for (const [path, text] of Object.entries(files)) {
  mkdirSync(dirname(join(ROOT, path)), { recursive: true });
  writeFileSync(join(ROOT, path), text);
  console.log(`Created ${path}`);
}
console.log(`Next: build the screens in apps/mobile/src/app/${name}/, list each state in states.tsx and add the screens to apps/mobile/src/a11y.test.tsx.`);
