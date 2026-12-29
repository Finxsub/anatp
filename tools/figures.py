"""Extract the topic-specific figures from the college PDFs for the study gallery."""

from pathlib import Path

import fitz

ROOT = Path(__file__).resolve().parents[1]

# Volume, page, embedded PDF image number. Some models share one image, so
# select the corresponding panel in original pixels (left, top, right, bottom).
FIGURES = {
    '2-19-164': None,
    '2-20-170': None,
    '2-20-171': None,
    '3-10-103': None,
    '3-11-119': None,
    '3-12-125': None,
    '3-13-136': None,
    '3-14-143': None,
    '3-16-155': None,
    '3-18-168': None,
    '3-19-174': None,
    '3-20-179': None,
    '3-3-52': None,
    '3-4-59': None,
    '3-5-66': None,
    '3-6-71': None,
    '4-1-26': None,
    '4-11-106': None,
    '4-12-113-c1': (0, 0, 550, 265),
    '4-12-113-c2': (0, 265, 550, 571),
    '4-12-113-c7': (0, 571, 550, 853),
    '4-14-127': None,
    '4-16-139': None,
    '4-19-165': None,
    '4-20-171': None,
    '4-3-52': None,
    '4-4-58': None,
    '4-6-70': None,
    '4-7-78': None,
    '4-8-85': None,
    '5-2-41': None,
    '3-8-90': None,  # acetabulum
    '5-17-141': None,  # ulnar
    '5-17-144': None,  # median
    '5-18-151': None,  # radial
    '5-19-158': None,  # musculocutaneous
    '5-19-161': None,  # axillary
    '6-3-51': None,  # femoral
    '6-4-57': None,  # sciatic
    '6-5-64': None,  # tibial
    '6-6-71': None,  # common fibular
    '6-10-99': None,  # CN VII, X, XII
    '6-11-107': None,  # trigeminal distribution
    '6-16-144': None,  # coronal sections
    '6-17-150': None,  # inferior view
    '6-19-167': None,  # meninges
    '7-3-50': None,  # knee
    '7-4-55': None,  # shoulder
    '7-5-61': None,  # ankle
    '7-6-66': None,  # elbow
    '7-7-71-orbit': (0, 25, 725, 651),
    '7-7-71-muscles': (0, 660, 725, 1218),
    '7-8-76-outer': (0, 0, 539, 457),
    '7-8-76-middle': (539, 0, 1114, 457),
}


def extract():
    dest = ROOT / 'site/figures'
    dest.mkdir(exist_ok=True)
    for key, bounds in FIGURES.items():
        volume, page, xref = map(int, key.split('-')[:3])
        with fitz.open(ROOT / f'site/sources/Anatomy OSPE compiled-{volume}.pdf') as doc:
            if xref not in {im[0] for im in doc[page - 1].get_images()}:
                raise ValueError(f'Unknown PDF image {key}')
            image = doc.extract_image(xref)
        path = dest / f'{key}.jpg'
        if image['ext'] == 'jpeg' and not bounds:
            path.write_bytes(image['image'])
            continue
        with fitz.open(stream=image['image']) as figure:
            page = figure[0]
            matrix = fitz.Matrix(image['width'] / page.rect.width, image['height'] / page.rect.height)
            clip = fitz.Rect(bounds) * ~matrix if bounds else page.rect
            page.get_pixmap(matrix=matrix, clip=clip).save(path, jpg_quality=96)


if __name__ == '__main__':
    extract()
