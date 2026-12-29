"""Shared inputs for the single-file and folder exports."""

from argparse import ArgumentParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"


def inputs(description):
    parser = ArgumentParser(description=description)
    parser.add_argument("output", type=Path)
    parser.add_argument(
        "--college",
        type=Path,
        default=SITE / "college",
        help="Use a different set of rendered scans",
    )
    args = parser.parse_args()
    if args.output.resolve().is_relative_to(SITE):
        parser.error("Choose an output path outside site/")
    scans = {}
    for source in sorted((SITE / "college").glob("*.jpg")):
        path = args.college / source.name
        if not path.is_file():
            parser.error(f"Missing scan {path}")
        scans["college/" + source.name] = path
    if len(scans) != 262:
        parser.error("Incomplete college pack")
    for pattern in ("figures/*.jpg", "college-clean/*.jpg", "plates/*.webp", "photos/*.webp", "sources/*.pdf", "sources/*.csv"):
        for path in SITE.glob(pattern):
            scans[path.relative_to(SITE).as_posix()] = path
    args.output.parent.mkdir(parents=True, exist_ok=True)
    return args.output, scans
