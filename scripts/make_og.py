#!/usr/bin/env python3
"""Draw the CalcPulse share card (public/og/default.png, 1200x630).

Every page's `og:image` pointed at nothing before this file existed, so a link
pasted into Slack, X, a mail client or an answer engine previewed as a blank box
while `twitter:card` claimed `summary_large_image`.

Run:  python3 scripts/make_og.py
No network, no external asset: the mark and the copy are drawn here so the card
can be regenerated after a wording change.

Type is set with Liberation Sans (metric-compatible with Arial) because the site's
Inter webfont is not installed on the build machine; the card is a static image and
never loads a font at runtime.
"""

from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
INK = "#0d1117"
INK_SOFT = "#8b93a7"
WHITE = "#f6f7f9"
PULSE = "#34b98a"

FONT_DIR = Path("/usr/share/fonts/truetype/liberation")
BOLD = FONT_DIR / "LiberationSans-Bold.ttf"
REGULAR = FONT_DIR / "LiberationSans-Regular.ttf"


def draw_pulse(draw: ImageDraw.ImageDraw, x: int, y: int, width: int, scale: float) -> None:
    """The favicon's waveform, redrawn at card scale."""
    points = [(0, 0.35), (0.12, 0.35), (0.2, 0.0), (0.32, 0.95), (0.44, 0.42),
              (0.54, 0.72), (0.62, 0.5), (1.0, 0.5)]
    pts = [(x + px * width, y + py * 60 * scale) for px, py in points]
    draw.line(pts, fill=PULSE, width=max(4, int(9 * scale)), joint="curve")


def main() -> None:
    img = Image.new("RGB", (W, H), INK)
    draw = ImageDraw.Draw(img)

    # A single hairline frame, so the card keeps an edge on white timelines.
    draw.rectangle([24, 24, W - 24, H - 24], outline="#1b2230", width=2)

    kicker = ImageFont.truetype(str(BOLD), 30)
    headline = ImageFont.truetype(str(BOLD), 78)
    sub = ImageFont.truetype(str(REGULAR), 36)
    foot = ImageFont.truetype(str(REGULAR), 26)

    draw.text((72, 76), "CALCPULSE", font=kicker, fill=PULSE)

    draw.text((72, 148), "Guides with the", font=headline, fill=WHITE)
    draw.text((72, 238), "calculator built in", font=headline, fill=WHITE)

    draw_pulse(draw, 76, 364, 540, 0.8)

    draw.text((72, 430), "AI, automation and small-business cost:", font=sub, fill=INK_SOFT)
    draw.text((72, 476), "the working shown, in your browser.", font=sub, fill=INK_SOFT)

    draw.text((72, 546), "calcpulse.pages.dev  ·  no sign-up, no email gate",
              font=foot, fill=INK_SOFT)

    out = Path(__file__).resolve().parent.parent / "public" / "og" / "default.png"
    out.parent.mkdir(parents=True, exist_ok=True)
    img.save(out, format="PNG", optimize=True)
    print(f"wrote {out} ({out.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
