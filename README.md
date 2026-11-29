# SOLITON / 0505

**v0.1.0 beta** · [Open the studio](https://mdbymntwll.github.io/stmpsrmx/)

An instrument for persistence. Independent generative artwork by MNTWLL / Burv, after [ABX Stamps by Art Blocks](https://stamps.abx.io/). Not affiliated with or endorsed by Art Blocks.

Chaos is inevitable. Stillness is temporary. We are not unchanged by what we endure. We continue nonetheless.

## Create
Enter a claimed ABX Stamp number. The browser attempts read-only Base retrieval, with the official SVG API as fallback. Native geometry determines each block; no fabricated Stamp art, image upload, wallet, transaction or backend. Select individual blocks directly on the artwork or in the selector. Changes are retained per block and saved locally per Stamp when browser storage is available.

Lines and hatch carry waves and rotation; dots become an outward starfield; solids develop adjustable grain; color moves along the original squiggle; outlines provide stillness. Choose original ink, custom gradients or spectrum. Curated presets, bounded randomization, locks, custom named presets, undo/redo, original comparison and fullscreen are included. Locks protect against randomization and preset changes, not manual edits or explicit reset. All-block edits update the chosen field. Existing Study 006/007 settings are retained.

## Beta exports
- PNG: artwork only, 1080/1600/2048/4096 px longest edge. Original SVG is rasterized at the selected size; moving geometry is rendered at that size.
- GIF: 480/720/1080 px longest edge, 3/6/10 seconds, 12/15/24 FPS; default 720 px, 6 seconds, 15 FPS. A 65-million-pixel-frame budget restricts heavy combinations. Export can be canceled.
- Seamless mode uses integer cycles per moving block and fixed residual state for periodic motion, so effective speeds may differ from live playback. Grain, waves, stars and signal colors use periodic phases. Actual visual seam quality needs browser verification.
- GIF uses a fixed 216-color cube plus 40 grayscale entries, compressed LZW, and repeating playback. Gradients still have GIF palette limitations.
- Share links carry all six block configurations and current phase. They open paused; normal ID-only links play unless reduced motion is enabled.
- MP4, online gallery, accounts and community interactions are outside this release.

## Run / test
Serve the repo with `python3 -m http.server 8000` and open http://localhost:8000. Run `node --test tests/*.test.cjs`.

Study 006 was user-tested successfully, including PNG and GIF. Beta-specific isolated logic and GIF fixture decoding passed. Desktop/mobile visual regression, live chain calls and the public Pages deployment have not been independently verified. See [beta release notes](docs/BETA.md) for the smoke test. Unsupported native SVG is shown without effects, rather than silently applying whole-image manipulation. The on-chain verified label is used only when returned block tuples match the parsed SVG.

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

Art CC0; Stamp contracts LGPL-3.0; Stamp Echo MIT per upstream documentation. Trademark rights reserved. No upstream generator vendored; inspect its software license before redistribution. No license selected for Soliton code.

See docs/MVP.md for the original plan and revisions.
