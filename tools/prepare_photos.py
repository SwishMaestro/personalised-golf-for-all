"""
prepare_photos.py  (written by Claude, AI, 29 Nov 2026, for Leon's PP website)

What it does:
  1. Reads data/irons-sheet.csv (copied from Leon's "Iron data" Google Sheet).
  2. Downloads each "Photo URL" into images/irons/originals/ (skips files already there).
  3. Makes every photo look the same: background turned pure white, the club trimmed,
     then centred on a 1000 x 1000 white square with the same margin, saved as
     images/irons/<slug>.webp.
  4. Writes images/irons/credits.json (photo credit + original URL for each iron)
     and images/irons/contact-sheet.html so Leon can check all photos at once.

Run from the website folder:   python3 tools/prepare_photos.py
Needs Pillow:                   python3 -m pip install Pillow
Needs numpy for grey studio backgrounds (Takomo): python3 -m pip install numpy

Update (Claude, AI, 30 Nov 2026): photos are downloaded again when their URL in the sheet
changes (originals/sources.json remembers the URL of each file), and photos listed in
GRADIENT_BG get a stronger cleaner for grey backgrounds that fade from light to dark.
"""
import csv, json, os, re, sys, urllib.request
from PIL import Image, ImageDraw, ImageChops

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CSV = os.path.join(ROOT, "data", "irons-sheet.csv")
OUT = os.path.join(ROOT, "images", "irons")
ORIG = os.path.join(OUT, "originals")
SIZE, INNER = 1000, 820          # canvas size and the max size of the club inside it
BG = (255, 255, 255)

# Per-photo fixes (fractions of width/height): paint an area white before trimming.
PAINT_WHITE = {
    # Wilson hero photo has a "Most Wanted" award badge in the bottom-left corner.
    "wilson-dynapwr-forged-2026": [(0.0, 0.55, 0.40, 1.0)],
}

# Photos shot on a grey background that fades from light to dark (Takomo's studio photos).
# The normal corner flood-fill can't clean these, so they use whiten_gradient() instead.
GRADIENT_BG = {"takomo-101-mkii", "takomo-201-mkii"}
# How close to the background a pixel must be to turn white (default 16). The Takomo 201's bright
# top line is almost the same grey as its background, so it needs 12: at 16 part of the head turned
# white, at 9 or lower grey streaks of background stayed (Claude, 30 Nov 2026, compared side by side).
GRADIENT_TOL = {"takomo-201-mkii": 12}

# Photos where the shaft is cropped shorter, so the club would come out bigger than the others:
# scaled down so the heads look the same size (Claude, 30 Nov 2026, measured against the other photos).
SCALE = {"mizuno-jpx925-forged": 0.85}

def slug(name):
    return re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")

SOURCES = os.path.join(ORIG, "sources.json")

def download(url, path):
    """Download the photo unless the file is already there AND was downloaded from exactly this URL.
    A file with no remembered URL, or a different one, is downloaded again (fixed 30 Nov: before, a file
    with no remembered URL was trusted, so new links in the sheet were never fetched)."""
    seen = json.load(open(SOURCES)) if os.path.exists(SOURCES) else {}
    name = os.path.basename(path)
    up_to_date = os.path.exists(path) and os.path.getsize(path) > 0 and seen.get(name) == url
    if not up_to_date:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=30) as r, open(path, "wb") as f:
            f.write(r.read())
    seen[name] = url
    json.dump(seen, open(SOURCES, "w"), indent=2)

def to_rgb_on_white(im):
    im = im.convert("RGBA")
    base = Image.new("RGBA", im.size, BG + (255,))
    base.alpha_composite(im)
    return base.convert("RGB")

def whiten_background(im, tol=22):
    """Flood-fill from the 4 corners so plain grey/white studio backgrounds become pure white."""
    w, h = im.size
    for xy in [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)]:
        r, g, b = im.getpixel(xy)
        if min(r, g, b) > 170 and max(r, g, b) - min(r, g, b) < 25:   # light, neutral corner only
            ImageDraw.floodfill(im, xy, BG, thresh=tol)
    # tidy near-white specks
    px = im.load()
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            if r > 246 and g > 246 and b > 246:
                px[x, y] = BG
    return im

def whiten_gradient(im, tol=16):
    """For grey studio backgrounds that fade from light to darker grey: fit a smooth surface to
    the border pixels (the background), then turn everything that touches the edge and is within
    `tol` of that surface white. The edge is softened by about 1 px so the club doesn't look cut out.
    Tested by Claude on Takomo's studio photos (30 Nov 2026)."""
    import numpy as np
    from PIL import ImageFilter
    a = np.asarray(im, dtype=np.float32)
    h, w, _ = a.shape
    yy, xx = np.mgrid[0:h, 0:w]
    xn, yn = xx / w, yy / h
    b = max(4, int(min(w, h) * 0.04))                       # 4% border = background samples
    m = np.zeros((h, w), bool); m[:b] = m[-b:] = True; m[:, :b] = m[:, -b:] = True
    lum = a.mean(2)
    m &= np.abs(lum - np.median(lum[m])) < 45                # skip the shaft where it touches the edge
    def feats(x, y):
        return np.stack([np.ones_like(x), x, y, x*x, x*y, y*y, x**3, y**3, x*x*y, x*y*y], -1)
    F = feats(xn[m], yn[m])
    coef = [np.linalg.lstsq(F, a[..., c][m], rcond=None)[0] for c in range(3)]
    bg = np.stack([feats(xn, yn) @ k for k in coef], -1)
    d = np.abs(a - bg).max(2)
    cand = Image.fromarray(((d < tol) * 255).astype(np.uint8)).copy()
    for xy in [(0, 0), (w-1, 0), (0, h-1), (w-1, h-1), (w//2, 0), (w//2, h-1), (0, h//2), (w-1, h//2)]:
        if cand.getpixel(xy) == 255:
            ImageDraw.floodfill(cand, xy, 128)
    keep = (np.asarray(cand) != 128)
    alpha = (Image.fromarray((keep * 255).astype(np.uint8))
             .filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.2)))
    return Image.composite(im, Image.new("RGB", im.size, BG), alpha)

def trim(im):
    diff = ImageChops.difference(im, Image.new("RGB", im.size, BG)).convert("L")
    diff = diff.point(lambda v: 255 if v > 14 else 0)
    box = diff.getbbox()
    return im.crop(box) if box else im

def square(im, scale=1.0):
    inner = int(INNER * scale)
    im.thumbnail((inner, inner), Image.LANCZOS)
    canvas = Image.new("RGB", (SIZE, SIZE), BG)
    canvas.paste(im, ((SIZE - im.width) // 2, (SIZE - im.height) // 2))
    return canvas

def main():
    os.makedirs(ORIG, exist_ok=True)
    rows = list(csv.DictReader(open(CSV, encoding="utf-8")))
    url_col = next(c for c in rows[0] if c.startswith("Photo URL"))
    credits, done, missing = {}, [], []
    check_col = next(c for c in rows[0] if c.startswith("Leon check"))
    for r in rows:
        if (r.get(check_col) or "").strip().lower().startswith("remove"):
            continue   # removed irons (Leon check = remove) never get a photo (30 Nov)
        name, url = r["Model"].strip(), (r.get(url_col) or "").strip()
        s = slug(name)
        if not url.startswith("http"):
            missing.append(name); continue
        ext = ".png" if ".png" in url.lower() else ".webp" if ".webp" in url.lower() else ".jpg"
        raw = os.path.join(ORIG, s + ext)
        try:
            download(url, raw)
            im = to_rgb_on_white(Image.open(raw))
            for (x0, y0, x1, y1) in PAINT_WHITE.get(s, []):
                ImageDraw.Draw(im).rectangle([x0 * im.width, y0 * im.height, x1 * im.width, y1 * im.height], fill=BG)
            im = whiten_gradient(im, GRADIENT_TOL.get(s, 16)) if s in GRADIENT_BG else whiten_background(im)
            im = square(trim(im), SCALE.get(s, 1.0))
            im.save(os.path.join(OUT, s + ".webp"), "WEBP", quality=85)
            credits[s] = {"model": name, "credit": r.get("Photo credit to show", ""), "source": url}
            done.append(s)
        except Exception as e:
            print("FAILED", name, e); missing.append(name)
    json.dump(credits, open(os.path.join(OUT, "credits.json"), "w"), indent=2, ensure_ascii=False)
    cards = "".join(f'<figure><img src="{s}.webp"><figcaption>{credits[s]["model"]}</figcaption></figure>' for s in done)
    cards += "".join(f'<figure class="none"><div>no photo: drawing</div><figcaption>{m}</figcaption></figure>' for m in missing)
    open(os.path.join(OUT, "contact-sheet.html"), "w").write(
        "<!doctype html><meta charset=utf-8><title>Iron photos check</title><style>body{font:13px system-ui;background:#f4f1ea;margin:16px}"
        "main{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}figure{margin:0;background:#fff;border-radius:10px;padding:8px}"
        "img{width:100%;display:block}.none div{aspect-ratio:1;display:grid;place-items:center;color:#999}</style><main>" + cards + "</main>")
    print(f"{len(done)} photos ready, {len(missing)} use the drawing: {', '.join(missing)}")

if __name__ == "__main__":
    sys.exit(main())
