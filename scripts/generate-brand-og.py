"""Generate the 1200x630 brand og card from the light orbit mark.

The previous BRAND_IMAGE was the square 512x512 mark itself (artwork
touching both side edges); X's summary_large_image center-crops square
images to 1.91:1, cutting the stem and orbit. This generator centers the
complete mark on an opaque 1200x630 canvas in the site's light background
(#F5F5F1, src/index.css body) so no crop can touch the artwork.

Re-run: python scripts/generate-brand-og.py
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public" / "Logo" / "orange-tomato-orbit-mark-light-512w.webp"
OUT = ROOT / "public" / "Logo" / "orange-tomato-orbit-mark-og-1200x630.webp"

CANVAS_W, CANVAS_H = 1200, 630
BG = (245, 245, 241, 255)  # #F5F5F1
MARK_H = 480


def main() -> None:
    mark = Image.open(SRC).convert("RGBA")
    mark = mark.crop(mark.getchannel("A").getbbox())
    scale = MARK_H / mark.height
    mark = mark.resize((round(mark.width * scale), MARK_H), Image.LANCZOS)

    canvas = Image.new("RGBA", (CANVAS_W, CANVAS_H), BG)
    canvas.alpha_composite(mark, ((CANVAS_W - mark.width) // 2, (CANVAS_H - mark.height) // 2))
    canvas.convert("RGB").save(OUT, quality=92, method=6)
    print(f"wrote {OUT} ({canvas.width}x{canvas.height}), mark {mark.width}x{mark.height}")


if __name__ == "__main__":
    main()
