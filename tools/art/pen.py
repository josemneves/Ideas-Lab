"""A small brush for drawing tile paintings: wobbly strokes, washes, hatching.

Everything is black ink on white paper. draw.py turns the ink into
transparency, so the site can tint each drawing with any colour.
"""
import math, random

W, K = '#fff', '#000'


class Pen:
    def __init__(self, w=800, h=600, seed=1):
        self.w, self.h, self.out, self.r = w, h, [], random.Random(seed)

    # ---- geometry
    def ell(self, cx, cy, rx, ry=None, a0=0, a1=360, n=None):
        ry = rx if ry is None else ry
        n = n or max(10, int(abs(a1 - a0) / 360 * (rx + ry) / 2.2))
        return [(cx + rx * math.cos(math.radians(a0 + (a1 - a0) * i / n)),
                 cy + ry * math.sin(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]

    def bez(self, *p, n=24):
        o = []
        for i in range(n + 1):
            t, q = i / n, list(p)
            while len(q) > 1:
                q = [(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t) for a, b in zip(q, q[1:])]
            o.append(q[0])
        return o

    def box(self, x, y, w, h):
        return [(x, y), (x + w, y), (x + w, y + h), (x, y + h)]

    def _even(self, pts, step=9):
        o = [pts[0]]
        for a, b in zip(pts, pts[1:]):
            n = max(1, int(math.dist(a, b) / step))
            o += [(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n) for i in range(1, n + 1)]
        return o

    def _shape(self, pts, fill, op=1):
        self.out.append('<path d="M%sZ" fill="%s"%s/>' % (
            'L'.join('%.1f %.1f' % p for p in pts), fill, '' if op == 1 else ' fill-opacity="%.2f"' % op))

    # ---- marks
    def line(self, pts, w=3, c=K, wob=1.0, op=1, taper=False):
        p = self._even(pts)
        if len(p) < 2:
            return
        r, L, R = self.r, [], []
        f1, f2, f3 = r.uniform(.12, .3), r.uniform(.3, .6), r.uniform(0, 6)
        for i, (x, y) in enumerate(p):
            a, b = p[max(0, i - 1)], p[min(len(p) - 1, i + 1)]
            d = math.hypot(b[0] - a[0], b[1] - a[1]) or 1
            nx, ny = -(b[1] - a[1]) / d, (b[0] - a[0]) / d
            o = wob * (math.sin(i * f1 + f3) * .8 + r.uniform(-.35, .35))
            t = w / 2 * (1 + .22 * math.sin(i * f2 + f3) + r.uniform(-.12, .12))
            if taper:
                t *= max(.15, math.sin(math.pi * (i + .5) / len(p)) ** .6)
            L.append((x + nx * (o + t), y + ny * (o + t)))
            R.append((x + nx * (o - t), y + ny * (o - t)))
        self._shape(L + R[::-1], c, op)

    def hatch(self, pts, ang=45, gap=8, w=1.6, c=K, op=.8):
        t = math.radians(ang)
        ca, sa = math.cos(t), math.sin(t)
        q = [(x * ca + y * sa, -x * sa + y * ca) for x, y in pts]
        lo, hi = min(p[1] for p in q), max(p[1] for p in q)
        y = lo + gap * .6
        while y < hi:
            xs = sorted(a[0] + (y - a[1]) / (b[1] - a[1]) * (b[0] - a[0])
                        for a, b in zip(q, q[1:] + q[:1]) if (a[1] > y) != (b[1] > y))
            for a, b in zip(xs[::2], xs[1::2]):
                a += self.r.uniform(0, 3); b -= self.r.uniform(0, 5)
                if b - a > 3:
                    self.line([(a * ca - y * sa, a * sa + y * ca), (b * ca - y * sa, b * sa + y * ca)], w, c, .5, op, True)
            y += gap * self.r.uniform(.85, 1.15)

    def poly(self, pts, wash=0, w=3, hatch=None, c=K, bg=W):
        """Opaque shape: paper, then a wash of ink (0 to 1), hatching, outline."""
        if bg:
            self._shape(pts, bg)
        if wash:
            self._shape(pts, c, wash)
        if hatch:
            self.hatch(pts, *hatch)
        if w:
            self.line(list(pts) + [pts[0]], w, c)

    # ---- things several drawings share
    def sky(self, a=.10):
        for i in range(9):
            y = 40 + i * 34 + self.r.uniform(-8, 8)
            x = self.r.uniform(30, 330)
            self.line([(x, y), (x + self.r.uniform(160, 420), y + self.r.uniform(-4, 4))], self.r.uniform(5, 13), op=a, taper=True)

    def sun(self, x, y, r):
        self.poly(self.ell(x, y, r), .22, 3)
        for i in range(16):
            t = i * math.pi / 8
            a, b = r + 8, r + (26 if i % 2 else 17)
            self.line([(x + a * math.cos(t), y + a * math.sin(t)), (x + b * math.cos(t), y + b * math.sin(t))], 2.6)

    def cloud(self, x, y, s=1):
        p = []
        for cx, cy, r, a, b in ((-46, 0, 20, 90, 280), (-14, -16, 27, 190, 330), (26, -8, 22, 220, 370), (50, 4, 15, 260, 450)):
            p += self.ell(x + cx * s, y + cy * s, r * s, None, a, b)
        self.poly(p, .06, 2.6)

    def gull(self, x, y, s=1, c=K, w=3):
        self.line(self.bez((x - 22 * s, y - 4 * s), (x - 12 * s, y - 15 * s), (x, y)), w * s, c, .3)
        self.line(self.bez((x, y), (x + 12 * s, y - 15 * s), (x + 22 * s, y - 4 * s)), w * s, c, .3)

    def water(self, y0, y1, x0=0, x1=800, wash=.16):
        self._shape(self.box(x0, y0, x1 - x0, y1 - y0), W)
        self._shape(self.box(x0, y0, x1 - x0, y1 - y0), K, wash)
        y = y0 + 12
        while y < y1 - 4:
            x = x0 + self.r.uniform(-30, 40)
            while x < x1:
                L = self.r.uniform(40, 120)
                self.line([(min(x1, max(x0, x + L * i / 12)), y + 3 * math.sin(i * 1.05)) for i in range(13)], 2.6, op=.75, taper=True)
                x += L + self.r.uniform(15, 70)
            y += self.r.uniform(15, 21)

    def windows(self, x, y, w, h, nx, ny, ww=.5, wh=.6, wash=.75, arch=False):
        cw, ch = w / nx, h / ny
        for i in range(nx):
            for j in range(ny):
                a, b = x + cw * (i + .5 - ww / 2), y + ch * (j + .5 - wh / 2)
                p = self.box(a, b, cw * ww, ch * wh)
                if arch:
                    rr = cw * ww / 2
                    p = self.ell(a + rr, b + rr, rr, None, 180, 360, 8) + [(a + 2 * rr, b + ch * wh), (a, b + ch * wh)]
                self.poly(p, wash, 1.8)

    def tree(self, x, y, s=1):
        self.poly([(x - 4 * s, y), (x + 4 * s, y), (x + 3 * s, y - 40 * s), (x - 3 * s, y - 40 * s)], .8, 1.5)
        pts = [(x + (30 + 4 * math.sin(i * 2.1)) * s * math.cos(i * .314), y - 62 * s + (30 + 4 * math.cos(i * 1.7)) * s * math.sin(i * .314)) for i in range(20)]
        self.poly(pts, .28, 2.4, (50, 7, 1.8))

    def frame(self):
        """Tile-panel border."""
        w, h, m = self.w, self.h, 26
        for a in (self.box(0, 0, w, m), self.box(0, h - m, w, m), self.box(0, 0, m, h), self.box(w - m, 0, m, h)):
            self._shape(a, W); self._shape(a, K, .85)
        n = int(w / 40)
        for i in range(n):
            for y in (m / 2, h - m / 2):
                x = (i + .5) * w / n
                self._shape([(x - 9, y), (x, y - 6), (x + 9, y), (x, y + 6)], W)
        n = int(h / 40)
        for i in range(n):
            for x in (m / 2, w - m / 2):
                y = (i + .5) * h / n
                self._shape([(x - 6, y), (x, y - 9), (x + 6, y), (x, y + 9)], W)
        self.line(self.box(m + 7, m + 7, w - 2 * m - 14, h - 2 * m - 14) + [(m + 7, m + 7)], 2.4)

    def svg(self):
        return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d"><rect width="100%%" height="100%%" fill="#fff"/>%s</svg>' % (
            self.w, self.h, self.w, self.h, ''.join(self.out))
