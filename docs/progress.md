# Resume the anatomy atlas

Start from `main` in Finxsub/anatp. The current site source is [4c92a2b](https://github.com/Finxsub/anatp/commit/4c92a2b). The matching [Pages commit](https://github.com/Finxsub/anatp/commit/e6031e01875bd3529dc2589763d54c76ec01568b) contains only the contents of `site/`. Keep `atlas-2d` up to date with checkpoints. Before publishing, check the remote heads and compare the Pages tree with `HEAD:site`. Update this file after each release.

## Preserve these choices

- Preserve all 152 topics, their order, 365 viva questions and stored progress keys. The four topic files match the original baseline. Run `git diff --exit-code 464beb0 -- site/histology.js site/limbs.js site/neuro.js site/charts.js`.
- Open College first. Keep External separate across the atlas, Viva and both comparison panes. Practice uses college material or text recall. The 57 bone and muscle topics have static 2D plates and specimen photos. Keep the viewer free of interactive markers and 3D assets.
- The college collection contains 11 PDFs, 227 rendered pages, 54 focused panels, 32 microscope fields and three specimen crops. For gaps, see [college review](college-review.md) and [image audit](image-audit.md). Five bone and muscle topics and Abducens VI have only notes in their college material.

## Wheel zoom checkpoint

- Click the embedded image to enable wheel zoom at the pointer. A mint outline shows activation. Leaving the stage, losing focus or pressing Escape releases the wheel. Moving back over the image leaves zoom inactive until another click. Expanded images and Ctrl/Command wheel gestures still zoom immediately.
- On a split screen the inactive image passes vertical wheel movement to its own study notes. Stacked layouts use normal document scrolling. Keep the listener on the image stage. Keyboard focus alone must never lock the wheel.
- The layout test now checks click, zoom, leave, scroll and return with a mouse wheel in Chromium at 756×540, 820×600, 981×540, 1024×600 and 1280×720. At 390×844 it checks native page scrolling, Escape and expanded zoom. A separate college scan check covered Ctrl + wheel and pointer exit.

## Existing study features

- Study text scrolls independently of its image on screens at least 756 px wide and 540 px high. Smaller screens use document scrolling and can expand an image. The expanded viewer keeps controls clear of the fitted image. Zoom and rotate wait for loading. Obsolete marker coordinates and overlay code are removed.
- Topic and Viva citations open the original college scan. The page menu, arrows and thumbnails stay synchronized and each document remembers its last page on this device.
- Five labelled 960 × 720 specimen photos replace five small leg sections for 14 topics. The 43 photos now include 38 Visible Human sections and five Wikimedia Commons photographs. [Credits](../site/media/PHOTOS.txt) record the source files and licences. The Commons files were checked against the credited distributor's repository because direct Commons access was unavailable.
- The full HTML is about 247 MB. The new compact HTML is about 116 MB and omits only the 11 PDF downloads. All formats retain the review sheet and all 543 images. Use the [maintenance instructions](maintenance.md) to build them locally.

## Verification and follow-up

GitHub Pages reported a successful build for `e6031e0`. The fetched Pages tree matched the tested site exactly. All five checks in [maintenance](maintenance.md) passed on 4c92a2b. Run them from the checkout root. The cloud startup draft also lists them. The checks cover 839 gallery entries (415 College and 424 External), notes and history, drafts and comparisons, independent wheel scrolling at five screen sizes, desktop and phone workflows, and the full HTML, compact HTML and extracted ZIP. Hash checks passed for 555 files in each full package and 544 in the compact HTML. Each passed 98 chart rotations and 19 stations.

1. Check the [published site](https://finxsub.github.io/anatp/) from an unrestricted network, especially pinch zoom, the phone keyboard and the tablet split layout. The cloud network returned HTTP 403 for the public URL. Use the Pages API for build status and test the identical branch files locally.
2. Ask a qualified instructor to review regional specimen matches, attachment diagrams and provisional A–D labels on OSPE Charts p. 46 against the original leader lines. Track decisions in a separate copy of the [review sheet](../site/sources/instructor-review.csv).
3. Prefer a matching college specimen when new material becomes available. Keep regional views described as such. Do not present a regional photo as an isolated structure or use a labelled illustration in an identification station.
