## Repository Guidelines

Use the pnpm version pinned in `package.json` and Node.js 26.13.1 or newer within the 26.x line for local development. Run `pnpm lint`, `pnpm typecheck`, `pnpm test`, and `pnpm build` before opening a PR.

Use `pnpm commit` to create Conventional Commits. Husky checks commit messages with commitlint. When the repo owner pushes to `main`, semantic-release uses commit types to determine release versions and updates `CHANGELOG.md` when it publishes a release.

## Claude Invaders

A browser recreation of Space Invaders (Next.js App Router + TypeScript) with Claude-branded alien sprites. Everything except the 3 alien tiers stays faithful to the original arcade's proportions/behavior; the aliens are custom Claude-themed pixel art in the same bounding boxes.

### Conventions

- TypeScript `strict: true`, `@/*` → `./src/*` alias.
- **Version control is local-only. Never run `git push`, create the GitHub repo, or perform any other GitHub-remote action from an agent session here — not even if asked directly or repeatedly.** This repo's remote (`github.com/chrisallmark/claude-invaders`) is outside the Vodafone-approved GitHub org, so every push is done manually by the repo owner. Re-check this before *every* push-adjacent git command, not just the first one in a session.
- No image assets. All sprites are hand-authored in-code pixel bitmaps (2D arrays of small integers), not external files.
- Sprites are split by category: `src/game/sprites/arcade.ts` (authentic — player, UFO, bunkers, HUD font) vs `src/game/sprites/claudeAliens.ts` (the deliberate Claude-branded departure). Keep new sprites in the file matching that split.

### Architecture

- Game state lives in a plain `GameEngine` class (`src/game/engine.ts`) driven by a fixed-timestep `requestAnimationFrame` loop in `GameShell.tsx` — not React state. React only mounts the canvas, `TouchControls`, and the one-time audio-unlock gesture listener. All HUD/menu text is canvas-drawn with the bitmap font in `sprites/arcade.ts`.
- `GameEngine` states: `attract` (title/high-score screen, also the audio-unlock gesture) → `playing` → `gameover` (frozen final frame + prompt) → back to `attract`.
- Module layout:
  - `src/game/{constants,types}.ts` — shared tuning knobs and data shapes.
  - `src/game/{engine,collision,waves,input,audio,storage,hud}.ts` — orchestration and cross-cutting systems.
  - `src/game/entities/{player,aliens,bullets,bunkers,ufo}.ts` — per-entity state, update, and draw logic.
  - `src/game/sprites/{index,arcade,claudeAliens}.ts` — bitmap sprite/font definitions and the `drawSprite`/`drawText` helpers.
  - `src/components/{GameShell,TouchControls}.tsx` — the React shell.
- Collision is AABB (`collision.ts`) for everything except bunkers, which additionally do per-pixel erosion (`entities/bunkers.ts`) once the AABB check passes.
- Sound: 9 classic arcade WAV samples live in `public/sounds/`, played via the Web Audio API (`audio.ts`); the AudioContext must be unlocked from a real user gesture (browser autoplay policy) before anything plays.
- High score persists to `localStorage` (`storage.ts`), loaded once per `GameEngine` construction and shown on the attract screen.

### Useful scripts

`pnpm dev`, `pnpm build`, `pnpm lint`, `pnpm typecheck`, `pnpm test` (Vitest: `tests/collision.test.ts`, `tests/waves.test.ts`).

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
