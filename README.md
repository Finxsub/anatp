# Anatomy by Subash

A practical anatomy atlas for OSPE and viva revision. Explore **152 topics in 9 chapters**, compare specimens side by side, and work through **365 viva questions** with follow-ups.

![Histology atlas with chapter navigation and microscope fields](prototype/Atlas.png)

## Run the current atlas

From the repository root, start the static site with Python 3.

```sh
python3 -m http.server 3000 --bind 127.0.0.1 --directory prototype
```

Open http://127.0.0.1:3000/ in a browser. You can also open [prototype/index.html](prototype/index.html) from a local checkout. No npm install, build or account is required.

- Press **/** to search, or choose a chapter using the menu on a [phone](prototype/Mobile.png).
- Open a slide to adjust markers, zoom, rotate, or add a note. **Compare** lets you change either topic.
- In **Practice**, enter your answers before revealing the suggested points. Choose **Review again** to add a topic to your retry list.
- Notes, bookmarks, drafts and progress stay in browser storage on this device. Clearing site data removes them. File storage behavior varies by browser.

## What's included

The public sample includes eight unlabelled histology fields and 123 study illustrations. A 19-station set draws from each exam group. Stations without a suitable college specimen use text recall. Internet illustrations are for study only. The remaining college scans belong to the private edition.

Suggested answers and viva prompts need instructor review. Treat the A–D labels for basal nuclei on OSPE Charts p. 46 as provisional. See [the handoff and source notes](HANDOFF.md) and [figure credits](prototype/refs/CREDITS.md).

## Check and package the public sample

```sh
node tools/audit.cjs
python3 tools/export.py ../Anatomy.html
python3 tools/folder.py ../Anatomy.zip
```

Open the generated HTML on its own, or extract the ZIP and open `Anatomy/index.html` for lower memory use. The original PDF walkthrough and earlier standalone prototype are historical.
