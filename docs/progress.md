# Atlas image work

## Current state

The 2D update is in source commit 193c44e. The matching GitHub Pages tree is 329bc94. Start from main for new work. The atlas-2d branch retains the checkpoints. Topic data in histology.js, limbs.js, neuro.js and charts.js matches baseline 464beb0 byte for byte. Keep topic names, order, questions and progress keys unchanged.

- College opens first for all 152 topics. The College and External groups stay independent in Compare. Practice uses college material or text only.
- Added 31 focused college panels for 54 total. See [college review](college-review.md) for the 24 attachment diagrams and five notes-only topics.
- All 57 bone and muscle topics have a static two-view plate and a specimen photograph under External. No geometry or 3D viewer ships with the site.
- The 43 Visible Human photographs serve 64 topics. See [credits and provenance](../site/media/PHOTOS.txt). Regional views show surrounding structures. The 22 photo markers are approximate and need review.
- The viewer supports fit to width, expanded viewing, pan, pinch zoom, rotation and source-specific navigation.

## Verification

From the repository root, all three checks passed on 193c44e.

1. `node tools/audit.cjs` checked topic and image assignments.
2. `python3 tools/smoke.py` passed at 1280 and 390 px for the site and the HTML export.
3. `python3 tools/check_pack.py` verified all 543 images by hash, 98 chart rotations and 19 stations in each export.

A separate Chromium check inspected 839 gallery entries across 152 topics and confirmed independent source switching in Compare. See [maintenance](maintenance.md) for instructions.

## Remaining review

1. Prioritize higher-resolution leg photographs for the 14 topics using leg-* files in site/photos.js. In total 35 bone and muscle topics have regional views instead of individual markers. Replace with more specific, licensed or college specimens when available. Check exact structures and orientation before adding pins. Wikimedia was blocked in the setup environment.
2. Have an instructor check the attachment markers, approximate specimen markers and provisional OSPE Chart p. 46 labels. Use the [review sheet](../site/sources/instructor-review.csv).
3. Re-run the checks after any changes. Keep the credit files in the offline exports.
