#!/usr/bin/env python3
"""Render Sportsburgh iOS icon, splash, and apple-touch artwork."""

from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
BG = (7, 7, 8, 255)
GOLD = (255, 182, 18, 255)
INK = (7, 7, 8, 255)
CREAM = (247, 244, 238, 255)
MUTED = (183, 177, 166, 255)


def font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    for path in candidates:
        if Path(path).exists():
            return ImageFont.truetype(path, size=size)
    return ImageFont.load_default()


def draw_mark(draw: ImageDraw.ImageDraw, cx: float, cy: float, radius: float) -> None:
    scale = radius / 22
    def p(x: float, y: float) -> tuple[float, float]:
        return (cx + (x - 24) * scale, cy + (y - 24) * scale)

    draw.ellipse((cx - radius, cy - radius, cx + radius, cy + radius), fill=GOLD)
    ring = 19.25 * scale
    draw.ellipse((cx - ring, cy - ring, cx + ring, cy + ring), outline=INK, width=max(2, int(1.35 * scale)))

    # Upper lace arc and stitches, matching public/favicon.svg.
    arc_box = (
        cx - 17.5 * scale,
        cy - 17.5 * scale,
        cx + 17.5 * scale,
        cy + 17.5 * scale,
    )
    draw.arc(arc_box, start=200, end=340, fill=INK, width=max(2, int(2.15 * scale)))
    for x, y1, y2 in (
        (13, 10.4, 18.6),
        (18, 7.6, 18.5),
        (24, 6.5, 18.6),
        (30, 7.6, 18.5),
        (35, 10.4, 18.6),
    ):
        draw.line((*p(x, y1), *p(x, y2)), fill=INK, width=max(2, int(1.25 * scale)))
    bar_y = 18.35 * scale
    draw.rounded_rectangle(
        (cx - 17 * scale, cy + (18.35 - 24) * scale, cx + 17 * scale, cy + (20.65 - 24) * scale),
        radius=max(1, int(0.6 * scale)),
        fill=INK,
    )
    mark_font = font(max(12, int(12 * scale)), bold=True)
    text = "$"
    bbox = draw.textbbox((0, 0), text, font=mark_font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    draw.text((cx - tw / 2, cy + 4.2 * scale - th / 2), text, font=mark_font, fill=INK)


def render_icon(size: int) -> Image.Image:
    image = Image.new("RGB", (size, size), BG[:3])
    draw = ImageDraw.Draw(image)
    draw_mark(draw, size / 2, size / 2, size * 0.34)
    return image


def render_splash(size: int) -> Image.Image:
    image = Image.new("RGB", (size, size), BG[:3])
    draw = ImageDraw.Draw(image)
    draw_mark(draw, size / 2, size * 0.42, size * 0.11)
    title = font(int(size * 0.055), bold=True)
    subtitle = font(int(size * 0.022), bold=False)
    title_text = "Sportsburgh"
    sub_text = "Pittsburgh sports"
    tb = draw.textbbox((0, 0), title_text, font=title)
    sb = draw.textbbox((0, 0), sub_text, font=subtitle)
    draw.text(((size - (tb[2] - tb[0])) / 2, size * 0.56), title_text, font=title, fill=GOLD[:3])
    draw.text(((size - (sb[2] - sb[0])) / 2, size * 0.63), sub_text, font=subtitle, fill=MUTED[:3])
    return image


def save_rgb(image: Image.Image, path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    image.convert("RGB").save(path, format="PNG")


def main() -> None:
    icon = render_icon(1024)
    splash = render_splash(2732)
    touch = render_icon(180)
    save_rgb(icon, ROOT / "ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png")
    splash_dir = ROOT / "ios/App/App/Assets.xcassets/Splash.imageset"
    save_rgb(splash, splash_dir / "splash-2732x2732.png")
    save_rgb(splash, splash_dir / "splash-2732x2732-1.png")
    save_rgb(splash, splash_dir / "splash-2732x2732-2.png")
    save_rgb(touch, ROOT / "public/__grok/icon-180.png")
    print("wrote Sportsburgh icon, splash, and apple-touch assets")


if __name__ == "__main__":
    main()
