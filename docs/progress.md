# Atlas image work

Baseline 464beb0 on main. Preserve every topic, question, order and progress key.
Work on a 2D-only atlas. Keep college pictures first and separate external illustrations and photographs everywhere.

- In progress: connect imageSelection and chartPairs, review bones and muscles, improve viewer, package focused figures and static plates.
- Check real photograph gaps. Wikimedia access returned HTTP 403 here. Do not substitute drawings for photos.
- Run node tools/audit.cjs, python3 tools/smoke.py and python3 tools/check_pack.py before publishing. See maintenance.md for deployment.

## Second checkpoint
- 57 static plates generated and visually checked as a contact sheet. Only WebP files are served. Geometry and render tools are outside site/.
- College and External groups wired across study and comparison. Initial desktop and mobile smoke checks passed on both the source and HTML export.
- Pending: final bone and muscle college selections, full validation, specimen photos where obtainable.

## Third checkpoint
- Added 31 focused college panels, 54 total. All 152 topics open on college material. 839 gallery assignments checked. See college-review.md for attachment diagrams and notes-only gaps.
- Linked 43 real Visible Human photos to 64 topics, including all 57 bones and muscles. See site/media/PHOTOS.txt for provenance. The 35 regional bone and muscle photos are not individually identified structures. Prioritize higher-resolution replacements for the 14 lower limb topics. Use site/photos.js to identify each by its low-resolution caption.
- Original topic data files match 464beb0 byte for byte. Verification of both exports in progress.
