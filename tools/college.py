"""Render college pages and unlabelled practice images with PyMuPDF."""

from pathlib import Path
import argparse
import fitz

# Compiled volume, PDF page, embedded image, unlabelled microscope field (percent).
fields = [
    (1, 4, 66, 0, 3, 100, 83),
    (1, 17, 151, 7, 13, 91, 73),
    (1, 20, 167, 0, 12, 100, 82),
    (2, 6, 67, 8, 12, 90, 71),
    (1, 3, 56, 0, 10, 100, 83),
    (1, 16, 144, 8, 10, 92, 70),
    (2, 1, 37, 8, 16, 92, 74),
    (2, 5, 62, 9, 12, 91, 69),
    (1, 5, 75, 36, 24, 66, 68),
    (1, 6, 80, 8, 16, 92, 73),
    (1, 7, 86, 35, 22, 64, 68),
    (1, 8, 92, 35, 22, 65, 70),
    (1, 9, 102, 6, 8, 94, 39),
    (1, 10, 108, 9, 10, 91, 65),
    (1, 11, 113, 10, 10, 92, 36),
    (1, 13, 128, 9, 13, 91, 73),
    (1, 14, 133, 7, 15, 93, 80),
    (1, 15, 136, 35, 17, 65, 70),
    (1, 18, 157, 8, 13, 92, 70),
    (2, 2, 45, 12, 10, 88, 61),
    (2, 4, 55, 8, 14, 92, 70),
    (2, 7, 75, 7, 19, 93, 65),
    (2, 8, 82, 8, 19, 92, 64),
    (2, 9, 88, 24, 23, 78, 55),
    (2, 10, 95, 22, 25, 69, 53),
    (2, 12, 105, 23, 13, 81, 81),
    (2, 12, 107, 34, 19, 65, 70),
    (2, 13, 112, 34, 19, 65, 70),
    (2, 14, 117, 34, 19, 65, 70),
    (2, 15, 122, 11, 12, 89, 69),
    (2, 16, 127, 10, 15, 90, 70),
    (2, 17, 137, 10, 15, 90, 70),
]

# Same coordinates as fields. Crop out the museum labels and slide headings.
specimens = {
    "cerebrum-lateral": (6, 14, 131, 16, 29, 85, 99),
    "cerebrum-medial": (6, 18, 158, 8, 12, 90, 86),
    "cord-cauda": (7, 1, 27, 0, 0, 100, 100),
}


def render_crops(docs, out, crops):
    for name, (n, page, xref, left, top, right, bottom) in crops.items():
        if xref not in {x[0] for x in docs[n][page - 1].get_images()}:
            raise ValueError(
                f"{name}: image {xref} missing from Compiled {n} p. {page}"
            )
        with fitz.open(stream=docs[n].extract_image(xref)["image"]) as picture:
            field = picture[0]
            w, h = field.rect.width / 100, field.rect.height / 100
            clip = fitz.Rect(left * w, top * h, right * w, bottom * h)
            field.get_pixmap(dpi=130, clip=clip).save(
                out / f"{name}.jpg", jpg_quality=94
            )


def render(fields_only, folder, out):
    out.mkdir(parents=True, exist_ok=True)

    def path(pattern):
        files = list(folder.rglob(pattern + ".pdf"))
        if len(files) != 1:
            raise ValueError(f"Expected one {pattern}.pdf under {folder}")
        return files[0]

    docs = [
        fitz.open(path(p))
        for p in ["Anatomy OSPE Charts*"]
        + ["Anatomy OSPE compiled-" + str(i) for i in range(1, 8)]
        + ["M1 ANAT OSPE Charts - AT-" + str(i) for i in range(1, 4)]
    ]
    if not fields_only:
        for i, d in enumerate(docs):
            for j, p in enumerate(d):
                m = min(2.7, 1780 / max(p.rect.width, p.rect.height))
                p.get_pixmap(matrix=fitz.Matrix(m, m)).save(
                    out / f"{i}-{j + 1}.jpg", jpg_quality=85
                )
    render_crops(docs, out, {f"s{i}": crop for i, crop in enumerate(fields)})
    render_crops(docs, out, specimens)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("folder", type=Path)
    parser.add_argument("out", type=Path)
    parser.add_argument("--fields-only", action="store_true")
    args = parser.parse_args()
    render(args.fields_only, args.folder, args.out)
