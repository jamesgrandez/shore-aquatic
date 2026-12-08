"""Audit care guides for scientific-name problems. Writes a CSV for review.

For every guide in src/lib/plantDetails.ts:
  - guide name  = the slug as shown on the page (e.g. "Alternanther Ficoidea Green")
  - catalog sci = scientific name of the matching catalog product (same genus+species)
  - flags:
      GENUS_TYPO    slug genus is not a known genus but is 1–2 edits from one
      BODY_TYPO     description text contains a near-miss spelling of a known genus
      CATALOG_DIFF  slug genus/species differs from the catalog product's
      NO_PRODUCT    no catalog product found for the guide
Never rename slugs without adding a 308 from the old slug.

Usage: python -I scripts/audit-care-guides.py [out.csv]
"""
import csv, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LIB = os.path.join(ROOT, "src", "lib")
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "care-guide-name-audit.csv")

def edit(a, b):
    if abs(len(a) - len(b)) > 2:
        return 9
    prev = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        cur = [i]
        for j, cb in enumerate(b, 1):
            cur.append(min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (ca != cb)))
        prev = cur
    return prev[-1]

# catalog products (id, name, scientificName)
products = []
for f in ["mockData.ts", "waterGardenData.ts", "saltwaterData.ts", "livestockData.ts", "dryGoodsData.ts", "marineLivestockData.ts"]:
    t = open(os.path.join(LIB, f), encoding="utf-8").read()
    ids = list(re.finditer(r'\bid:\s*"([^"]+)"', t))
    for i, m in enumerate(ids):
        b = t[m.end():(ids[i + 1].start() if i + 1 < len(ids) else len(t))]
        sci = re.search(r'scientificName:\s*"([^"]*)"', b)
        name = re.search(r'name:\s*"([^"]*)"', b)
        if sci and sci.group(1).strip():
            products.append((m.group(1), name.group(1) if name else "", sci.group(1).strip()))

# care guides
src = open(os.path.join(LIB, "plantDetails.ts"), encoding="utf-8").read()
guides = []
for m in re.finditer(r'\n  "([a-z0-9-]+)": \{\s*\n\s*slug: "[^"]+",\s*\n\s*description: `([\s\S]*?)`,\s*\n\s*commonName: "([^"]*)"', src):
    guides.append((m.group(1), m.group(2), m.group(3)))

STOP = {"var", "sp", "spp", "cf", "x", "mini", "green", "red", "dwarf"}
genera = {p[2].split()[0].lower().strip("'\".,") for p in products}
genera |= {g[0].split("-")[0] for g in guides}
# a genus is "known" if a catalog product uses it or at least 2 guides do
counts = {}
for g in guides:
    counts[g[0].split("-")[0]] = counts.get(g[0].split("-")[0], 0) + 1
known = {p[2].split()[0].lower().strip("'\".,") for p in products} | {k for k, v in counts.items() if v >= 2}
known = {k for k in known if len(k) > 3 and k.isalpha()}

ENGLISH = {"there", "those", "these", "their", "other", "often", "water", "plant", "plants", "leaves", "under", "which"}

rows = []
for slug, desc, common in guides:
    words = slug.split("-")
    genus, species = words[0], (words[1] if len(words) > 1 else "")
    flags, suggestion = [], ""
    if genus not in known:
        near = sorted((edit(genus, k), k) for k in known)
        if near and near[0][0] <= 2:
            flags.append("GENUS_TYPO"); suggestion = near[0][1].capitalize()
    body_typos = set()
    for w in re.findall(r"\b[A-Z][a-z]{4,}\b", desc):
        lw = w.lower()
        if lw in known or lw in ENGLISH or lw.rstrip("s") in known:
            continue
        for k in known:
            if len(k) < 5:
                continue  # short genera (Thor, Canna) match too many English words
            if 0 < edit(lw, k) <= 2 and lw[:2] == k[:2]:
                body_typos.add(f"{w} -> {k.capitalize()}")
                break
    if body_typos:
        flags.append("BODY_TYPO")
    gfix = suggestion.lower() or genus
    match = next((p for p in products if p[2].lower().split()[:2] == [gfix, species]), None) or \
            next((p for p in products if p[2].lower().startswith(gfix + " " + species[:4]) and species), None)
    if not match:
        flags.append("NO_PRODUCT")
    elif match[2].lower().split()[0] != genus:
        flags.append("CATALOG_DIFF")
    if flags:
        rows.append({
            "slug": slug,
            "url": f"https://shoreaquatic.com/care-guides/{slug}",
            "common_name": common,
            "name_shown_on_page": " ".join(w.capitalize() for w in words),
            "catalog_product": match[0] if match else "",
            "catalog_scientific_name": match[2] if match else "",
            "suggested_genus": suggestion,
            "body_typos": "; ".join(sorted(body_typos)),
            "flags": " ".join(flags),
        })

with open(OUT, "w", newline="", encoding="utf-8-sig") as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0].keys()) if rows else ["slug"])
    w.writeheader(); w.writerows(rows)
from collections import Counter
print(f"{len(guides)} guides checked, {len(rows)} flagged -> {OUT}")
print(Counter(fl for r in rows for fl in r["flags"].split()))
