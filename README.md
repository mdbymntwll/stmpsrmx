# SOLITON / 0505

An instrument for persistence. Independent generative artwork by MNTWLL / Burv, after [ABX Stamps by Art Blocks](https://stamps.abx.io/). Not affiliated with or endorsed by Art Blocks.

Chaos is inevitable. Stillness is temporary. We are not unchanged by what we endure. We continue nonetheless.

## Source Study 007
[Open Soliton](https://mdbymntwll.github.io/stmpsrmx/?stamp=505&v=7). The app retrieves authentic Stamp artwork by ID, preferring read-only Base tokenURI calls with official SVG API fallback. No image upload, wallet, transaction or backend.

Six independent block configurations are saved automatically in browser localStorage per Stamp ID (when available). Selecting another block does not reset previous edits. All six applies only the setting changed; mixed values are labeled MIXED. Reset selected restores only the current target. Share links encode all six settings and current phases, and reopen paused.

- Lines/hatch: traveling waves and rotation -180 to 180 degrees.
- Dots: grid-to-starfield displacement, outward depth motion and trails.
- Solid: adjustable animated grain/noise (0 disables added noise).
- Squiggle: original path, gentle movement and custom/spectrum colors traveling by arc length.
- Outline: restrained darkness and color.
- Original ink retains source palette; starfield deliberately uses a dark space background and light particles as Flow increases.
- PNG: current artwork view. GIF: remix animation, about 3 seconds, 12 fps, max 480 px, 256-color palette, repeats but may jump at loop boundary. Encoding stays local; uncompressed-style literal GIF coding can result in several MB. No file hosting.

## Studio controls (007)
Artwork-first two-column desktop layout and stacked mobile layout, click the artwork or use the six-block selector to edit. Presets: Stillness, Calm, Persistence, Chaos, Spectrum. Randomize uses bounded, fill-aware settings. Presets and Randomize apply to the selected target and skip locked blocks; locks are local per Stamp and do not prevent direct edits or explicit reset. Undo composition restores the previous bulk preset/randomize/reset (up to 30 session steps), not every individual knob movement. Named presets save all six configurations locally (30 per Stamp); applying one respects scope and locks. Fullscreen available where browser supports it. Existing 006 local settings preserved.

User confirmed 006 artwork editing and PNG/GIF export worked. 007 leaves the rendering, source retrieval and GIF encoder unchanged. Seven grouped preset/lock checks and 36 fill/preset combinations passed in isolated JS; actual UI/browser regression tests pending.

## Run / test
Serve repository with `python3 -m http.server 8000`, open http://localhost:8000. Run `node --test tests/*.test.cjs` for regression suites.

Study 006 validation: JS syntax, six state checks, and two decoded GIF fixture frames passed in isolated JS. Live browser/GIF export and mobile performance still need testing. Direct on-chain layout calls are labeled verified only when returned blocks match parsed SVG; exact layout ABI and live RPC still unverified independently. Vector effects may change original print texture.

## Official source
- [Remix documentation](https://stamps.abx.io/remix)
- [Stamp documentation](https://stamps.abx.io/llms.txt)
- [Genesis 505](https://stamps.abx.io/stamps/505)
- [SVG API](https://stamps.abx.io/api/stamps/505?format=svg)
- [Metadata API](https://stamps.abx.io/api/stamps/505)
- [Anniversary JS generator](https://stamps.abx.io/remix/anniversary.js)
- [Full renderer](https://stamps.abx.io/remix/render.ts)
- [Generator vectors](https://stamps.abx.io/remix/anniversary-vectors.json)
- [ABX protocol](https://github.com/ArtBlocks/abx)

Art CC0; Stamp contracts LGPL-3.0; Stamp Echo MIT per upstream documentation. Trademark rights reserved. No upstream generator vendored; inspect its software license before redistribution. No license selected yet for Soliton code.

See docs/MVP.md for the development plan and revisions.
