"""Smoke-test the isolated Rune preview in desktop and mobile Chrome."""
from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import shutil
import threading

from playwright.sync_api import sync_playwright, expect


@contextmanager
def serve(root: Path):
    handler = partial(SimpleHTTPRequestHandler, directory=str(root))
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        yield f"http://127.0.0.1:{server.server_port}/"
    finally:
        server.shutdown()
        server.server_close()
        thread.join(timeout=5)


def main():
    root = Path("tmp/rune-work-explorer").resolve()
    assert (root / "app_bg.wasm").stat().st_size > 0
    print("Rune WASM bytes:", (root / "app_bg.wasm").stat().st_size)
    out = Path("tmp/rune-browser-qa")
    out.mkdir(parents=True, exist_ok=True)
    chrome = shutil.which("google-chrome") or shutil.which("chromium")
    assert chrome, "Chrome not installed on test runner"

    with serve(root) as url, sync_playwright() as p:
        browser = p.chromium.launch(executable_path=chrome, headless=True)
        try:
            for name, width, height in (("phone", 390, 844), ("desktop", 1280, 900)):
                page = browser.new_page(viewport={"width": width, "height": height})
                errors = []
                page.on("pageerror", lambda error: errors.append(str(error)))
                try:
                    page.goto(url, wait_until="load")
                    expect(page.locator("#status")).to_have_text(
                        "Select a category to compare its documented scope.",
                        timeout=90_000,
                    )
                    canvas = page.locator("#rune-portfolio")
                    expect(canvas).to_be_visible()
                    expect(page.get_by_role("button", name="Incubation, selected", exact=True)).to_be_attached(timeout=45_000)
                    assert page.evaluate(
                        "document.documentElement.scrollWidth <= innerWidth"
                    ), f"{name}: horizontal overflow"
                    assert canvas.bounding_box()["height"] >= 100
                    page.screenshot(path=str(out / f"{name}-default.png"), full_page=True)
                    research = page.get_by_role("button", name="Research", exact=True)
                    research.focus()
                    research.press("Enter")
                    expect(page.get_by_role("button", name="Research, selected", exact=True)).to_be_attached(timeout=15_000)
                    page.screenshot(path=str(out / f"{name}-research.png"), full_page=True)
                    assert not errors, errors
                    assert page.get_by_role("link", name="Company intelligence across 309 sector folders").get_attribute("href") == "../case-studies/mca-startup-intelligence/"
                finally:
                    page.close()

            fallback = browser.new_page(viewport={"width": 390, "height": 844})
            try:
                fallback.route("**/app_bg.wasm?*", lambda route: route.abort())
                fallback.goto(url, wait_until="load")
                expect(fallback.locator("#status")).to_contain_text(
                    "This browser could not load the interactive view.",
                    timeout=30_000,
                )
                expect(fallback.locator("#rune-portfolio")).to_be_hidden()
                assert fallback.get_by_role("link", name="Company intelligence across 309 sector folders").is_visible()
                fallback.screenshot(path=str(out / "phone-fallback.png"), full_page=True)
            finally:
                fallback.close()
        finally:
            browser.close()


if __name__ == "__main__":
    main()
