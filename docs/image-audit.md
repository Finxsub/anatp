# Atlas image review

## What was checked

The original image library was reviewed on contact sheets. Individual panels and their source pages were inspected where the target was small, multiple structures shared a page or a visible answer could spoil a station.

| Material | Images reviewed | Use |
|---|---:|---|
| Compiled volumes 1–7 | 129 pages | Microscope fields, dissection photos, models, regional diagrams and notes |
| OSPE Charts and M1 AT-1 to AT-3 | 98 pages | Paired question and answer review, including scan orientation |
| College field crops | 32 | Histology study and identification |
| College specimen crops | 3 | Lateral and medial cerebrum, spinal cord with cauda equina |
| Existing external library | 123 | Separate supplementary material, credited in [CREDITS.md](../site/refs/CREDITS.md) |

The original 227 PDF pages remain available in **Progress → College pages**, including contents lists, text-only pages and alternate scans omitted from individual topic galleries.

## How the first image is chosen

[The gallery selections](../site/selection.js) cover all 152 topics by exact name. College always opens first. For Abducens nerve VI, the college page is clinical notes. Compiled 6 p. 17 explicitly says VI and VII are absent, so the cranial nerve illustration is under External. See [bone and muscle decisions](college-review.md) for five more topics with only college notes.

The External group includes [57 static 2D plates](../site/media/MODELS.txt) and [Visible Human specimen photographs](../site/media/PHOTOS.txt). The 43 photos serve 64 topics. They are transverse sections, sometimes showing the general region. Of the 57 bone and muscle topics, 22 have approximate photo markers and 35 have regional views. Fourteen have reduced resolution leg sections. Marker placement and levels need instructor review. These photographs and illustrations are excluded from assessment.

| Section | Decisions |
|---|---|
| Histology | Lead with the original field crop, followed by the source slide. Exclude the generic epithelial table from transitional epithelium because the table does not show that type. |
| Peripheral nerves | Split the ulnar and median nerve drawings on Compiled 5 p. 17 and the musculocutaneous and axillary drawings on p. 19. Show the relevant nerve distribution before shared notes. Retain the labelled dissection on p. 20 in study only. |
| Cranial nerves | Use the dissection on Compiled 6 p. 10 for VII, X and XII. For III, IV and IX, use the inferior surface on p. 17. For V use the facial distribution map on p. 11. |
| CNS | Put the unlabelled specimen or focused section first. For chart stations use the printed labelled diagram in study where present. The printed leader lines for basal nuclei on OSPE Charts p. 46 still require instructor review. |
| Joints | Replace the topic list on Compiled 7 p. 2 with the relevant specimen from pp. 3–6. For hip, use the acetabulum from Compiled 3 p. 8, with the femoral head and full joint illustration available for comparison. |
| Embryology and genetics | Prefer the college chart to a related normal structure. Drop the adult skull from facial development, fertilization from spermatogenesis and a normal hand from amniotic band syndrome. The normal male karyotype remains a comparison reference. |
| Special senses | Split the eye and ear models on Compiled 7 pp. 7–8 into four panels. The original handwriting is part of each photograph, so these panels belong in study. |

[Chart pairs](../site/pairs.js) map each test image to its own answer. Some question scans have a removable pen layer, while other annotations are part of the photograph. Do not infer a key from the adjacent page number alone. An unlabelled dissection showing several nerves without a reliable pointer is unsuitable for a single-nerve identification test.

## Maintaining focused figures

Run `python3 tools/figures.py` from the repository root with PyMuPDF 1.26.6 to re-extract the 54 files in `site/figures/`. The filename starts with the compiled volume, PDF page number and image object number. The four model panels also carry a view name. This uses the repository PDFs directly and does not change their full-page renders.

The visual review checks source matching and presentation. It does not establish that every answer or original handwritten label is medically correct. Use [the instructor review sheet](../site/sources/instructor-review.csv) for formal verification.
