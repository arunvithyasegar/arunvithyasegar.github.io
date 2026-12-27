"""Smoke-test the isolated Rune preview in desktop and mobile Chrome."""
from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import re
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
        # Mirror Rune upstream's Linux software-WebGPU smoke configuration.
        # This is an isolated local preview browser, not production settings.
        browser = p.chromium.launch(
            executable_path=chrome,
            headless=True,
            args=[
                "--enable-unsafe-webgpu",
                "--enable-unsafe-swiftshader",
                "--enable-features=Vulkan",
                "--use-vulkan=swiftshader",
                "--use-angle=swiftshader",
                "--use-webgpu-adapter=swiftshader",
                "--ignore-gpu-blocklist",
            ],
        )
        try:
            for name, width, height in (("phone", 390, 844), ("desktop", 1280, 900)):
                page = browser.new_page(viewport={"width": width, "height": height})
                errors = []
                requests = []
                page.on("pageerror", lambda error: errors.append(str(error)))
                page.on("request", lambda request: requests.append(request.url))
                try:
                    page.goto(url, wait_until="load")
                    expect(page.locator("#rune-portfolio")).to_be_hidden()
                    assert not any("app_bg.wasm" in request for request in requests)
                    page.get_by_role("button", name="Load Rune explorer").click()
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
                except Exception:
                    page.screenshot(path=str(out / f'{name}-error.png'), full_page=True)
                    print(page.locator('main').aria_snapshot(), errors)
                    raise
                finally:
                    page.close()

            fallback = browser.new_page(viewport={"width": 390, "height": 844})
            try:
                fallback.route(re.compile(r"/app_bg\.wasm(?:\?.*)?$"), lambda route: route.abort())
                fallback.goto(url, wait_until="load")
                fallback.get_by_role("button", name="Load Rune explorer").click()
                expect(fallback.locator("#status")).to_contain_text(
                    "This browser could not load the interactive view.",
                    timeout=30_000,
                )
                expect(fallback.locator("#rune-portfolio")).to_be_hidden()
                assert fallback.get_by_role("link", name="Company intelligence across 309 sector folders").is_visible()
                fallback.screenshot(path=str(out / "phone-fallback.png"), full_page=True)
            finally:
                fallback.close()

            unsupported = browser.new_page(viewport={"width": 390, "height": 844})
            try:
                requests = []
                unsupported.on("request", lambda request: requests.append(request.url))
                unsupported.add_init_script("Object.defineProperty(navigator, 'gpu', {value: undefined});")
                unsupported.goto(url, wait_until="load")
                unsupported.get_by_role("button", name="Load Rune explorer").click()
                expect(unsupported.locator("#status")).to_contain_text("This browser could not load the interactive view.")
                expect(unsupported.locator("#rune-portfolio")).to_be_hidden()
                assert not any("app_bg.wasm" in request for request in requests)
                unsupported.screenshot(path=str(out / "phone-unsupported.png"), full_page=True)
            finally:
                unsupported.close()
        finally:
            browser.close()


if __name__ == "__main__":
    main()
