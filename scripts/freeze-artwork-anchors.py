#!/usr/bin/env python3
"""Freeze artwork anchors from measured bytes (Task 1).

Walks read-only sources, measures palette + SHAs, prints anchors JSON to
stdout. Diagnostics (ICC notes, gaps) go to stderr, never stdout, so
double-run byte comparison is meaningful.
"""
import argparse
import hashlib
import json
import os
import re
import sys
from collections import Counter

from PIL import Image

DEFAULT_DB_DIR = (r"C:\Users\user\Documents\Obsidian Vaults"
                  r"\Orange Tomato\Artwork data base")
DEFAULT_ARCHIVE_DIR = (r"C:\Users\user\Documents\Obsidian Vaults"
                       r"\Magazine and Comic Productions\volume-1-archive")
DEFAULT_DIAGRAM = (r"C:\Users\user\Desktop\DATA\Orange Tomato Archive"
                   r"\diagrams\rag-vs-maintained-wiki-correction.svg")
DEFAULT_VAULT_ROOT = r"C:\Users\user\Documents\Obsidian Vaults"


def parse_args(argv=None):
    p = argparse.ArgumentParser(
        description="Freeze artwork anchors from measured bytes. "
        "Prints anchors JSON to stdout; diagnostics to stderr.")
    p.add_argument("--db-dir", default=DEFAULT_DB_DIR,
                   help="Artwork data base directory")
    p.add_argument("--archive-dir", default=DEFAULT_ARCHIVE_DIR,
                   help="volume-1-archive directory (magazine slots)")
    p.add_argument("--diagram", default=DEFAULT_DIAGRAM,
                   help="essay diagram SVG path")
    p.add_argument("--export-dir", default=None,
                   help="duo export webp directory "
                   "(default: <repo>/design-cards)")
    p.add_argument("--vault-root", default=DEFAULT_VAULT_ROOT,
                   help="vault root used for vault-relative paths in JSON")
    return p.parse_args(argv)


def relpath(path, root):
    """Vault-relative path for JSON; None when outside the vault root."""
    try:
        rel = os.path.relpath(os.path.abspath(path),
                              os.path.abspath(root))
    except ValueError:
        return None
    if rel.startswith(".."):
        return None
    return rel.replace(os.sep, "/")

# Duo masters per Spec section 1.1 (vault-relative). Verified unreachable
# 2026-12-12 (directory absent); recorded with reachable:false, gap noted.
DUO_MASTERS = [
    "Orange Tomato/Artistic Legacy/Artwork/Source Originals/design-cards/Retro Character Design Sheet.jpg",
    "Orange Tomato/Artistic Legacy/Artwork/Source Originals/design-cards/Retro-Futuristic Researcher Duo(1).png",
]
DUO_MASTER_ALTPATH = (
    "Orange Tomato/Editorial Audits SEO and Personality/Plan/Artwork/"
    "Source Originals/design-cards/"
)

EXPORT_DIR = os.path.join(os.path.dirname(os.path.dirname(
    os.path.abspath(__file__))), "design-cards")
EXPORT_FILES = [
    "orange-tomato-character-design-sheet.webp",
    "orange-tomato-researcher-duo.webp",
]

# 8 magazine slots, verified 2026-12-12 against volume-1-archive/index.html.
SLOTS = [
    "what-did-the-score-mean",
    "what-the-agent-remembers",
    "who-authorized-the-agent",
    "when-systems-fail",
    "agent-runtime-state-and-recovery",
    "shell-decides-approval-screens",
    "agent-tooling-attack-surface",
    "cover",
]


def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def main(argv=None):
    args = parse_args(argv)
    db_dir = args.db_dir
    archive_dir = args.archive_dir
    diagram_path = args.diagram
    export_dir = (args.export_dir or os.path.join(
        os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
        "design-cards"))
    vault_root = args.vault_root
    notes = []  # stderr only

    # --- Artwork data base manifest ---
    db_files = sorted(os.listdir(db_dir))
    db_manifest = []
    icc_files = []
    for name in db_files:
        p = os.path.join(db_dir, name)
        if not os.path.isfile(p):
            continue
        entry = {"file": name, "sha256": sha256(p),
                 "bytes": os.path.getsize(p)}
        try:
            with Image.open(p) as im:
                entry["size"] = list(im.size)
                if im.info.get("icc_profile"):
                    icc_files.append(name)
                    entry["icc"] = True
        except Exception as e:  # noqa: BLE001
            entry["error"] = str(e)
            notes.append(f"unreadable database file: {name}: {e}")
        db_manifest.append(entry)
    for name in icc_files:
        notes.append(f"ICC profile present (not averaged): {name}")

    # --- Palette: joint montage of every db file, quantized once ---
    # Per-image quantization drifts centroids per image; a single 16-color
    # quantization of the full-set montage converges on shared families.
    import math
    tiles = []
    for e in db_manifest:
        if "error" in e:
            continue
        try:
            with Image.open(os.path.join(db_dir, e["file"])) as im:
                tiles.append(im.convert("RGB").resize((32, 32)))
        except Exception as ex:  # noqa: BLE001
            notes.append(f"palette sample skipped: {e['file']}: {ex}")
    cols = math.ceil(math.sqrt(len(tiles)))
    montage = Image.new(
        "RGB", (cols * 32, math.ceil(len(tiles) / cols) * 32))
    for i, t in enumerate(tiles):
        montage.paste(t, ((i % cols) * 32, (i // cols) * 32))
    mq = montage.quantize(colors=16, method=2)
    mpal = mq.getpalette()
    measured = []
    rgb_of = {}
    for count, idx in sorted(mq.getcolors(), reverse=True):
        rgb = tuple(mpal[idx * 3:idx * 3 + 3])
        hexcode = "#%02x%02x%02x" % rgb
        rgb_of[hexcode] = rgb
        measured.append({"hex": hexcode, "pixels": count})

    def lum(h):
        r, g, b = rgb_of[h]
        return 0.2126 * r + 0.7152 * g + 0.0722 * b

    def pick(score, cond):
        cands = [(score(h), h) for h in rgb_of if cond(h)]
        return max(cands)[1] if cands else None

    roles = {
        # Deterministic rules over measured centroids only; no eyeballing.
        "ink_black": min(rgb_of, key=lum),          # darkest centroid
        "paper_cream": max(rgb_of, key=lum),        # lightest centroid
        "orange_red": pick(lambda h: rgb_of[h][0] - rgb_of[h][2],
                           lambda h: rgb_of[h][0] > 150),   # max R-B
        "teal_cyan": pick(lambda h: rgb_of[h][1] + rgb_of[h][2]
                          - rgb_of[h][0],
                          lambda h: rgb_of[h][1] > 100),    # max G+B-R
        "gold": pick(lambda h: rgb_of[h][0] + rgb_of[h][1]
                     - 2 * rgb_of[h][2],
                     lambda h: rgb_of[h][0] > 150
                     and rgb_of[h][1] > 120
                     and rgb_of[h][0] - rgb_of[h][2] < 220),
    }

    # --- Essay diagram: parse fills + SHA (measured, not hardcoded) ---
    with open(diagram_path, "r", encoding="utf-8") as f:
        svg = f.read()
    fills = Counter(m.group(0).lower() for m in
                    re.finditer(r"#[0-9a-fA-F]{6}\b", svg))
    diagram = {
        "path": diagram_path,
        "vault_path": relpath(diagram_path, vault_root),
        "sha256": sha256(diagram_path),
        "bytes": os.path.getsize(diagram_path),
        "fills_by_frequency": [
            {"hex": h, "occurrences": c}
            for h, c in fills.most_common(12)],
    }

    # --- Duo exports ---
    exports = []
    for f in EXPORT_FILES:
        p = os.path.join(export_dir, f)
        entry = {"file": f, "sha256": sha256(p),
                 "bytes": os.path.getsize(p)}
        with Image.open(p) as im:
            entry["size"] = list(im.size)
            if im.info.get("icc_profile"):
                notes.append(f"ICC profile present (not averaged): {f}")
                entry["icc"] = True
        exports.append(entry)

    # --- Magazine slots against the archive index ---
    slots = []
    for slug in SLOTS:
        asset = os.path.join(archive_dir, "assets", slug + ".webp")
        if not os.path.isfile(asset):
            notes.append(f"slot asset missing: {asset}")
            slots.append({"slot": slug, "asset": None, "sha256": None})
        else:
            slots.append({"slot": slug,
                          "asset": "assets/" + slug + ".webp",
                          "sha256": sha256(asset),
                          "bytes": os.path.getsize(asset)})

    anchors = {
        "palette": {"measured_centroids": measured, "roles": roles,
                    "method": "all-db-files 32px montage, single 16-color "
                    "quantize; roles by deterministic centroid rules "
                    "in-script"},
        "duo": {
            "masters": [{"vault_path": m, "reachable": False}
                        for m in DUO_MASTERS],
            "masters_gap": (
                "Vault duo masters unreachable 2026-12-12: "
                "Artistic Legacy tree and alternate path "
                + DUO_MASTER_ALTPATH + " absent; "
                "exports below are the bind target until masters land."),
            "exports": exports,
        },
        "magazine": {"slots": slots,
                     "archive_dir": archive_dir,
                     "archive_vault_path": relpath(archive_dir, vault_root)},
        "essay": {"diagram": diagram},
        "database": {"dir": db_dir,
                     "vault_path": relpath(db_dir, vault_root),
                     "files": db_manifest},
    }

    for n in notes:
        print(f"freeze: {n}", file=sys.stderr)
    json.dump(anchors, sys.stdout, indent=2, sort_keys=True)
    sys.stdout.write("\n")


if __name__ == "__main__":
    main()
