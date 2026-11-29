# SOLITON / 0505

An instrument for persistence. Independent generative artwork by MNTWLL / Burv, after [ABX Stamps by Art Blocks](https://stamps.abx.io/). Not affiliated with or endorsed by Art Blocks.

Chaos is inevitable. Stillness is temporary. We are not unchanged by what we endure. We continue nonetheless.

## Source Study 002
The browser study retrieves the original Stamp SVG from the official API, falling back to read-only Base ERC-721 tokenURI calls when the API fails. Enter a Stamp ID (505 by default), or import an official SVG/PNG locally. Four instrument controls affect darkness, moving gradients, speed and flow. Select a rectangle over the original squiggle to keep it intact while the surroundings change. No wallet, dependencies, transactions or backend required.

Open index.html in a modern browser, or serve this directory with `python3 -m http.server 8000` and open http://localhost:8000.

Use Export PNG to save the displayed canvas. Copy share link preserves public Stamp ID, settings, selected signal rectangle, animation phase and residual strength; the recipient opens it paused. Local uploads cannot be shared by URL. The original comparison is a rasterized display of the retrieved SVG, not a new Stamp. The environment retains a small fading flow residue.

Status: Study 002 uses whole-image sampled effects and manual signal protection. Exact automatic six-region animation remains pending official layout verification. Live API, RPC and browser interactions have not yet been verified. Offline helper checks passed using fixtures, not real blockchain data. Run the regression suite with `node --test tests/source.test.cjs`.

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

The Stamp documentation states that artwork is CC0, Stamp contracts LGPL-3.0 and Stamp Echo MIT. Art Blocks trademarks are not covered by CC0. The upstream JavaScript source has not been retrieved or vendored; inspect its license before redistribution. No license has yet been selected for Soliton's own code.

See docs/MVP.md for the revised development plan.
