# Soliton / Genesis 0505 — MVP 0.1
Status: v0.1.0 beta candidate on main; live smoke test pending, not a finished MVP. Artist MNTWLL; development Burv. Independent of Art Blocks.

## Intent
Explore how individual identity persists through chaos, stagnation and transformation. The original squiggle is the persistent signal; the six regions form a changing environment. Genesis is Stamp 505, but all claimed Stamp IDs should be supported.

## Product
A responsive, wallet-free web instrument with authentic ABX artwork. Load by ID, with local SVG or raster import as a fallback. Monochrome, industrial controls and restrained blue accents; desktop four-across and mobile two-by-two controls. No fake stamps.

## Controls
All ranges 0–100. Darkness (50): tonal weight; Gradient (25): moving tonal modulation; Speed (30): animation clock, zero freezes; Flow (25): amplitude of rhythmic spatial displacement. Keep signal recognizable at extremes. Provide original comparison, pause, reset, keyboard and touch support. Respect reduced motion; avoid flashes. Disturbances should leave slowly dissipating session-local traces; reset clears them.

## Architecture
1. Fetch https://stamps.abx.io/api/stamps/{id} for seed/metadata and ?format=svg for original artwork. Treat the documented CORS behavior as unverified until live testing.
2. Use the official generator or read the deployed generator layout, not computer vision or a fabricated pattern generator. Source: https://stamps.abx.io/remix/anniversary.js and https://stamps.abx.io/remix/IAnniversaryGenerator.sol. Confirm license before vendoring JS.
3. Native layout coordinates are tenths of pixels; square art uses 2120 x 1400, tall art 1520 wide. Determine dimensions from actual source; scale after generation, never re-roll at arbitrary dimensions. layout returns six (x,y,w,h,fill) tuples. Fill 0 solid, 1 hatch, 2 dots, 3 lines, 4 outline, 5 squiggle. Match behavior by type, not position. Preserve original paths and ink including lucky blue.
4. Use clipped per-region effects; isolate original squiggle and maintain contrast. Treat fetched SVG as untrusted, render as an image or sanitize with strict allowlist before inline DOM use. Do not execute downloaded scripts blindly. No private keys, wallet or server upload.
5. Export PNG, then reproducible presets/share URLs (Stamp ID, settings, seed/time if needed). Local image files stay local. URL shares should not imply ownership.

## Mainnet read-only reference
Chain 8453. Collection: 0x2EFfb886f87619A56a422DE63Ca963AC91DEcfFA
Renderer: 0x181d206DdFb58563f137B48d103AC09cfc8237eD
Generator: 0xa175eA1391371fC866a7a4C197a006442fD625AD
Public RPC: https://mainnet.base.org
Renderer stampSvg(collection,id) returns bytes; seedOf(collection,id) returns seed. tokenURI returns SVG in metadata. Use read-only calls, no signing.

## Milestones
- [x] Source-first specification and whole-image prototype
- [x] Implement direct read-only ERC-721 tokenURI fallback through Base RPC
- [ ] Verify actual 505 SVG and metadata response; test multiple IDs including tall and lucky variants
- [x] Inspect owner-supplied official generator, renderer and upstream vectors; implement source SVG layout adapter
- [x] Validate layout classification against square and tall vector-derived fixtures (not full generator hash parity)
- [x] Implement clipped region effects, fill-dependent flow and stationary protected squiggle for supported native SVGs; browser validation pending
- [ ] Refine signal movement and per-fill animation after live testing
- [x] Add initial session-local flow residue, PNG export, share URL settings and manual signal protection (implemented, browser tests pending)
- [ ] Browser test desktop/mobile, keyboard, reduced motion, invalid IDs, network errors, local files; target smooth 30 FPS or better
- [ ] Public deployment after tests
- [ ] Optional future ABX testnet edition with PostParams; no mainnet writes in MVP

## Acceptance
Original art loads unchanged in comparison mode. Authentic geometry remains recognizable; four controls produce distinct effects. Speed 0 freezes motion. Squiggle survives extreme settings. Reset restores defaults and memory. Any supported claimed Stamp can load without wallet; failures are explicit. Local upload fallback works. PNG export omits UI. Shareable presets reproduce supported settings. Browser tests pass before public release.

## Scope exclusions
Minting, wallet permissions, on-chain state changes, fees, marketplaces, hosted image storage and galleries. Testnet only for future contract experimentation. Upstream code license inspection and live source verification remain blockers, not completed tasks.

Source: https://stamps.abx.io/llms.txt (user-provided official documentation). Artwork CC0; Stamp contracts LGPL-3.0; Stamp Echo MIT; trademark rights reserved. Credit: after ABX Stamps by Art Blocks. No endorsement implied.

## Study 005 revision (supersedes previous gradient knob)
Three rotary controls: Darkness (50), Speed (35), Flow (35). Replace tonal Gradient with Original ink / Custom two-color gradient / Spectrum. Apply colors to native ink geometry and signal stroke, not a full-image tint. Preserve original lucky ink by default. The original signal path remains recognizable with a contrast halo for colored strokes. Effect target selects all blocks or one block. ID-only URLs autoplay except reduced-motion preference; saved snapshots start paused. Speed zero freezes phase; Flow controls wave amplitude, with fading residual motion. Verify traveling waves on Stamp #5, block 1, and custom color export/share on a real device. Previous four-knob requirements are superseded by this revision. No blockchain writes.

## Study 006 revision (supersedes image upload and shared global settings)
Six persistent settings objects per Stamp ID; localStorage when available; share URLs include all six configurations, phases and residual state. Target selection only selects which settings are edited, never hides or clears previous effects. All-block edits update one field at a time; selected reset only affects selected blocks. Lines and hatch rotate and carry traveling waves. Dots transition into a dark outward-moving starfield, solid ink gets adjustable animated noise, squiggle gradient travels along original path arc length without replacing its geometry. Original ink and custom/spectrum palette remain. Remove raster/SVG uploads and manual protection. Entry by authentic Stamp ID only. Save PNG and browser-local GIF (approximately three seconds, 480 px max, 36 frames, 256-color palette; repeat not necessarily seamless). Test settings retention across target changes and reloads, line rotation, starfield motion, noise, signal gradient, PNG/GIF and share links on mobile. Live RPC/browser verification remains pending; no on-chain writes.

## Beta scope (supersedes earlier roadmap)
See [BETA.md](BETA.md). 007 studio, curated and local presets, randomize/locks, periodic pattern clocks, numeric/color easing, grouped undo/redo, configurable PNG/GIF export and synchronized loops are implemented. Public beta requires a live smoke test. MP4, gallery, social features and ABX collectible editions remain deferred; community demand determines their priority.
