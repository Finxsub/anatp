"""Run python3 tools/check_state.py to check history and local study progress."""

import shutil

from playwright.sync_api import expect, sync_playwright

from smoke import ROOT, TOPIC, check, serve


def exercise(page):
    # Check the assembled galleries, including the source groups and citation
    # buttons that are created at runtime rather than stored in the topic data.
    page.evaluate(r"""() => {
        for (const t of topics) {
            const citations = document.createElement('div');
            citations.innerHTML = pageLinks(t);
            const labels = [...citations.querySelectorAll('button')].map(b => b.textContent);
            if (!labels.length || labels.some(s => s.includes('NaN')))
                throw Error('Broken citation for ' + t.name);
            if (t.images[0]?.group !== 'College' || (t.exam && t.exam.group !== 'College'))
                throw Error('Expected college material for ' + t.name);
            let external = false;
            for (const im of t.images) {
                const local = /^(college|college-clean|figures)\//.test(im.src);
                if (im.group !== (local ? 'College' : 'External') || (local && external))
                    throw Error('Incorrect gallery group for ' + im.src);
                external ||= !local;
                const key = im.src.match(/^college\/(\d+-\d+)[.]jpg$/)?.[1];
                if (key && !labels.includes(cite(key)))
                    throw Error('Missing source citation for ' + im.src);
            }
        }
    }""")
    main = page.locator("main")
    nav = page.locator("nav")
    heading = main.locator("h1")

    def click(name, scope=main):
        scope.get_by_role("button", name=name, exact=True).click()

    # Back must return to the filtered list, even after a reload. Leading
    # newlines are significant in textarea values and can be lost in HTML.
    click("Epithelium")
    group = main.locator(".chips .active")
    expect(group).to_have_text("Epithelium")
    count = main.locator("article").count()
    main.get_by_text(TOPIC, exact=True).click()
    click("Save topic")
    note = "\nCue <1> & 2\nSecond line"
    field = main.get_by_label("My notes")
    field.fill(note)
    page.reload()
    expect(field).to_have_value(note)
    page.go_back()
    expect(group).to_have_text("Epithelium")
    expect(main.locator("article")).to_have_count(count)
    page.go_forward()
    expect(field).to_have_value(note)

    # Follow a college citation, browse to a different page, then return
    # through browser history. The reader should remember each document.
    click("Compiled 1 · p. 4")
    page_number = main.get_by_label("Page number")
    document = main.get_by_label("Document", exact=True)
    scan = main.locator("#pages .av-plane img")

    def expect_scan(citation):
        expect(scan).to_have_attribute("alt", citation)
        expect(scan).to_be_visible()

    expect_scan("Compiled 1 · p. 4")
    page_number.select_option(index=6)
    expect_scan("Compiled 1 · p. 7")
    document.select_option("3")
    expect_scan("Compiled 2 · p. 1")
    page_number.select_option(index=3)
    expect_scan("Compiled 2 · p. 4")
    page.reload()
    expect_scan("Compiled 2 · p. 4")
    page.go_back()
    expect_scan("Compiled 1 · p. 7")
    page.go_back()
    expect(field).to_have_value(note)

    # Changing the right comparison topic must leave the left image intact.
    click("Compare")
    left = main.locator("#view0")
    click("External", left)
    expect(left.locator(".av-plane img")).to_be_visible()
    zoom = left.get_by_label("Image zoom")
    zoom.select_option("200")
    pickers = main.get_by_label("Select topic")
    pickers.last.select_option(label="Clavicle")
    pair = main.locator(".twins h3")
    expect(pair).to_have_text([TOPIC, "Clavicle"])
    expect(left.locator(".av-credit")).to_contain_text("External")
    expect(zoom).to_have_value("200")
    expect(main.locator("#view1 .av-credit")).to_contain_text("College")
    click("Swap")
    expect(pair).to_have_text(["Clavicle", TOPIC])
    page.go_back()
    expect(pair).to_have_text([TOPIC, "Clavicle"])
    page.reload()
    expect(pair).to_have_text([TOPIC, "Clavicle"])

    # A different viva topic starts a new chain. Returning to the first
    # must restore both the current question and its hidden answer.
    click("Saved", nav)
    main.get_by_text(TOPIC, exact=True).click()
    click("Viva")
    click("Reveal answer")
    click("Follow-up")
    expect(main.locator(".follow")).to_have_count(2)
    pickers.select_option(label="Clavicle")
    expect(main.locator(".study h2")).to_have_text("Clavicle")
    expect(main.locator(".follow")).to_have_count(1)
    page.go_back()
    expect(main.locator(".study h2")).to_have_text(TOPIC)
    expect(main.locator(".follow")).to_have_count(2)
    expect(main.locator(".follow .accent")).to_have_count(1)

    # Start a multi-station set and fill only the last finding. The model
    # answer must retain the empty slots and the chosen magnification.
    click("Atlas", nav)
    expect(heading).to_have_text(TOPIC)
    click("Histology")
    click("Hide names")
    expect(main.get_by_text(TOPIC, exact=True)).to_have_count(0)
    click("Saved", nav)
    expect(main.get_by_text(TOPIC, exact=True)).to_be_visible()
    click("Atlas", nav)
    click("Hide names")
    click("Practice set")
    expect(main).to_contain_text(f"Station 1 / {count}")
    draft = main.get_by_label("Finding 3")
    draft.fill(note)
    page.reload()
    expect(draft).to_have_value(note)
    station_zoom = main.locator("#test").get_by_label("Image zoom")
    station_zoom.select_option("200")
    click("Show model answer")
    expect(station_zoom).to_have_value("200")
    expect(main.locator(".response li")).to_have_text(["—", "—", "—", note])
    click("Edit answers")
    expect(station_zoom).to_have_value("200")
    expect(draft).to_have_value(note)
    click("Show model answer")
    click("Got it")
    expect(main).to_contain_text(f"Station 2 / {count}")
    expect(draft).to_have_value("")
    click("Progress", nav)
    expect(main).to_contain_text("1 confident")
    page.go_back()
    expect(main).to_contain_text(f"Station 2 / {count}")
    click("Previous station")
    expect(draft).to_have_value(note)
    click("Clear")
    page.reload()
    expect(draft).to_have_value("")
    click("Saved", nav)
    main.get_by_text(TOPIC, exact=True).click()
    expect(field).to_have_value(note)

    # Seed an outdated route before startup, after pagehide saves the old
    # page. Valid notes and bookmarks should survive invalid topic IDs.
    page.add_init_script("""localStorage.setItem('subash.anatomy.v3', JSON.stringify({
        tab: 0, ch: 998, group: 'stale', detail: 432, saved: [0, -1, 0],
        notes: {0: 'Keep me'}, pair: [50, 500], run: {queue: [999], n: 0}
    }))""")
    page.reload()
    expect(heading).to_have_text("Histology")
    click("Saved", nav)
    expect(main.locator("article")).to_have_count(1)
    main.get_by_text(TOPIC, exact=True).click()
    expect(field).to_have_value("Keep me")
    click("Practice", nav)
    expect(main).to_contain_text("Choose your set")


if __name__ == "__main__":
    with serve(ROOT / "site") as url, sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=shutil.which("chromium"))
        for mobile in (False, True):
            check(browser, url, mobile=mobile, standalone=False, exercise=exercise)
        browser.close()
