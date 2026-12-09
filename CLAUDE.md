# CLAUDE.md: JobTrack React demo

Code rules for this repo. Figma rules (tokens, naming, component builds) live in the design `CLAUDE.md` at `~/Documents/Claude/Projects/JobTrack/CLAUDE.md`. Status and tickets live on the Notion **JobTrack Board**. If this file and Notion disagree, trust Notion and say so.

## Source of truth

- **Figma-first.** Figma is the source of truth for tokens, text styles, component names, props and variants. Code follows Figma with the same names and no transformation layer.
- Don't build a component Figma doesn't have, except the on-demand headless builds (Slider, Accordion) named in Notion Pipeline Standards.
- When code can't match Figma yet, add a row to the Notion **Code drift** page with the ticket key.
- Every story links its Figma node with addon-designs.

## Working agreement

- One ticket (`JT-n`) per chat. Read the ticket, restate the goal and acceptance criteria, then start.
- Claude names the branch `jt-<n>-<slug>`. **Josh runs all git commands** (branch, add, commit, push, PR, merge). Don't write code until Josh confirms the branch exists. Never push to `main`.
- Give one step at a time and wait for the result. When Josh asks for a set (for example add, commit and push), give all of it at once.
- Name the IntelliJ terminal and the repo (**jobtrack**) for every command. Terminals already sit in the right folder, so never prefix `cd`. For UI steps, name exactly where to click.
- Fix every warning, including pre-existing ones. Grep the code before trusting line numbers in a ticket.
- When a ticket has real design choices, investigate and report first, then implement after Josh answers.
- Keep explanations short: what was built, what to check, decisions needed.

## pnpm and dependencies

- pnpm only. Never npm or npx; use `pnpm exec` and `pnpm dlx`.
- `minimumReleaseAge: 10080` (7 days) in `pnpm-workspace.yaml`. Check npm publish dates before planning a bump. A ticket waiting on the cooldown is **Blocked** on the board, with the date it becomes installable.
- Josh runs installs on his Mac (native binaries). Claude edits `package.json` and config files.

## Checks

- Before a commit: `pnpm check` (format:check, lint, typecheck, test, build). `build-storybook` stays out of `check`; CI runs it. Claude can run Prettier, ESLint and `tsc --noEmit` through `node node_modules/...` from the folder-access shell, but not Vite or Storybook builds that need macOS binaries. Josh runs those.
- Unit tests: Vitest `unit` project in `vite.config.ts`, jsdom + React Testing Library, files `src/**/*.test.{ts,tsx}`. pnpm is pinned via `packageManager`; bump it only past the cooldown.
- Planned: CI and a ruleset on `main` (JT-22), a lockfile audit with expiring exceptions (JT-23), Storybook a11y and story tests (JT-24), Chromatic with a snapshot budget (JT-25). Update this section as each lands.

## Data

- Stories, tests, commits, PRs and Notion tickets use **sample data only**. No real company names, contacts or salary details. Chromatic (later) uploads stories to its servers.

## Pull requests and close-out

- PR and commit titles start with the ticket key: `JT-21: add typecheck and check scripts`.
- PR headings in order: `## What`, topic sections, `## Checked locally`, `## Not in this PR`. Plain bullets.
- After the merge: board Status to Shipped with a "Shipped (date)" section, a Decisions Log line for any architecture or scope decision, and a Code drift row if code still differs from Figma. Superseded plans go to the Notion Archive page, never deleted.
