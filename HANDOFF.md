# Anatomy by Subash · continuation guide

## Release checklist
- [x] Updated the GitHub guide and desktop and phone screenshots for the current nine-chapter atlas. Checked the public data and all 19 station pools.
- [x] Previously generated a personal offline edition from the 11 local uploads. Keep original PDFs and full rendered pages out of public Git.
- [x] Previous private build verified 227 page images and 32 fields. All 19 exam slots have eligible questions.
- [ ] Recheck the orientations of marked chart scans and the private browser flow after final packaging.
- [ ] Rebuild and test the downloadable sample from the current source.
- [ ] Have a qualified instructor review the likely viva questions and scoring points, and confirm ambiguous chart leaders (especially basal nuclei, Charts p. 46). These are revision aids, not official marking keys.
- [ ] If more unlabelled college specimens become available, replace text recall with blind specimen identification. Name-only entries (patella, masseter, orbicularis oculi and oris) are study-only. Do not substitute internet material in practice.

## Current checkpoint
Keep the dark Atlas look and Subash credit. Only the public sample belongs on GitHub. Keep originals, rendered images, and personal exports outside the checkout and server root.

- Open prototype/index.html, or serve prototype/ via a local static server. No npm build. The original standalone export and walkthrough are historical.
- app.js and app.css control the single-page UI. viewer.js and viewer.css control markers, opacity, zoom, panning, rotation, fullscreen and touch. histology.js, limbs.js, neuro.js and charts.js supply 152 topics and 365 inferred viva questions. references.js and refs/CREDITS.md cover 123 web illustrations. config.js selects the public sample mode. tools/college.py renders PDFs locally.
- GitHub checkpoints cf6a9c5 (histology), 250bfb0 (topic map and viewer), 7312fbb (web figures) and b211df4 (integration). Public desktop and phone Chromium checks passed for Atlas, bookmarks, notes, comparisons, viva follow-ups, answer forms, review and reload persistence. State is local to a browser and device.
- Next command from repo root if private render cache is absent: python tools/college.py /workspace/attachments /workspace/Anatomy/college (PyMuPDF 1.26.6). The original uploads and render cache are absent from the current checkout. A complete cache contains 227 page images and 32 fields.
- Export from the repo root with python tools/export.py ../Anatomy/Anatomy.html --college ../Anatomy/college or omit --college for a shareable sample. The export includes offline figures and viewer scripts. Never copy the full edition into Git.

## Sources

- Eleven local uploads in /workspace/attachments (if unavailable, request them again). Anatomy OSPE compiled-1 through -7, M1 ANAT OSPE Charts - AT-1 through -3, and Anatomy OSPE Charts (47-page scan). 227 PDF pages in total. Some pages repeat the same chart with and without labels.
- Anatomy OSPE compiled-1, PDF page 1 (photographed marks sheet), page 2 (one slide per group). The compilation credits Amit Alok Mandal, 12th batch. App credit goes to Subash. Sample JPEG names indicate compilation number, PDF page and image object. The original PDFs are excluded from Git.
- Slide samples from part 1 pp. 3, 4, 16, 17, 20 and part 2 pp. 1, 5, 6. Use without embedded labels in questions. The microscope is original AI-generated decorative art, never a test image.
- UI reference [Pathology Atlas](https://finxsub.github.io/pathology/#atlas) via [its public source](https://github.com/Finxsub/pathology/blob/main/site/app.js), especially card, groupBlock, atlas and renderStudy. The live Pages domain was unavailable. Inter and Manrope from Fontsource, Lucide icons. See prototype/media for licenses.

## Exam map

Marks out of 100, divided by 4 for 25. OSPE 19 × 4 = 76. Histology 4 stations (epithelium, connective tissue, muscle, CNS including cornea and retina). Bones 3 (upper limb, lower limb, axial). Muscles 3 (upper, lower, head and neck or abdomen). Nerves 3 (upper, lower, head and neck). CNS 2 (brain, spinal cord or meninges). One each for joints, embryology chart, genetics and special sense. Viva 20, histological record 4.


## Offline tools
Run node tools/audit.cjs ../Anatomy/college to check the data and local pack. python tools/folder.py ../Anatomy/Anatomy.zip --college ../Anatomy/college produces the lower-memory offline folder. Extract before opening index.html.
