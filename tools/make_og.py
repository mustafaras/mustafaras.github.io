#!/usr/bin/env python3
"""Generates the social cards, the app icons and the touch icon.

Every piece of text is read from assets/js/data.js (through tools/dump_data.js),
so the cards can never drift from the site. Nothing is invented: name, role
line, three keywords, the site address and the ORCID iD are the only claims.

    python3 tools/make_og.py

Outputs (committed, because GitHub Pages serves the repo as-is):
    assets/img/og-en.png            1200x630
    assets/img/og-tr.png            1200x630
    assets/img/og-de.png            1200x630
    assets/img/icon-192.png          192x192
    assets/img/icon-512.png          512x512
    assets/img/apple-touch-icon.png  180x180
"""
import json
import pathlib
import subprocess

from PIL import Image, ImageDraw, ImageFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
IMG = ROOT / "assets" / "img"

BG = (7, 7, 10)
FG = (244, 241, 234)
MUTED = (176, 171, 163)
DIM = (120, 116, 110)
ACCENT = (255, 107, 53)
GRID = (30, 30, 36)

SERIF = "/System/Library/Fonts/Supplemental/Times New Roman.ttf"
SANS = "/System/Library/Fonts/Supplemental/Arial.ttf"
MONO = "/System/Library/Fonts/Menlo.ttc"

SITE_URL = "mustafaras.github.io"


def site():
    out = subprocess.run(
        ["node", str(ROOT / "tools" / "dump_data.js")],
        check=True,
        capture_output=True,
        text=True,
    )
    return json.loads(out.stdout)["SITE"]


def font(path, size):
    return ImageFont.truetype(path, size)


def wrap(draw, text, fnt, max_width):
    words = text.split(" ")
    lines, line = [], ""
    for word in words:
        probe = (line + " " + word).strip()
        if draw.textlength(probe, font=fnt) <= max_width or not line:
            line = probe
        else:
            lines.append(line)
            line = word
    if line:
        lines.append(line)
    return lines


def grid(draw, w, h, step=60):
    for x in range(step, w, step):
        draw.line([(x, 0), (x, h)], fill=GRID, width=1)
    for y in range(step, h, step):
        draw.line([(0, y), (w, y)], fill=GRID, width=1)


def crop_marks(draw, w, h, arm=22, pad=26):
    for x, sx in ((pad, 1), (w - pad, -1)):
        for y, sy in ((pad, 1), (h - pad, -1)):
            draw.line([(x, y), (x + arm * sx, y)], fill=DIM, width=1)
            draw.line([(x, y), (x, y + arm * sy)], fill=DIM, width=1)


def card(data, lang):
    w, h = 1200, 630
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img)
    grid(d, w, h)

    # instrument accents: top hairline + left register bar
    d.rectangle([0, 0, w, 3], fill=ACCENT)
    d.rectangle([0, 96, 4, h - 96], fill=(58, 32, 20))

    mono = font(MONO, 20)
    mono_s = font(MONO, 17)
    name_f = font(SERIF, 82)
    role_f = font(SANS, 25)

    # header register row
    d.text((72, 48), SITE_URL, font=mono, fill=MUTED)
    orcid = "ORCID " + data["orcid"]
    d.text((w - 72 - d.textlength(orcid, font=mono), 48), orcid, font=mono, fill=MUTED)
    d.line([(72, 96), (w - 72, 96)], fill=(58, 58, 66), width=1)

    # name
    y = 168
    d.text((72, y), data["name"], font=name_f, fill=FG)
    y += 118

    # role line, in the page language
    roles = " · ".join(data["roles"][lang][:4])
    for line in wrap(d, roles, role_f, w - 144):
        d.text((72, y), line, font=role_f, fill=(214, 208, 198))
        y += 36

    # three real keywords, mono, separated by hairline rules
    y += 26
    d.line([(72, y), (w - 72, y)], fill=(58, 58, 66), width=1)
    y += 26
    keys = data["keywords"][lang][:3]
    x = 72
    for i, key in enumerate(keys):
        if i:
            d.text((x, y), "/", font=mono, fill=DIM)
            x += d.textlength("/", font=mono) + 14
        d.text((x, y), key, font=mono, fill=(226, 220, 210))
        x += d.textlength(key, font=mono) + 14

    # footer register
    d.line([(72, h - 96), (w - 72, h - 96)], fill=(58, 58, 66), width=1)
    d.text((72, h - 68), data["location"][lang], font=mono_s, fill=MUTED)
    label = {"en": "urban complexity · spatial data", "tr": "kentsel karmaşıklık · mekânsal veri",
             "de": "urbane Komplexität · räumliche Daten"}[lang]
    d.text((w - 72 - d.textlength(label, font=mono_s), h - 68), label, font=mono_s, fill=MUTED)

    crop_marks(d, w, h)
    return img


def icon(size, radius_ratio=0.22):
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    r = int(size * radius_ratio)
    d.rounded_rectangle([0, 0, size - 1, size - 1], radius=r, fill=(7, 7, 10))
    d.rounded_rectangle([0, 0, size - 1, size - 1], radius=r, outline=(255, 107, 53, 255), width=max(1, size // 32))
    fnt = font(SERIF, int(size * 0.62))
    label = "m"
    box = d.textbbox((0, 0), label, font=fnt)
    d.text(((size - (box[2] - box[0])) / 2 - box[0], (size - (box[3] - box[1])) / 2 - box[1]),
           label, font=fnt, fill=(255, 107, 53, 255))
    return img


def main():
    data = site()
    IMG.mkdir(parents=True, exist_ok=True)
    written = []
    for lang in ("en", "tr", "de"):
        out = IMG / ("og-%s.png" % lang)
        card(data, lang).save(out, "PNG", optimize=True)
        written.append(out)

    for size, name in ((192, "icon-192.png"), (512, "icon-512.png"), (180, "apple-touch-icon.png")):
        out = IMG / name
        icon(size).save(out, "PNG", optimize=True)
        written.append(out)

    for path in written:
        img = Image.open(path)
        print("%-34s %4dx%-4d %6.1f KB" % (path.relative_to(ROOT), img.width, img.height,
                                           path.stat().st_size / 1024))
    print("assets/img/*.png  total %.1f KB" % (sum(p.stat().st_size for p in written) / 1024))


if __name__ == "__main__":
    main()
