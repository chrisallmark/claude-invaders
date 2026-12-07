# Repository Guidelines

Use Node.js 26.13.1 or newer within the 26.x line and the pnpm version pinned in `package.json`. Before handing off changes for a PR, run `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm test:unit`, `pnpm build`, and `pnpm test:e2e`. Use Prettier for formatting and import order. Jest covers collision, input, and wave behavior in `tests/`. The Playwright smoke test in `e2e/` checks that the title renders on the canvas and pressing Space starts play in Chromium. Playwright uses the dev server locally and the production server in CI.

**Version control is local-only for agent sessions. Never run `git push`, create the GitHub repo, or perform any other GitHub-remote action here, even if asked directly or repeatedly.** The remote (`github.com/chrisallmark/claude-invaders`) is outside the Vodafone-approved GitHub org. The repo owner handles every push manually. Re-check this rule before every push-adjacent git command.

Use `pnpm commit` to create Conventional Commits. Husky runs commitlint on commit messages. When the repo owner pushes to `main`, the release workflow runs semantic-release. For qualifying commits, it updates `CHANGELOG.md` and the package version, creates a release tag, and publishes a GitHub release. The tag triggers Woodpecker to build and publish the Linux ARM64 container and update the GitOps deployment manifest.

## Claude Invaders

Claude Invaders is a browser game based on Space Invaders, built with the Next.js App Router and TypeScript. The three alien tiers use custom Claude-themed sprites within the original sprite dimensions.

- Keep TypeScript strict and use the `@/*` alias for `src/*`.
- Keep gameplay sprites and the HUD font as hand-authored pixel bitmaps. Put arcade sprites and the font in `src/game/sprites/arcade.ts` and Claude alien sprites in `src/game/sprites/claudeAliens.ts`. The separate cabinet bezel image lives at `public/images/claude-invaders.png`.
- Read the relevant local Next.js guide in `node_modules/next/dist/docs/` before writing code.

## Architecture

- `src/app/page.tsx` mounts `GameShell`. The shell positions a transparent 224 × 256 logical-pixel canvas over the cabinet bezel and runs `GameEngine` at a fixed 60 Hz timestep using `requestAnimationFrame`.
- `GameEngine` owns the gameplay state and draws the HUD, title screen, and game-over prompt on the canvas. Fire starts play from `attract` and returns the frozen `gameover` screen to `attract`.
- `src/game/input.ts` shares a mutable input state between keyboard handlers and `TouchControls`. The shell unlocks Web Audio on a key or pointer gesture. `src/game/audio.ts` loads nine WAV samples from `public/sounds/`.
- `src/game/constants.ts` and `src/game/types.ts` hold shared tuning and types. `src/game/waves.ts` controls march timing, and `src/game/entities/` holds player, alien, bullet, bunker, UFO, and explosion logic.
- `src/game/collision.ts` provides axis-aligned bounding-box checks. Bunkers also use pixel-level damage and erosion in `src/game/entities/bunkers.ts`.
- `src/game/storage.ts` stores the high score in `localStorage`. The engine loads it when constructed and writes a new record at game over.
- `next.config.mjs` enables standalone output. The Docker image runs the generated server and includes `public/` and `.next/static/` for the bezel, sounds, and client assets.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
