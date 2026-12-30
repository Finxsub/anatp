"""Check real wheel scrolling, controls and navigation in the responsive atlas."""
from pathlib import Path
import shutil

from playwright.sync_api import expect, sync_playwright
from smoke import serve


def check_scroll(page, viewer, panel):
    stage = page.locator(viewer + " .av-stage")
    expect(stage.locator("img")).to_be_visible()
    box = page.locator(panel)
    rect = box.bounding_box()
    assert box.evaluate("e => e.scrollHeight > e.clientHeight"), panel
    before = stage.bounding_box()
    assert before["height"] > 120 and before["y"] + before["height"] <= page.viewport_size["height"]
    zoom = page.locator(viewer + " .av-zoom option:checked")
    stage.click()
    page.mouse.wheel(0, -120)
    expect(zoom).to_have_text("143%")
    expect(box).to_have_js_property("scrollTop", 0)
    # Moving out of a clicked image should restore regular scrolling without
    # clicking the notes, even when the image still has keyboard focus.
    page.mouse.move(rect["x"] + 20, rect["y"] + 40)
    page.mouse.wheel(0, 1600)
    page.wait_for_function("s => document.querySelector(s).scrollTop > 0", arg=panel)
    page.mouse.wheel(0, 1000)
    page.wait_for_function("s => { const e=document.querySelector(s); return e.scrollTop + e.clientHeight >= e.scrollHeight - 1; }", arg=panel)
    bottom = box.evaluate("e => e.scrollTop")
    stage.hover()
    page.mouse.wheel(0, -80)
    page.wait_for_function("([s, y]) => document.querySelector(s).scrollTop < y", arg=[panel, bottom])
    expect(zoom).to_have_text("143%")
    assert page.evaluate("window.scrollY") == 0, panel
    assert stage.bounding_box() == before, viewer
    assert page.locator(viewer + " .av-pin, " + viewer + " .av-overlay, " + viewer + " .av-target").count() == 0


def check_stacked_scroll(browser, url):
    page = browser.new_page(viewport={"width": 390, "height": 844}, reduced_motion="reduce")
    page.set_default_timeout(5000)
    page.goto(url)
    page.evaluate("inspect(topics.find(t => t.name.startsWith('Cord tracts')).id)")
    stage = page.locator("#primary .av-stage")
    zoom = page.locator("#primary .av-zoom option:checked")
    expect(stage.locator("img")).to_be_visible()
    stage.click()
    start = page.evaluate("scrollY")
    page.mouse.wheel(0, -120)
    expect(zoom).to_have_text("143%")
    page.mouse.wheel(0, 120)
    expect(zoom).to_have_text("Fit")
    assert page.evaluate("scrollY") == start
    # Move to the header then back, keeping focus on the viewer.
    page.mouse.move(10, 10)
    stage.hover()
    page.mouse.wheel(0, 90)
    page.wait_for_function("y => scrollY > y", arg=start)
    expect(zoom).to_have_text("Fit")
    stage.click()
    page.mouse.wheel(0, -120)
    expect(zoom).to_have_text("143%")
    page.keyboard.press("Escape")
    start = page.evaluate("scrollY")
    page.mouse.wheel(0, 80)
    page.wait_for_function("y => scrollY > y", arg=start)
    expect(zoom).to_have_text("143%")
    page.keyboard.press("f")
    expanded = page.locator(".av-dialog[open] .av-stage")
    expanded.hover()
    page.mouse.wheel(0, -120)
    expect(zoom).to_have_text("205%")
    page.keyboard.press("Escape")
    expect(expanded).to_have_count(0)
    page.close()
    print("PASS embedded wheel zoom, page scrolling and expanded zoom at 390×844")


def check_radial_scroll(browser, url):
    # Reproduce the short viewport and 250% zoom reported on Radial nerve.
    page = browser.new_page(viewport={"width": 688, "height": 549},
                            device_scale_factor=1.5, has_touch=True, reduced_motion="reduce")
    page.set_default_timeout(5000)
    page.goto(url)
    page.evaluate("inspect(topics.find(t => t.name === 'Radial nerve').id)")
    stage = page.locator("#primary .av-stage")
    zoom = page.locator("#primary .av-zoom option:checked")
    expect(stage.locator("img")).to_be_visible()
    page.mouse.dblclick(345, 351)
    expect(zoom).to_have_text("250%")
    page.mouse.move(29, 209)
    page.mouse.wheel(0, 120)
    page.wait_for_function("document.querySelector('.av-zoom option:checked').text !== '250%'")
    assert page.evaluate("scrollY") == 0
    page.keyboard.press("0")
    expect(zoom).to_have_text("Fit")
    # Continuing down at minimum zoom must scroll without leaving the image.
    page.mouse.wheel(0, 90)
    page.wait_for_function("scrollY > 0")
    expect(zoom).to_have_text("Fit")
    page.mouse.move(5, 10)
    page.evaluate("scrollTo(0, 0)")
    page.touchscreen.tap(345, 351)
    page.touchscreen.tap(345, 351)
    expect(zoom).to_have_text("250%")
    cdp = page.context.new_cdp_session(page)

    def swipe(start, end):
        for i in range(13):
            cdp.send("Input.dispatchTouchEvent", {
                "type": "touchMove" if i else "touchStart",
                "touchPoints": [{"x": 339, "y": start + (end - start) * i / 12}],
            })
        cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})

    swipe(418, 235)
    assert page.evaluate("scrollY") == 0
    swipe(418, 235)
    page.wait_for_function("scrollY > 0")
    offset = page.evaluate("scrollY")
    swipe(418, 235)
    assert page.evaluate("scrollY") > offset + 140
    expect(zoom).to_have_text("250%")
    page.close()
    print("PASS Radial nerve at 688×549, wheel and touch scrolling at zoom limits")


def check_layout(browser, url, width, height):
    page = browser.new_page(viewport={"width": width, "height": height}, reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.set_default_timeout(5000)
    page.goto(url)
    page.evaluate("inspect(topics.find(t => t.name.startsWith('Cord tracts')).id)")
    check_scroll(page, "#primary", ".study-notes")
    page.get_by_role("button", name="Compare", exact=True).last.click()
    check_scroll(page, "#view0", "#view0 + .box")
    left = page.locator("#view0")
    left.get_by_role("button", name="External").click()
    left.locator(".av-zoom").select_option("200")
    page.get_by_label("Select topic").nth(1).select_option("0")
    expect(left.locator(".av-zoom")).to_have_value("200")
    expect(left.locator(".av-credit")).to_contain_text("External")
    page.evaluate("start([topics[0]])")
    page.locator("#model textarea").first.evaluate("e => e.style.height = innerHeight + 'px'")
    check_scroll(page, "#test", "#model")
    page.locator("#test .av-zoom").select_option("150")
    page.get_by_role("button", name="Show model answer").click()
    expect(page.locator("#test .av-zoom")).to_have_value("150")
    page.evaluate("ask(topics.find(t => t.name.startsWith('Cord tracts')).id)")
    page.evaluate("state.q=topics[state.viva].viva.length-1; state.answer=true; drawChain(false)")
    check_scroll(page, "#oral", "#oral + .box")
    assert not errors, errors
    print("PASS independent scrolling", width, height)
    page.close()


if __name__ == "__main__":
    with serve(Path(__file__).resolve().parents[1] / "site") as url, sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
        check_radial_scroll(browser, url)
        check_stacked_scroll(browser, url)
        for width, height in [(756, 540), (820, 600), (981, 540), (1024, 600), (1280, 720)]:
            check_layout(browser, url, width, height)
        browser.close()
