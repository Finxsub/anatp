"""Exercise the full Atlas and its self-contained HTML with Python Playwright."""

from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory
from threading import Thread
from urllib.parse import urljoin

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
TOPIC = "Simple cuboidal epithelium"


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


@contextmanager
def serve(directory):
    handler = partial(QuietHandler, directory=str(directory))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            yield f"http://127.0.0.1:{server.server_port}/"
        finally:
            server.shutdown()
            thread.join()


def exercise(page):
    page.evaluate(r"""() => {
        if (topics.length !== 152) throw Error('Topic count');
        for (const t of topics) {
            if (t.cover.group !== 'College' || (t.exam && t.exam.group !== 'College'))
                throw Error('Non-college cover or station: ' + t.name);
            if (new Set(t.images.map(i => i.src)).size !== t.images.length)
                throw Error('Duplicate image: ' + t.name);
            for (const im of t.images) {
                const local = /^(college|college-clean|figures)\//.test(im.src);
                if (im.group !== (local ? 'College' : 'External')) throw Error(im.src);
            }
        }
    }""")
    main = page.locator("main")
    nav = page.locator("nav")

    def click(name, scope=main):
        scope.get_by_role("button", name=name, exact=True).click()

    expect(main.locator("h1")).to_have_text("Histology")
    expect(main.locator("article")).to_have_count(32)
    main.get_by_text(TOPIC, exact=True).click()
    expect(main.locator("#primary .av-plane img")).to_be_visible()
    click("Recall mode")
    prompt = main.locator(".recall-prompt").first
    expect(prompt.locator("ul")).to_be_hidden()
    prompt.locator("summary").click()
    expect(prompt.locator("ul")).to_be_visible()
    click("Recall mode")
    page.keyboard.press("ArrowRight")
    expect(main.locator("h1")).not_to_have_text(TOPIC)
    page.keyboard.press("ArrowLeft")
    expect(main.locator("h1")).to_have_text(TOPIC)
    page.keyboard.press("f")
    dialog = page.get_by_role("dialog", name="Expanded image")
    expect(dialog).to_be_visible()
    assert dialog.locator(".av-stage").bounding_box()["height"] >= page.viewport_size["height"] * .98
    click("Next image", dialog)
    expect(dialog.locator(".av-counter")).to_contain_text("2/2")
    click("Previous image", dialog)
    click("Controls", dialog)
    expect(dialog.locator('.av-pin, .av-legend, input[type=range]')).to_have_count(0)
    click("Hide controls", dialog)
    page.keyboard.press("Escape")
    expect(dialog).to_have_count(0)
    expect(main.locator(".av-pin, .av-legend, .av-overlay")).to_have_count(0)
    zoom = main.get_by_label("Image zoom")
    zoom.select_option("200")
    page.wait_for_function("document.querySelector('.av-plane').style.transform.includes('scale(2)')")
    main.locator(".av-stage").press("+")
    expect(zoom.locator("option:checked")).to_have_text("270%")
    click("Rotate right (R)")
    page.wait_for_function(
        "document.querySelector('.av-plane').style.transform.includes('rotate(90deg)')"
    )
    zoom.select_option("reset")
    click("Save topic")
    main.locator("#note").fill("Cue <1> & 2")
    page.reload()
    expect(main.locator("#note")).to_have_value("Cue <1> & 2")
    click("Compare")
    pair = main.locator(".twins h3")
    names = pair.all_text_contents()
    expect(pair).to_have_count(2)
    click("Swap")
    expect(pair).to_have_text(names[::-1])
    click("Saved", nav)
    main.get_by_text(TOPIC, exact=True).click()
    click("Viva")
    click("Reveal answer")
    expect(main.locator("#chain .accent")).to_contain_text("Kidney tubules")
    click("Follow-up")
    expect(main.locator(".follow")).to_have_count(2)

    click("Saved", nav)
    click("Practice saved")
    expect(main.locator("#test .av-plane img")).to_be_visible()
    expect(main.locator("#test .av-pin, #test .av-credit")).to_have_count(0)
    answer = main.get_by_label("Identify this slide.")
    answer.fill("Cuboidal cells")
    page.reload()
    expect(answer).to_have_value("Cuboidal cells")
    click("Show model answer")
    expect(main.locator("#model h2")).to_have_text(TOPIC)
    expect(main.locator(".response")).to_contain_text("Cuboidal cells")
    click("Review again")
    click("Retry 1")
    click("Show model answer")
    click("Got it")
    click("Progress", nav)
    expect(main).to_contain_text("1 confident · 0 to review")
    expect(main).to_contain_text("227 college pages")
    click("19 stations")
    expect(main).to_contain_text("Station 1 / 19")

    def search(topic):
        click("Search topics", page)
        page.get_by_role("searchbox").fill(topic)
        click(topic, page.locator("dialog"))

    search("Clavicle")
    expect(main.locator("#primary .av-plane img")).to_be_visible()
    expect(main.locator("#primary .av-credit")).to_contain_text("Compiled 2 · p. 19")
    click("External", main.locator("#primary .av-sources"))
    expect(main.locator("#primary .av-plane img")).to_be_visible()
    expect(main.locator("#primary .av-credit a")).to_be_visible()
    view = main.locator("#primary")
    expect(view.locator(".av-credit")).to_contain_text("2D illustration")
    view.locator('button[data-kind="Photo"]').click()
    expect(view.locator(".av-credit")).to_contain_text("Specimen photo")
    expect(view.locator(".av-plane img")).to_be_visible()
    click("College", view.locator(".av-sources"))
    expect(view.locator(".av-credit")).to_contain_text("Compiled 2 · p. 19")
    expect(view.locator('button[data-kind="Photo"]')).to_be_hidden()
    view.locator(".av-stage").press("w")
    view.locator(".av-stage").press("0")
    click("Practice")
    expect(main.locator("#test img")).to_have_count(0)
    expect(main).to_contain_text("Recall")

    for name, crop in [
        ("Superolateral cerebrum", "cerebrum-lateral"),
        ("Medial cerebrum & corpus callosum", "cerebrum-medial"),
        ("Spinal cord & cauda equina", "cord-cauda"),
    ]:
        search(name)
        click("Practice")
        slide = main.locator("#test .av-plane img")
        expect(slide).to_be_visible()
        expect(slide).to_have_attribute(
            "src", page.evaluate("path => media(path)", f"college/{crop}.jpg")
        )
        expect(slide).to_have_attribute("alt", "College station image")
        expect(main.get_by_label("Identify the specimen or chart.")).to_be_visible()
        expect(main).not_to_contain_text(name)
        click("Show model answer")
        expect(main.locator("#model h2")).to_have_text(name)

    for name in ["Patella", "Masseter", "Orbicularis oculi", "Orbicularis oris"]:
        search(name)
        expect(main).to_contain_text("Study only")
        expect(main.get_by_role("button", name="Practice", exact=True)).to_have_count(0)
    if page.evaluate("stations().flat().some(t => t.studyOnly)"):
        raise AssertionError("Study-only topic eligible for exam")

    search("Horizontal brain · basal nuclei")
    warning = main.locator(".review-note")
    expect(warning).to_contain_text("p. 46")
    expect(warning).to_contain_text("instructor")
    click("Viva")
    expect(warning).to_be_visible()
    click("Atlas", nav)
    click("Practice")
    click("Show model answer")
    expect(warning).to_be_visible()


def check(browser, url, mobile, standalone, exercise=exercise):
    width = 390 if mobile else 1280
    with browser.new_context(
        viewport={"width": width, "height": 844},
        is_mobile=mobile,
        has_touch=mobile,
        reduced_motion="reduce",
        service_workers="block",
    ) as context:
        page = context.new_page()
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on(
            "response",
            lambda r: errors.append(f"{r.status} {r.url}") if r.status >= 400 else None,
        )

        def local_only(route):
            target = route.request.url
            if target == url or (
                not standalone and target.startswith(urljoin(url, "."))
            ):
                route.continue_()
            else:
                errors.append("Unexpected resource: " + target[:200])
                route.abort()

        page.route("**/*", local_only)
        page.set_default_navigation_timeout(120000)
        page.goto(url)
        page.set_default_timeout(6000)
        exercise(page)
        if errors:
            raise RuntimeError(errors)
        print("PASS", "standalone" if standalone else "source", width, flush=True)


if __name__ == "__main__":
    with TemporaryDirectory() as out, sync_playwright() as playwright:
        subprocess.run(
            [sys.executable, ROOT / "tools/export.py", Path(out) / "index.html"],
            check=True,
        )
        browser = playwright.chromium.launch(executable_path=shutil.which("chromium"))
        for standalone, root in [(False, ROOT / "site"), (True, out)]:
            with serve(root) as url:
                for mobile in (False, True):
                    check(browser, url, mobile, standalone)
        browser.close()
