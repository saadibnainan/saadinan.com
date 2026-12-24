# saadinan.com v2

Inan's portfolio. Astro (static) on Cloudflare Workers static assets; one Worker route for the contact form;
the muted showcase loops on R2 at media.saadinan.com. All copy comes from `content/*.json` (rules in `CONTENT.md`).

## Commands
| | |
|---|---|
| `npm run dev` | dev server on :4321 (loops served from `public/media` → `media-out/`) |
| `npm run build` | build, then `check-content` (no phone numbers, every page has its twin), then the CV PDFs (fails past one A4 page) |
| `npm run check` | types for the site and the Worker |
| `npm run preview` | `wrangler dev`: the built site plus `/api/contact` on :8787 (secrets from `.dev.vars`) |
| `npm run media:encode` | `project-showcase/*.mp4` → muted 720p H.264 + AV1 loops and AVIF/WebP posters in `media-out/`, manifest in `src/data/media.json` |
| `npm run media:upload` | `media-out/` → R2 bucket `saadinan-media`, immutable cache |
| `npm run deploy` | build and `wrangler deploy` |

## The design
Idea: one PCB trace leaves the pad of the "n" in the mark, runs down the left gutter past a pad at every section, and ends under the email address. It draws as you scroll, its head on a spring (`src/motion/trace.ts`). Brand tokens from `assets/design-element/inan-brand-kit`, in OKLCH (`src/styles/tokens.css`). Hallmark stamp, waivers and dismissals at the top of `src/styles/site.css`.
Project pages carry the trace too, ending at the address; copying the address or sending the form runs a light along it (`trace:pulse`).
The PlotaViz demo replays real results: `scripts/export-demo.py` runs the released PlotaViz on its sample files and writes `src/data/plotaviz-demo.json`; re-run it after a PlotaViz release. `scripts/render-og.mjs` renders the project pages' link previews.
The avatar turns its head toward the pointer (`src/motion/avatar.ts`, a small WebGL bend of the one flat portrait), nods when a message is sent and shakes its head on the 404 page. The skills chip is `src/motion/chip.ts`; the experience list hangs on a branch drawn by `trace.ts`.
To show a version before it goes live: `npm run build && npx wrangler versions upload --preview-alias design`.
Every motion has a reduced-motion state; with JS off every word is still there.

## Music
The loops are muted (`-an` in the encode), so no music is distributed. If a version with sound is ever published, credit: "Happy Beats / Business Moves vol. N" by ende.app, CC BY 4.0. The credit line already sits under the case-page loops.

## Status (2026-12-10)
Live on saadinan.com and www (Worker `saadinan-v2`, custom domains in `wrangler.jsonc`), media on R2 at media.saadinan.com,
Turnstile and Resend secrets set. The site is indexable since 2026-12-24; only the Impressum, which shows the address from the git-ignored `.address.local`, is `noindex`.

Still open: an embedded or hardware project (Inan will supply it), and CONTENT.md §11.

## Private strings
`.banned.local` (gitignored) lists strings that must never appear in the built site, one per line, such as the home
address. `check-content` fails on any of them. Keep it out of git; the check itself must not publish them.

## Media
`scripts/encode-media.sh` can rotate a loop so it starts on a chosen second (`START`); PlotaViz starts at 3.75 s, on the app.
The masters in `project-showcase/` carry music and are not committed; the encode strips audio.

## The breadboard figure
`src/figures/` holds a Hairline figure (`breadboard.js`) on the unchanged MIT kernel (`kernel.js`, licence in `LICENSE-hairline`),
mounted beside "Open to" by `host.ts`. `figures/` is its bench copy: check a change with
`node ~/.claude/skills/hairline-create/look.mjs breadboard.js --answer 80,35,20 --edge 16,35,20 --edge 200,35,20` from there,
then copy it to `src/figures/`.

## Licence
The code is MIT licensed (see `LICENSE`). The written content, the avatar images and the CV are © Mohammad Saad Ibna Inan,
all rights reserved, and are not covered by the MIT licence. The Hairline kernel in `src/figures/` is MIT, © Lucas Marques
(`src/figures/LICENSE-hairline`).
