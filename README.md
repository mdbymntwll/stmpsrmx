# SOLITON / 0505

An instrument for persistence. Independent generative artwork by MNTWLL / Burv, after [ABX Stamps by Art Blocks](https://stamps.abx.io/). Not affiliated with or endorsed by Art Blocks.

Chaos is inevitable. Stillness is temporary. We are not unchanged by what we endure. We continue nonetheless.

## Source Study 005
The browser study retrieves the original Stamp SVG from read-only Base ERC-721 tokenURI calls first, falling back to the official SVG API. Enter a Stamp ID (505 by default), or import an official SVG/PNG locally. Three instrument controls affect darkness, speed and flow. The ink palette supports original colors, a custom two-color gradient and a spectrum preset. Supported original Stamp SVGs automatically map all six blocks and protect the squiggle. Other images use manual signal rectangle selection. No wallet, dependencies, transactions or backend required.

Open index.html in a modern browser, or serve this directory with `python3 -m http.server 8000` and open http://localhost:8000.

Use Export PNG to save the displayed canvas. Copy share link preserves public Stamp ID, settings, selected signal rectangle, animation phase and residual strength; the recipient opens it paused. Local uploads cannot be shared by URL. The original comparison is a rasterized display of the retrieved SVG, not a new Stamp. The environment retains a small fading flow residue.

Status: Study 005 fixes paused ID-only links, strengthens traveling-wave motion and replaces tonal gradients with ink gradients. The original SVG coordinates, per-block effect target and optional Base layout verification remain. Live browser/RPC testing remains pending. Animated vector interiors may differ from original print texture.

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

## Study 005 browser test
Load Stamp 505 by ID (no file upload). Open Source / block data; successful chain verification displays a bytes32 seed and six native block tuples. Select a single block in Effect target; change Flow and Speed while observing that other blocks remain original. Raster uploads cannot supply on-chain metadata. If verification fails, report the exact status and source data. Refresh the site to see version 005. All requests remain read-only.

### Study 005 palette and playback
Ordinary Stamp links start playing unless reduced-motion is enabled. Shared snapshots intentionally open paused; press Play to resume. Flow controls displacement amplitude; Speed controls animation phase rate (zero freezes). Original ink is the default, including lucky blue. Custom and Spectrum palettes color native ink shapes and the squiggle stroke; the signal keeps its original backing ink and a thin contrast halo. Local raster fallback cannot use native ink palettes. Shared URLs retain palette and target. Older tonal-gradient settings are ignored. Five playback/palette parsing checks passed using simulated browser inputs; visual and device performance remain untested.
