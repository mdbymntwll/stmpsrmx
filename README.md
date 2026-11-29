# SOLITON / 0505

An instrument for persistence. Independent generative artwork by MNTWLL / Burv, after [ABX Stamps by Art Blocks](https://stamps.abx.io/). Not affiliated with or endorsed by Art Blocks.

Chaos is inevitable. Stillness is temporary. We are not unchanged by what we endure. We continue nonetheless.

## Source Study 004
The browser study retrieves the original Stamp SVG from read-only Base ERC-721 tokenURI calls first, falling back to the official SVG API. Enter a Stamp ID (505 by default), or import an official SVG/PNG locally. Four instrument controls affect darkness, moving gradients, speed and flow. Supported original Stamp SVGs automatically map all six blocks and protect the squiggle. Other images use manual signal rectangle selection. No wallet, dependencies, transactions or backend required.

Open index.html in a modern browser, or serve this directory with `python3 -m http.server 8000` and open http://localhost:8000.

Use Export PNG to save the displayed canvas. Copy share link preserves public Stamp ID, settings, selected signal rectangle, animation phase and residual strength; the recipient opens it paused. Local uploads cannot be shared by URL. The original comparison is a rasterized display of the retrieved SVG, not a new Stamp. The environment retains a small fading flow residue.

Status: Study 004 draws moving patterns from the original SVG path and circle coordinates, with a per-block target selector. It additionally reads seedOf and layout via eth_call, and labels the result ON-CHAIN VERIFIED only when all six returned tuples match the source SVG. Contract dimension argument widths are probed because the official ABI has not been independently retrieved; live calls remain unverified. Native SVG and local raster image-only modes are explicitly labeled. An unsupported remote SVG is displayed without effects. Animated vector interiors use clean paper/ink and may differ from the original print texture. Run `node --test tests/*.test.cjs`. Fixture decoding and syntax checks passed, not live browser or RPC tests.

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

The Stamp documentation states that artwork is CC0, Stamp contracts LGPL-3.0 and Stamp Echo MIT. Art Blocks trademarks are not covered by CC0. The upstream generator and renderer were supplied by the project owner for inspection. They are not vendored: the adapter uses the documented SVG format instead. Inspect the generator's license before any redistribution. No license has yet been selected for Soliton's own code.

See docs/MVP.md for the revised development plan.

## Study 004 browser test
Load Stamp 505 by ID (no file upload). Open Source / block data; successful chain verification displays a bytes32 seed and six native block tuples. Select a single block in Effect target; change Flow and Gradient while observing that other blocks remain original. Raster uploads cannot supply on-chain metadata. If verification fails, report the exact status and source data. Refresh the site to see version 004. All requests remain read-only.
