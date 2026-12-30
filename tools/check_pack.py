"""Check full and compact exports locally with Playwright and Chromium.

python3 -B tools/check_pack.py --fixtures
python3 -B tools/check_pack.py --college site/college --contact-sheet ../charts.jpg

Fixtures and the optional contact sheet use Pillow. Software checks rotations,
but a person must still inspect the original scans for uprightness.
"""

import argparse
from hashlib import sha256
from pathlib import Path
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright

from smoke import check, serve

TOOLS = Path(__file__).resolve().parent
COUNTS = (47, 20, 20, 20, 20, 20, 20, 9, 20, 20, 11)
FILES = [f"{i}-{p}.jpg" for i, count in enumerate(COUNTS) for p in range(1, count + 1)]
FILES += [f"s{n}.jpg" for n in range(32)]
FILES += ["cerebrum-lateral.jpg", "cerebrum-medial.jpg", "cord-cauda.jpg"]
# Independent baseline from the four chart documents, including the upright pages.
CHARTS = {
    0: "OSPE Charts",
    8: "M1 Charts AT-1",
    9: "M1 Charts AT-2",
    10: "M1 Charts AT-3",
}
CLOCKWISE = {0: {2, 3, 17, 23, 24, 25, 28, 42}, 10: {8, 9}}
COUNTERCLOCKWISE = {
    0: {*range(8, 12), 14, 15, 16, *range(18, 23), *range(29, 42), 43},
    8: {*range(1, 11), *range(15, 19)},
    9: {2, 3, 7, 8, 9, *range(11, 21)},
    10: set(range(1, 8)),
}
ANGLES = {
    f"{doc}-{n}.jpg": 90
    if n in CLOCKWISE.get(doc, ())
    else -90
    if n in COUNTERCLOCKWISE[doc]
    else 0
    for doc in CHARTS
    for n in range(1, COUNTS[doc] + 1)
}


def make_fixtures(folder):
    from PIL import Image, ImageDraw

    folder.mkdir()
    for name in FILES:
        image = Image.new("RGB", (256, 360), "white")
        ImageDraw.Draw(image).text((10, 10), "TEST ONLY / TOP / " + name, fill="black")
        image = image.rotate(ANGLES.get(name, 0), expand=True)
        image.save(folder / name)


def contact_sheet(pack, output):
    from PIL import Image, ImageDraw

    sheet = Image.new("RGB", (7 * 360, 14 * 390), "#10151a")
    draw = ImageDraw.Draw(sheet)
    for i, (file, angle) in enumerate(ANGLES.items()):
        x, y = (i % 7) * 360, (i // 7) * 390
        flagged = file == "0-46.jpg"
        label = "0-46 - CHECK LEADERS" if flagged else Path(file).stem
        draw.text(
            (x + 10, y + 6), label, fill="orange" if flagged else "white", font_size=16
        )
        with Image.open(pack / file) as scan:
            scan.thumbnail((340, 340))
            thumb = scan.rotate(-angle, expand=True)
            sheet.paste(thumb, (x + (360 - thumb.width) // 2, y + 30))
    with output.open("xb") as file:
        sheet.save(file, format="JPEG", quality=92)


def check_charts(page, compact):
    page.locator("nav").get_by_text("Progress", exact=True).click()
    page.get_by_role("button", name="College pages").click()
    expect(page.get_by_role("button", name="Download PDF")).to_have_count(0 if compact else 1)
    expect(page.get_by_role("button", name="Review sheet")).to_be_visible()
    thumbs = page.locator("#pages .av-strip button")
    plane = page.locator("#pages .av-plane")

    def check_angle(degrees):
        if f"rotate({degrees}deg)" not in plane.evaluate("el => el.style.transform"):
            raise AssertionError(f"Expected rotation of {degrees} degrees on {doc}-{n}")

    for doc, title in CHARTS.items():
        page.get_by_label("Document", exact=True).select_option(str(doc + 1))
        expect(thumbs).to_have_count(COUNTS[doc])
        for n in range(1, COUNTS[doc] + 1):
            angle = ANGLES[f"{doc}-{n}.jpg"]
            thumbs.nth(n - 1).click()
            expect(plane.locator("img")).to_have_attribute("alt", f"{title} · p. {n}")
            expect(plane).to_be_visible()
            check_angle(angle)
            if doc == 0 and n == 8:
                page.locator("#pages [data-av=rotate]").click()
                check_angle(angle + 90)
                page.locator("#pages .av-zoom").select_option("reset")
                check_angle(angle)


def check_exam(page):
    page.locator("nav").get_by_text("Practice", exact=True).click()
    page.get_by_role("button", name="19 stations").click()
    for n in range(1, 20):
        expect(page.get_by_text(f"Station {n} / 19", exact=True)).to_be_visible()
        if page.evaluate("Boolean(topics[state.run.queue[state.run.n]].exam)"):
            expect(page.locator("#test .av-plane")).to_be_visible()
            expect(page.locator("#test .av-pin, #test .av-credit")).to_have_count(0)
        elif n <= 4:
            raise AssertionError("Missing histology field")
        answer = f"Test response {n}"
        page.locator("#model textarea").first.fill(answer)
        page.get_by_role("button", name="Show model answer").click()
        expect(page.locator("#model .response")).to_contain_text(answer)
        page.get_by_role("button", name="Got it").click()
    expect(page.get_by_text("Set complete", exact=True)).to_be_visible()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--fixtures", action="store_true")
    mode.add_argument("--college", type=Path, default=TOOLS.parent / "site/college")
    parser.add_argument(
        "--contact-sheet", type=Path, help="New JPEG outside the checkout"
    )
    args = parser.parse_args()
    if args.contact_sheet:
        dest = args.contact_sheet.resolve()
        if (
            dest.is_relative_to(TOOLS.parent)
            or dest.exists()
            or dest.suffix.lower() not in (".jpg", ".jpeg")
        ):
            parser.error("Choose a new JPEG path outside the repository")
    with TemporaryDirectory(prefix="anatp-") as temp:
        work = Path(temp)
        pack = work / "fixtures" if args.fixtures else args.college
        if args.fixtures:
            print("Using synthetic placeholders only.", flush=True)
            make_fixtures(pack)
        subprocess.run(["node", TOOLS / "audit.cjs", pack], check=True)
        hashes = {
            name: sha256((pack / name).read_bytes()).hexdigest() for name in FILES
        }

        for folder in ("figures", "college-clean", "plates", "photos", "refs", "sources"):
            for file in (TOOLS.parent / "site" / folder).iterdir():
                if file.suffix in {".jpg", ".webp", ".pdf", ".csv"}:
                    hashes[folder + "/" + file.name] = sha256(file.read_bytes()).hexdigest()

        def exercise(page, compact=False):
            expected = {k: v for k, v in hashes.items() if not (compact and k.endswith(".pdf"))}
            page.evaluate(
                """async hashes => {
                for (const [name, expected] of Object.entries(hashes)) {
                    const file = await fetch(media(name.includes('/') ? name : 'college/' + name));
                    const hash = await crypto.subtle.digest('SHA-256', await file.arrayBuffer());
                    const hex = Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2, '0')).join('');
                    if (hex !== expected) throw Error('Mismatched file: ' + name);
                }
            }""",
                expected,
            )
            check_charts(page, compact)
            check_exam(page)
            print(
                f"Verified {len(expected)} files, {len(ANGLES)} chart rotations and 19 stations.",
                flush=True,
            )

        site = work / "site"
        site.mkdir()
        for script, path in [
            ("export.py", site / "index.html"),
            ("folder.py", work / "pack.zip"),
        ]:
            subprocess.run(
                [sys.executable, "-B", TOOLS / script, path, "--college", pack],
                check=True,
            )
        compact = site / "compact.html"
        subprocess.run(
            [sys.executable, "-B", TOOLS / "export.py", compact, "--college", pack, "--compact"],
            check=True,
        )
        assert compact.stat().st_size < (site / "index.html").stat().st_size
        with ZipFile(work / "pack.zip") as archive:
            archive.extractall(site)
        with serve(site) as url, sync_playwright() as p:
            browser = p.chromium.launch(executable_path=shutil.which("chromium"))
            check(browser, url, mobile=False, standalone=True, exercise=exercise)
            check(
                browser,
                url + "Anatomy/",
                mobile=True,
                standalone=False,
                exercise=exercise,
            )
            check(
                browser,
                url + "compact.html",
                mobile=True,
                standalone=True,
                exercise=lambda page: exercise(page, compact=True),
            )
            browser.close()
        if args.contact_sheet:
            contact_sheet(pack, dest)
            print("Inspect the contact sheet manually for upright scans.")


if __name__ == "__main__":
    main()
