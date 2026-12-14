#!/usr/bin/env python3
"""City building footprints → tools/data/<city>.json (for the opening film): Ankara and İzmir.

Source: Microsoft Global ML Building Footprints (ODbL 1.0),
https://github.com/microsoft/GlobalMLBuildingFootprints
The dataset index (dataset-links.csv) is read, the level-9 quadkeys that
cover the city's bounding box (19.2 × 11.9 km for both cities) are downloaded once into a cache outside the
repository, and every footprint whose centroid lies in the box is reduced to
its centroid and its area. Nothing raw is written into the repository: only
the derived grids below.

Output (tools/data/<city>.json), grids row-major, row 0 = south, col 0 = west:
  area   72×45 building footprint area per tile, in m² (integer)
  count  72×45 number of buildings per tile
  pts    140 buildings drawn uniformly at random (seeded), [u, v] in [0, 1]
         (u east, v north, relative to the box)
  zipf   settlement clusters (City Clustering Algorithm on centroids,
         raster 25 m, 8-connected): building area of the 400 largest, in m²
  crank  72×45 rank (1-based) of the largest cluster present in each tile, 0 = none or rank > 255
  box    box counting on the occupied 25 m cells: [[ε in m, N(ε)], …] for ε = 25 m … 3.2 km
  n      number of buildings in the box;  bbox, km, source, licence, date

Usage: python3 tools/fetch_city.py [--city ankara|izmir|all] [--cache DIR]
Re-runnable: downloads are cached; the output is deterministic.
"""
import argparse, csv, gzip, io, json, math, os, random, sys, urllib.request
from collections import deque

LINKS = "https://minedbuildings.z5.web.core.windows.net/global-buildings/dataset-links.csv"
CITIES = {   # name, lat0, lat1, lon0, lon1: boxes of the same size, aspect 1.6 like the tile field
    "ankara": ("Ankara", 39.866, 39.974, 32.742, 32.967),
    "izmir": ("İzmir", 38.380, 38.488, 27.030, 27.250),
}
NX, NY = 72, 45
NPTS = 140
CCA_CELL = 25.0          # m, raster of the clustering
ZIPF_TOP = 400
SEED = 1955

HERE = os.path.dirname(os.path.abspath(__file__))


def quadkey(lat, lon, z=9):
    n = 2 ** z
    x = int((lon + 180) / 360 * n)
    s = math.sin(math.radians(lat))
    y = int((0.5 - math.log((1 + s) / (1 - s)) / (4 * math.pi)) * n)
    q = ""
    for i in range(z, 0, -1):
        m = 1 << (i - 1)
        q += str((1 if x & m else 0) + (2 if y & m else 0))
    return q


def fetch(url, dest):
    if os.path.exists(dest) and os.path.getsize(dest) > 0:
        return dest
    tmp = dest + ".part"
    for attempt in range(4):
        try:
            with urllib.request.urlopen(url, timeout=120) as r, open(tmp, "wb") as f:
                while True:
                    b = r.read(1 << 20)
                    if not b:
                        break
                    f.write(b)
            os.replace(tmp, dest)
            return dest
        except Exception as e:  # network hiccup: retry with backoff
            print(f"  retry {attempt + 1}: {e}", file=sys.stderr)
            import time
            time.sleep(2 ** attempt)
    raise SystemExit(f"could not download {url}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--city", default="all", choices=["all"] + list(CITIES))
    ap.add_argument("--cache", default=os.path.join(os.path.expanduser("~"), ".cache", "genesis-city"))
    a = ap.parse_args()
    os.makedirs(a.cache, exist_ok=True)
    for key in (CITIES if a.city == "all" else [a.city]):
        build(key, a.cache)


def build(key, cache):
    NAME, LAT0, LAT1, LON0, LON1 = CITIES[key]
    OUT = os.path.join(HERE, "data", f"{key}.json")

    want = sorted({quadkey(la, lo) for la in (LAT0, LAT1) for lo in (LON0, LON1)})
    links = fetch(LINKS, os.path.join(cache, "dataset-links.csv"))
    print(f"{NAME}: quadkeys {want}", file=sys.stderr)
    urls = {}
    with open(links, newline="") as f:
        for row in csv.DictReader(f):
            if row["Location"] == "Turkey" and row["QuadKey"] in want:
                urls[row["QuadKey"]] = row["Url"]
    missing = [q for q in want if q not in urls]
    if missing:
        raise SystemExit(f"quadkeys not in the index: {missing}")

    # local equirectangular metres about the box centre (error < 0.1 % over 20 km)
    latc = (LAT0 + LAT1) / 2
    mx = 111320.0 * math.cos(math.radians(latc))
    my = 110574.0
    W, H = (LON1 - LON0) * mx, (LAT1 - LAT0) * my

    area = [0.0] * (NX * NY)
    count = [0] * (NX * NY)
    blds = []  # (x m, y m, area m²)
    for q in want:
        path = fetch(urls[q], os.path.join(cache, f"turkey-{q}.gz"))
        print(f"reading {q} …", file=sys.stderr)
        with gzip.open(path, "rt") as f:
            for line in f:
                line = line.strip()
                if not line:
                    continue
                g = json.loads(line)["geometry"]
                ring = g["coordinates"][0] if g["type"] == "Polygon" else g["coordinates"][0][0]
                # shoelace area and centroid in local metres
                A = cx = cy = 0.0
                for (x0, y0), (x1, y1) in zip(ring, ring[1:]):
                    X0, Y0, X1, Y1 = (x0 - LON0) * mx, (y0 - LAT0) * my, (x1 - LON0) * mx, (y1 - LAT0) * my
                    c = X0 * Y1 - X1 * Y0
                    A += c; cx += (X0 + X1) * c; cy += (Y0 + Y1) * c
                if abs(A) < 1e-9:
                    continue
                cx /= 3 * A; cy /= 3 * A; A = abs(A) / 2
                if not (0 <= cx < W and 0 <= cy < H):
                    continue
                i, j = int(cx / W * NX), int(cy / H * NY)
                area[j * NX + i] += A
                count[j * NX + i] += 1
                blds.append((cx, cy, A))
    n = len(blds)
    print(f"{n} buildings in the box", file=sys.stderr)

    rnd = random.Random(SEED)
    pts = [[round(x / W, 4), round(y / H, 4)] for x, y, _ in rnd.sample(blds, NPTS)]

    # City Clustering Algorithm: occupied 25 m cells, 8-connected components
    RX, RY = int(math.ceil(W / CCA_CELL)), int(math.ceil(H / CCA_CELL))
    cell_area = {}
    for x, y, A in blds:
        k = int(y / CCA_CELL) * RX + int(x / CCA_CELL)
        cell_area[k] = cell_area.get(k, 0.0) + A
    label = {}
    clusters = []  # area per cluster
    for k0 in cell_area:
        if k0 in label:
            continue
        cid = len(clusters); label[k0] = cid; tot = 0.0
        dq = deque([k0])
        while dq:
            k = dq.popleft(); tot += cell_area[k]
            cy_, cx_ = divmod(k, RX)
            for dy in (-1, 0, 1):
                for dx in (-1, 0, 1):
                    xx, yy = cx_ + dx, cy_ + dy
                    if 0 <= xx < RX and 0 <= yy < RY:
                        kk = yy * RX + xx
                        if kk in cell_area and kk not in label:
                            label[kk] = cid; dq.append(kk)
        clusters.append(tot)
    order = sorted(range(len(clusters)), key=lambda c: -clusters[c])
    rank = {c: r + 1 for r, c in enumerate(order)}
    # the largest (best ranked) cluster present in each tile
    crank = [0] * (NX * NY)
    for k, cid in label.items():
        cy_, cx_ = divmod(k, RX)
        i = min(NX - 1, int((cx_ + .5) * CCA_CELL / W * NX)); j = min(NY - 1, int((cy_ + .5) * CCA_CELL / H * NY))
        r = rank[cid]
        if r <= 255 and (crank[j * NX + i] == 0 or r < crank[j * NX + i]):
            crank[j * NX + i] = r
    zipf = [round(clusters[c]) for c in order[:ZIPF_TOP]]

    # box counting on the occupied 25 m cells: boxes of 1, 2, 4 … 128 cells
    box = []
    for k in range(8):
        s = 1 << k
        box.append([CCA_CELL * s, len({(kk % RX) // s + ((kk // RX) // s) * 100000 for kk in cell_area})])
    print(f"{len(clusters)} clusters · largest {zipf[:5]} · box {box}", file=sys.stderr)

    out = {
        "name": NAME,
        "source": "Microsoft Global ML Building Footprints",
        "licence": "ODbL 1.0",
        "url": "https://github.com/microsoft/GlobalMLBuildingFootprints",
        "release": os.path.basename(os.path.dirname(os.path.dirname(os.path.dirname(urls[want[0]])))),
        "quadkeys": want,
        "bbox": [LAT0, LON0, LAT1, LON1],
        "km": [round(W / 1000, 3), round(H / 1000, 3)],
        "nx": NX, "ny": NY, "n": n,
        "cca_m": CCA_CELL, "clusters": len(clusters),
        "area": [round(v) for v in area],
        "count": count,
        "pts": pts,
        "zipf": zipf,
        "crank": crank,
        "box": box,
    }
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w") as f:
        json.dump(out, f, separators=(",", ":"))
        f.write("\n")
    print(f"wrote {os.path.relpath(OUT)} ({os.path.getsize(OUT)} bytes)", file=sys.stderr)


if __name__ == "__main__":
    main()
