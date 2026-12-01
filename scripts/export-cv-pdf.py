"""Export the built Jekyll CV with selectable text and links.

After editing _pages/cv.md or _layouts/cv.html:
    bundle exec jekyll build
    python scripts/export-cv-pdf.py _site/cv/index.html

Requires Python Playwright and Chromium (`python -m playwright install chromium`).
Use `--channel msedge` to render with an existing Microsoft Edge install.
"""

import argparse
from pathlib import Path

from playwright.sync_api import sync_playwright


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("html", type=Path)
    parser.add_argument("--output", type=Path, default=Path("assets/cv/Tian-Lan-CV.pdf"))
    parser.add_argument("--channel")
    args = parser.parse_args()
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(channel=args.channel)
        page = browser.new_page(color_scheme="light")
        page.goto(args.html.resolve(strict=True).as_uri(), wait_until="load")
        page.locator("main.cv-document h1").wait_for()
        page.evaluate("document.fonts.ready")
        args.output.parent.mkdir(parents=True, exist_ok=True)
        page.pdf(path=args.output, prefer_css_page_size=True, tagged=True)
        browser.close()


if __name__ == "__main__":
    main()
