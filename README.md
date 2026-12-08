# JobTrack

The React demo for the JobTrack design system: an M3-informed design system for SaaS web apps, built in Figma first and implemented in React for a portfolio demo.

**Figma is the source of truth.** Tokens, text styles, component names, props and variants come from the Figma libraries, and the React code follows them with the same names. Where the code can't match Figma yet, it's logged on the Notion "Code drift" page.

## Tech stack

- React 19, TypeScript 5.9, Vite 8
- Storybook 10.6 (react-vite) with addon-docs and addon-designs, which links each story to its Figma node
- ESLint 10 and Prettier
- pnpm, with a 7-day install cooldown

## Getting started

Use **pnpm only**, never npm or npx (use `pnpm exec` and `pnpm dlx` instead).

```bash
pnpm install
pnpm dev
```

`pnpm-workspace.yaml` sets `minimumReleaseAge: 10080`, so pnpm only installs versions published at least 7 days ago. Check a package's npm publish date before planning an upgrade.

## Scripts

| Script                 | What it does                                   |
| ---------------------- | ---------------------------------------------- |
| `pnpm dev`             | Start the Vite dev server                      |
| `pnpm build`           | Type-check (`tsc -b`) and build for production |
| `pnpm preview`         | Serve the production build                     |
| `pnpm lint`            | Run ESLint                                     |
| `pnpm format`          | Format everything with Prettier                |
| `pnpm format:check`    | Check formatting without writing               |
| `pnpm storybook`       | Start Storybook on port 6006                   |
| `pnpm build-storybook` | Build static Storybook                         |

Run `pnpm format:check`, `pnpm lint` and `pnpm build` before committing, and fix every warning, including ones that were already there. A single `pnpm check`, tests and CI are planned in JT-21 and JT-22.

## Stories and data

Stories and tests use **sample data only**. No real company names, contacts or salary details go into stories, tests, commits or PRs.

## How work is tracked

- **JobTrack Board** (Notion, keys `JT-n`): open and in-flight tickets.
- **Project Instructions** (Notion): the working agreement, statuses and close-out steps.
- **Pipeline Standards** (Notion): how tokens and components move from Figma to React.
- **Decisions Log** (Notion): architecture and scope decisions.

Branches are named `jt-<n>-<slug>`. PR and commit titles start with the ticket key (`JT-21: …`). `main` only changes through a pull request.

See [CLAUDE.md](CLAUDE.md) for the rules Claude follows in this repo.
