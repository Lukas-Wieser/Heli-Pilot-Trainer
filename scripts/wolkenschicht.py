"""Stratocumulus und Nimbostratus als volumetrische Wolkenschicht (Raymarching), Blick vom Boden.
Aufruf: python3 scripts/wolkenschicht.py stratocumulus|nimbostratus [ziel.jpg] [pixel]   (braucht numpy und Pillow)"""
import sys
from multiprocessing import Pool
import numpy as np
from PIL import Image

ART = sys.argv[1]
REGEN = ART == 'nimbostratus'
ZIEL = sys.argv[2] if len(sys.argv) > 2 else f'src/assets/wolken/{ART}.jpg'
N = int(sys.argv[3]) if len(sys.argv) > 3 else 1120
T = 96
TEX = np.random.default_rng(4).random((T, T, T), dtype=np.float32)
UNTEN, OBEN = (0.45, 1.15) if REGEN else (1.15, 1.75)  # sichtbarer Teil der Schicht in km
SONNE = np.array([0.35, 0.80, 0.49], np.float32)
SONNE /= np.linalg.norm(SONNE)


def noise(x, y, z):
    xi, yi, zi = (np.floor(v).astype(np.int32) for v in (x, y, z))
    fx, fy, fz = x - xi, y - yi, z - zi
    fx, fy, fz = (f * f * (3 - 2 * f) for f in (fx, fy, fz))
    xi, yi, zi = xi % T, yi % T, zi % T
    x1, y1, z1 = (xi + 1) % T, (yi + 1) % T, (zi + 1) % T
    m = lambda a, b, f: a + (b - a) * f
    a = m(m(TEX[xi, yi, zi], TEX[x1, yi, zi], fx), m(TEX[xi, y1, zi], TEX[x1, y1, zi], fx), fy)
    b = m(m(TEX[xi, yi, z1], TEX[x1, yi, z1], fx), m(TEX[xi, y1, z1], TEX[x1, y1, z1], fx), fy)
    return m(a, b, fz)


def fbm(x, y, z, okt):
    s = n = 0
    a = 1.0
    for o in range(okt):
        f = 2.07 ** o
        s = s + a * noise(x * f + 13.7 * o, y * f + 5.3 * o, z * f + 9.1 * o)
        n += a
        a *= 0.52
    return s / n


def dichte(x, y, z, okt=5):
    """Ballen und Walzen: Dicke der Schicht schwankt, Rand und Unterseite sind ausgefranst."""
    if REGEN:  # geschlossene Decke mit zerfetzter Unterseite und einzelnen Fetzen darunter
        unter = 0.80 + (fbm(x * 0.9, y * 0.4, z * 1.3, 3) - 0.5) * 0.42
        fetzen = (fbm(x * 1.5 + 7, y * 2.2, z * 2.1, okt) - 0.585) * 3.0 - np.abs(y - 0.62) * 2.2
        return np.clip(np.maximum((y - unter) * 1.6 + (fbm(x * 3, y * 3, z * 3, okt) - 0.5) * 0.5, fetzen) * 5, 0, 1)
    wx = x + 0.55 * (noise(x * 0.8, z * 0.8, z * 0 + 3.5) - 0.5)
    wz = z + 0.55 * (noise(x * 0.8, z * 0.8, z * 0 + 8.5) - 0.5)
    ballen = 0.62 * noise(wx * 1.3, wz * 2.1, x * 0 + 1.5) + 0.38 * noise(wx * 2.7, wz * 3.9, x * 0 + 6.5)
    dicke = np.clip((ballen - 0.335) * 1.25, -0.2, 0.36)
    mitte = UNTEN + 0.24
    h = np.where(y < mitte, (mitte - y) * 1.35, (y - mitte) * 0.85)
    v = dicke - h + (fbm(x * 3.4, y * 4.2, z * 3.4, okt) - 0.5) * 0.42
    return np.clip(v * 7, 0, 1)


def zeilen(ys):
    X, Y = np.meshgrid((np.arange(N) + 0.5) / N * 2 - 1, 1 - (ys + 0.5) / N * 2)
    neig, tan = np.radians(23), np.tan(np.radians(29))
    rd = np.stack([X * tan, np.sin(neig) + Y * tan * np.cos(neig), np.cos(neig) - Y * tan * np.sin(neig)], -1)
    rd = (rd / np.linalg.norm(rd, axis=-1, keepdims=True)).astype(np.float32)
    dy = np.maximum(rd[..., 1], 0.02)
    t0, t1 = UNTEN / dy - 0.05, OBEN / dy
    schritte = 64
    dt = (t1 - t0) / schritte
    jitter = np.random.default_rng(int(ys[0])).random(X.shape, dtype=np.float32)
    trans = np.ones(X.shape, np.float32)
    col = np.zeros(X.shape + (3,), np.float32)
    weg = np.zeros(X.shape, np.float32)
    sicht = rd[..., 1] > 0.03
    for i in range(schritte):
        aktiv = sicht & (trans > 0.02)
        if not aktiv.any():
            break
        t = (t0 + (i + jitter) * dt)[aktiv]
        r = rd[aktiv]
        x, y, z = r[:, 0] * t + 4.2, r[:, 1] * t, r[:, 2] * t + 2.0
        d = dichte(x, y, z)
        a = 1 - np.exp(-d * dt[aktiv] * 13)
        tau = 0
        for s, l in ((0.05, 0.08), (0.14, 0.12), (0.30, 0.20)):
            tau = tau + dichte(x + SONNE[0] * s, y + SONNE[1] * s, z + SONNE[2] * s, 3) * l
        # Mehrfachstreuung genähert: dünne Ränder hell, dicke Kerne von unten grau
        licht = 0.55 * np.exp(-tau * 13) + 0.36 * np.exp(-tau * 4.2) + 0.16 * np.exp(-tau * 1.2)
        c = np.array([0.33, 0.37, 0.43], np.float32) + np.array([1.0, 0.965, 0.90], np.float32) * licht[:, None] * 0.72
        if REGEN:  # sehr dicke Wolke: kaum Licht von oben, Fetzen am dunkelsten
            hell = 0.30 + 0.34 * np.clip((y - 0.45) / 0.6, 0, 1) + 0.30 * (fbm(x * 0.7, y * 0.5, z * 0.9, 3) - 0.5)
            c = np.array([0.90, 0.96, 1.02], np.float32) * 0.86 * hell[:, None]
        w = trans[aktiv] * a
        col[aktiv] += w[:, None] * c
        weg[aktiv] += w * t
        trans[aktiv] *= 1 - a
    deck = 1 - trans
    ent = np.where(deck > 0.01, weg / np.maximum(deck, 0.01), t0)
    el = np.clip(rd[..., 1] * 1.35, 0, 1)[..., None] ** 0.6
    himmel = np.array([0.74, 0.82, 0.88], np.float32) * (1 - el) + np.array([0.20, 0.40, 0.66], np.float32) * el
    bild = col + himmel * trans[..., None]
    dunst = (1 - np.exp(-np.maximum(ent - (1 if REGEN else 2), 0) / (5.5 if REGEN else 13)))[..., None]
    dunst = np.where(sicht[..., None], dunst, 1)
    return bild * (1 - dunst) + np.array([0.51, 0.55, 0.58] if REGEN else [0.71, 0.77, 0.82], np.float32) * dunst


def regen(img):
    """Fallstreifen des Dauerregens: breite, weiche Vorhänge mit feiner Struktur."""
    Y, X = np.mgrid[0:N, 0:N].astype(np.float32) / N
    s = X + (Y - 0.5) * 0.22
    breit = fbm(s * 5, Y * 0.5, X * 0 + 2.5, 3)
    fein = fbm(s * 55, Y * 1.3, X * 0 + 5.5, 3)
    zone = np.clip((Y - 0.44 - 0.16 * (breit - 0.5)) / 0.24, 0, 1)
    zone = zone * zone * (3 - 2 * zone)
    a = (zone * np.clip(0.30 + 1.9 * (breit - 0.42) + 0.55 * (fein - 0.5), 0, 0.85))[..., None]
    return img * (1 - a) + np.array([0.37, 0.41, 0.45], np.float32) * a


def land(img):
    Y, X = np.mgrid[0:N, 0:N].astype(np.float32) / N
    for basis, hub, farbe, dunst, o in ((0.905, 0.045, (0.36, 0.44, 0.50), 0.35, 1.5), (0.93, 0.04, (0.20, 0.29, 0.26), 0.12, 4.5),
                                        (0.965, 0.03, (0.13, 0.19, 0.11), 0.0, 7.5)):
        kamm = basis + (fbm(X * 5, X * 0 + o, X * 0 + 0.5, 6) - 0.5) * hub * 2
        a = np.clip((Y - kamm) * N, 0, 1)[..., None]
        c = np.array(farbe, np.float32) * (0.72 + 0.56 * fbm(X * 60, Y * 150, X * 0 + o, 4))[..., None]
        c = c * (1 - dunst) + np.array([0.66, 0.73, 0.78], np.float32) * dunst
        if REGEN:  # nasse, trübe Sicht
            trueb = min(0.92, dunst * 1.6 + 0.30)
            c = c * 0.75 * (1 - trueb) + np.array([0.42, 0.46, 0.49], np.float32) * trueb
        img = img * (1 - a) + c * a
    return img


if __name__ == '__main__':
    with Pool(4) as pool:
        img = np.concatenate(pool.map(zeilen, np.array_split(np.arange(N), 28)))
    if REGEN:
        img = regen(img)
    img = land(np.where(img > 0.75, 0.75 + 0.25 * np.tanh((img - 0.75) / 0.3), img))
    img = img + np.random.default_rng(1).normal(0, 0.008, (N, N, 1))
    Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8)).resize((560, 560), Image.LANCZOS).save(ZIEL, quality=86)
