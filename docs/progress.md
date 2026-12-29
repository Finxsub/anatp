# Resume here — fixed study panes and simplified viewer

Latest work is on main and atlas-2d. Start from main and read this section first. Preserve all topic data. The older progress notes below describe previous releases.

- Desktop Atlas, practice, viva and comparison use separately scrolling answers. Standard wheel scrolling leaves the image alone. Study markers and opacity controls are gone. Zoom is a menu with Fit, Fit width and percentages. History, drafts and comparison state have fixes. The offline packs now include PDF and CSV downloads.
- Source 61cb689, Pages 3498ab0. Independent scrolling passed at 1024×600 and 1280×720 after compacting Compare. Practice test expands a textarea to force overflow. Smoke and pack checks passed before the last CSS adjustment (555 files, 98 rotations, 19 stations). Next session rerun python3 tools/check_layout.py, python3 tools/smoke.py, python3 tools/check_pack.py and node tools/audit.cjs. Check live mobile and desktop, refresh older documentation about markers, and review offline HTML size (244 MB with PDFs).
- Keep the official college and external groups separate. Source assets and 152 topics must stay intact.

# Atlas image work

## Current state

The current viewer is in source commit c67c404. The matching GitHub Pages commit is dc51340. The original 2D update is in 193c44e. Start from main for new work. The atlas-2d branch retains the checkpoints. Topic data in histology.js, limbs.js, neuro.js and charts.js matches baseline 464beb0 byte for byte. Keep topic names, order, questions and progress keys unchanged.

- College opens first for all 152 topics. The College and External groups stay independent in Compare. Practice uses college material or text only.
- Added 31 focused college panels for 54 total. See [college review](college-review.md) for the 24 attachment diagrams and five notes-only topics.
- All 57 bone and muscle topics have a static two-view plate and a specimen photograph under External. No geometry or 3D viewer ships with the site.
- The 43 Visible Human photographs serve 64 topics. See [credits and provenance](../site/media/PHOTOS.txt). Regional views show surrounding structures. The 22 photo markers are approximate and need review.
- The viewer supports fit to width, expanded viewing, pan, pinch zoom, rotation and source-specific navigation.

## Viewer and study workflow

- Topic, comparison, practice and viva views use the chapter menu to free up image space. Expanded images use the full viewport. Select Controls or press H to show the tools.
- Chapter cards fit diagrams and rotated pages. The thumbnail strip supports wheel scrolling. Marker opacity uses a larger slider with a visible level.
- Recall mode persists on this device and reveals individual answers on demand. Arrow keys outside the image viewer move through the filtered topics. See the README for shortcuts.
- Checked full-height expansion at nine viewport sizes from 320 to 1440 pixels wide. Checked the landscape tool panel at 568×320 and 820×390. Verified the selected scan survives expansion and closing.

## Verification

From the repository root, all three checks passed on c67c404.

1. `node tools/audit.cjs` checked topic and image assignments.
2. `python3 tools/smoke.py` passed at 1280 and 390 px for the site and the HTML export.
3. `python3 tools/check_pack.py` verified all 543 images by hash, 98 chart rotations and 19 stations in each export.

A separate Chromium check inspected 839 gallery entries across 152 topics and confirmed independent source switching in Compare. See [maintenance](maintenance.md) for instructions.

## Remaining review

1. Prioritize higher-resolution leg photographs for the 14 topics using leg-* files in site/photos.js. In total 35 bone and muscle topics have regional views instead of individual markers. Replace with more specific, licensed or college specimens when available. Check exact structures and orientation before adding pins. Wikimedia was blocked in the setup environment.
2. Have an instructor check the attachment markers, approximate specimen markers and provisional OSPE Chart p. 46 labels. Use the [review sheet](../site/sources/instructor-review.csv).
3. Re-run the checks after any changes. Keep the credit files in the offline exports.
