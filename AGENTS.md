<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Repository Guidelines

Use the pnpm version pinned in `package.json` and Node.js 26.13.1 or newer within the 26.x line for local development. Run `pnpm lint`, `pnpm typecheck`, `pnpm test`, and `pnpm build` before opening a PR.

Use `pnpm commit` to create Conventional Commits. Husky checks commit messages with commitlint. Pushes to `main` run semantic-release, which uses commit types to determine release versions and updates `CHANGELOG.md` when it publishes a release.
