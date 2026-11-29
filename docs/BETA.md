# SOLITON v0.1.0 Beta

Public browser beta. Independent artwork by MNTWLL / Burv, after ABX Stamps by Art Blocks.

Studio: https://mdbymntwll.github.io/stmpsrmx/

## Changes
- Responsive studio with selection outline, original comparison, reset to original, grouped parameter undo and redo.
- Numeric controls ease into their target values, custom colors interpolate, palette/preset mode switches dissolve in preview. Phase remains continuous; zero speed and pause freeze animation.
- Periodic line/hatch waves, finer repeating grain, depth-based stars with fade-in/out, continuous color along the source signal.
- Loop export chooses whole cycles per moving block, preserves zero speed, and fixes residual state over the export. Speeds may be adjusted to close the loop. End phase matches start; final displayed frame intentionally precedes the start frame by one frame interval.
- Configurable PNG and GIF export sizes, timing, compression, progress and GIF cancellation. PNG re-rasterizes original SVG. No external encoder, uploads or wallet.
- Saved settings, presets, locks and composition sharing retained.

## Release smoke test (on the actual Pages site)
- [ ] Header reads V0.1.0 / BETA.
- [ ] Load 505 and another claimed ID; confirm native six-block mode.
- [ ] Change one block and switch selection; earlier edit retained.
- [ ] Randomize with a locked block; undo and redo; reload local preset.
- [ ] Test waves/rotation, grain, starfield and flowing squiggle; pause and resume.
- [ ] Export PNG at 2048 px and confirm the selection outline is excluded.
- [ ] Export the default 720 px / 6 s / 15 FPS seamless GIF, replay in a viewer and check the boundary.
- [ ] Cancel a GIF export; change settings and export again.
- [ ] Open a share link in a private window; composition restored, playback paused.
- [ ] Repeat core editing and exports on mobile.

## Validation and limitations
006 was confirmed by the project owner in-browser. Beta isolated JS timing, easing, bounds, and GIF decoder fixtures pass; actual browser and Pages deployment are not independently verified. Loop math is periodic but the perceived boundary still needs checking with real artwork. GIF is limited to 256 colors and heavier exports are capped. PNG resolution does not imply additional source detail. MP4, accounts, gallery, minting and community interactions deferred. No release tag was created; this beta is published to the main branch for GitHub Pages deployment.

For feedback, include Stamp ID, browser/device, reproduction steps and whether the issue concerns live motion or an exported file.
