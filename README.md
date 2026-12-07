# Claude Invaders

Claude Invaders is a browser game based on the 1978 arcade classic **Space Invaders**, built with Next.js and TypeScript. Three tiers of Claude-themed aliens face off against a player cannon, with destructible bunkers and a mystery UFO.

The game and HUD are drawn from hand-authored pixel bitmaps on a transparent canvas over the cabinet bezel image.

## Controls

| Action | Keyboard                     | Touch                   |
| ------ | ---------------------------- | ----------------------- |
| Move   | Left / Right arrows or A / D | ◀ / ▶ on-screen buttons |
| Fire   | Space                        | ● on-screen button      |

Press fire on the title screen to start. On game over, press fire again to return to the title screen. Touch controls appear on devices with a coarse pointer.

## Gameplay

- A 5 × 11 alien formation drops a row at each screen edge and speeds up as aliens are destroyed. Clearing a wave restores the four bunkers and starts a faster wave.
- Shots from either side erode the bunkers and can pass through existing holes. Aliens also carve away bunker pixels as they march through.
- The mystery UFO awards 50, 100, 150, or 300 points based on the shot count for the current wave.
- You start with three lives and earn one extra life at 1,500 points. The game ends when you run out of lives or the formation reaches the cannon's row. Your browser saves your high score.

## Getting started

Use Node.js 26.13.1 or newer within the 26.x line and pnpm 12.26.0, as pinned in `package.json`.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to play.

## Scripts

| Script                    | Purpose                                          |
| ------------------------- | ------------------------------------------------ |
| `pnpm dev`                | Start the development server                     |
| `pnpm build`              | Build for production                             |
| `pnpm start`              | Serve the production build                       |
| `pnpm lint`               | Run ESLint                                       |
| `pnpm typecheck`          | Check types without emitting files               |
| `pnpm format`             | Format files with Prettier                       |
| `pnpm format:check`       | Check formatting and import order                |
| `pnpm test`               | Run Jest unit tests (alias for `pnpm test:unit`) |
| `pnpm test:unit`          | Run collision, input, and wave tests             |
| `pnpm test:unit:watch`    | Run Jest in watch mode                           |
| `pnpm test:unit:coverage` | Report Jest coverage                             |
| `pnpm test:e2e`           | Run the Playwright Chromium smoke test           |
| `pnpm commit`             | Create a Conventional Commit                     |

Install Chromium for Playwright with `pnpm exec playwright install chromium`. The smoke test checks that the canvas renders the title screen and pressing Space shows the player cannon. Playwright uses the dev server locally and reuses an existing server on port 3000 if available. With `CI` set, run `pnpm build` first so Playwright can start the production server.

## Production

Run `pnpm build` and then `pnpm start` to serve the production build locally. Next.js prerenders the game page, and gameplay runs in the browser.

The Dockerfile packages the standalone Next.js server with the static assets and runs on port 3000. To try the container locally, run the following from the repository root.

```bash
docker build -t claude-invaders .
docker run --rm -p 3000:3000 claude-invaders
```

The release workflow runs semantic-release on pushes to `main`. Release tags trigger Woodpecker to publish a Linux ARM64 image and update the GitOps deployment manifest.

## Credits

- Tomohiro Nishikado and Taito designed the original game (1978).
- Arcade sound effects sourced from a personal archive of the classic 9-sample set (UFO, shoot, explosion, invader-killed, 4-step march, extend-play).
- Alien character art and "Claude Invaders" theming created for this project.
