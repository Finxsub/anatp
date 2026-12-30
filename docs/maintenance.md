# Maintaining the atlas

The site is static. Serve only `site/`. Its images are already rendered, so running it needs no build or external services.

From the repository root, start a local server and open http://127.0.0.1:3000/.

```sh
python3 -m http.server 3000 --bind 127.0.0.1 --directory site
```

GitHub Pages serves the root of `gh-pages`. The README links to the current site-only branch ZIP. Release v1.0.0 is historical. Publish the tested `site/` tree to that branch after checking for remote changes. Changes to `main` alone do not update the live site. When updating the viewer, bump the version query in `site/index.html` on the changed scripts and stylesheets so previously cached assets will refresh.

## Check a change

From the repository root, use Node.js for the audit and Python 3 with Playwright and Chromium for browser checks.

```sh
node tools/audit.cjs
python3 tools/check_layout.py
python3 tools/check_state.py
python3 tools/smoke.py
python3 tools/check_pack.py
```

The layout test checks click-to-zoom and wheel scrolling at five split-screen sizes and two stacked screen sizes. It also reproduces the 688×549 Radial nerve view at 250% with wheel and touch input. It verifies that moving out of a viewer releases wheel zoom and that scrolling the text keeps the image fixed. The state test checks gallery groups, source links, notes, history, drafts and comparison controls. The smoke test covers desktop and phone layouts on the site and a fresh full HTML export.

The package test compares all 543 image files, the review CSV and any included PDFs by hash. It also checks 98 chart orientations and completes 19 stations in each of the three exports. To inspect the charts visually, add `--contact-sheet ../charts.jpg` with Pillow installed. Choose a new output file.

## Build offline copies

```sh
python3 tools/folder.py dist/Anatomy.zip
python3 tools/export.py dist/Anatomy.html
python3 tools/export.py dist/Anatomy-compact.html --compact
```

Extract the ZIP before opening `Anatomy/index.html`. It uses less memory than the single HTML file. All three copies include the study images, all 227 rendered college pages and the review sheet. The ZIP and full HTML also include the [11 original PDFs](../site/sources/). The compact HTML skips PDF downloads and is about 116 MB compared with 247 MB for the full HTML.

## Update teaching material

- To render scans again, use PyMuPDF 1.26.6 and run `python3 tools/college.py site/sources site/college`. The crop coordinates and PDF image IDs in the renderer refer to these exact files. Inspect new crops before using them for identification.
- Keep page numbering one-based. Document 0 is OSPE Charts, 1–7 are compiled volumes and 8–10 are M1 AT-1 through AT-3. [Rotations](../site/rotations.js) are clockwise quarter turns applied in the viewer. AT-2 p. 6 prioritizes upright notes over its inset photograph.
- A 19-station exam includes four histology stations, three each for bones, muscles and nerves, two for CNS and one each for joints, embryology, genetics and special senses. OSPE contributes 76 marks, viva 20 and the histology record 4. Divide by four for the final mark out of 25.
- Patella, masseter, orbicularis oculi and orbicularis oris remain study-only. Use unlabelled college specimens for new identification questions.
- Regenerate the blank [review sheet](../site/sources/instructor-review.csv) with `node tools/review.cjs > site/sources/instructor-review.csv`. Keep a separate working copy. A qualified instructor should record status, correction or source, name and date. Check the printed leaders on OSPE Charts pp. 46–47 against M1 AT-3 pp. 10–11 before approving basal nuclei labels.


## Gallery maintenance

The checked-in images require no build. Regenerate the 54 focused college images with `python3 tools/figures.py` using PyMuPDF 1.26.6. To refresh the 57 static bone and muscle illustrations run `python3 tools/plates.py` with Playwright and Chromium. Only the offline rendering tool uses geometry. Never load tools/models.js in the site. For source credits and processing details see site/media/MODELS.txt and site/media/PHOTOS.txt.

Study galleries use exact topic names in site/selection.js, site/plates.js and site/photos.js. Keep original college page references and source groups intact. Use labelled figures and external material for study only. Re-run all five checks after changes.
