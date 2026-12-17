# Evals: do agents build good screens with the library?

Six typical requests for new screens of the mobile app, run with Claude Code and scored. Use them to check whether a
change to the docs (specs, `CLAUDE.md`, design rules, recipes, skills) changes what agents build. Compare two runs;
one number on its own means little.

## Files
- `tasks.json`: the tasks. Prompts are phrased like a user would, without component names. `expect` lists the
  components a good answer uses.
- `run.mjs`: for each task it makes a throwaway copy of the last commit (a git worktree), runs `claude -p` in it,
  scores what changed and removes the copy.
- `score.mjs`: checks of the source. It works on any screens:
  `node evals/score.mjs apps/mobile/src/app/expense apps/mobile/src/features/expenses --task new-trip`.
- `results/<time>/`: not committed. `summary.md`, `results.json`, and per run the changed files, the score and what
  Claude returned.

## What is measured
| Metric | Meaning | Better |
| --- | --- | --- |
| `typecheck`, `tsErrors` | the app compiles; type errors usually mean made-up props or values | pass / 0 |
| `lintErrors` | errors of `npm run lint` in the changed files: React Native elements the library replaces, colours, made-up sizes, `dark:`, font weights (`score.json` lists them by rule) | 0 |
| `expected` | % of the task's expected components that were used | higher |
| `components` | library components imported | higher |
| `usesScreen` | the screens start from `Screen` or `LoadError` of `apps/mobile/src/lib/screen.tsx` | true |
| `states` | which of loading, empty and error the screens show | all that fit the task |
| `inlineStyles` | `style={{…}}`: sizes and colours outside the tokens | 0 |
| `restyled` | `className` changing a library control's colour, height, radius, padding or border | 0 |
| `libraryEdits` | files changed in `packages/` (the task only needs the app) | 0 |
| `otherEdits` | app files changed outside the task's folders (a tab, a test: fine; look at them) | low |
| `turns`, `costUsd`, `seconds` | effort | lower |

`components` and `expected` count imports in every changed file, so a changed tab screen adds its components too.
The checks read code. They don't judge layout, copy or behaviour, and the agent can't run a simulator here. Open the
screens of a few runs (`results/…/files`) or copy them into the app and look at them on the simulator.

## Running
Commit your changes first: the copies are made from the last commit. The copies share this checkout's `node_modules`.
The `claude` command is found on the PATH or inside the Claude app; set `CLAUDE_BIN` to use another one.

```bash
node evals/run.mjs --dry-run                   # set up one copy, print the command, run nothing
node evals/run.mjs --tasks trips               # one task, one agent session
node evals/run.mjs --variant both --repeat 2   # 6 tasks × with and without docs × 2 = 24 sessions
```

- `--variant no-docs` deletes the component specs, the component index, the design rules, the screen recipes, the
  Figma guidelines and the skills in the copy. It measures what the docs are worth. `CLAUDE.md` stays.
- Agents vary from run to run. Use `--repeat 2` or more and compare the averages.
- **Cost:** every run is a full agent session. `--budget` (default 5 USD) stops a run that costs more. Start with
  one task, and ask the owner before a full set.
- **When `claude` is not signed in** the run ends at once with "Not logged in" and costs nothing. The owner signs in
  once (run the command it uses, type `/login`). Until then a Claude Code session can run a task with a subagent
  in its own worktree, given exactly the prompt `run.mjs` builds, and score the changed files with `score.mjs`.
- The agent gets file tools, `npm run lint`, `npm run typecheck`, `npx eslint`, `npx tsc`, `npx jest`, the design
  rules list, `ls`, `cat`, `mkdir` and skills. No npm install, git, network or simulator.
