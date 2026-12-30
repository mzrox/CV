#!/usr/bin/env python3
"""Preview illustrations for projects without a screenshot: shapes only (no text), one palette, 1200×750.
python3 previews.py <out_dir>"""
import math, os, random, sys

W, H = 1200, 750
BG, PANEL, PANEL2, LINE = "#0d0d11", "#15151b", "#1c1c24", "rgba(255,255,255,0.07)"
INK, INK2, INK3 = "rgba(243,243,244,0.92)", "rgba(243,243,244,0.45)", "rgba(243,243,244,0.18)"
ACC, ACC2, GOLD, OK = "#ff5b3a", "#ff8a5c", "#f2c14e", "#3ecf8e"


class S:
    def __init__(self, seed):
        self.r = random.Random(seed)
        self.p = []

    def add(self, s):
        self.p.append(s)

    def rect(self, x, y, w, h, r=10, fill=PANEL, stroke=None, op=1, extra=""):
        st = f' stroke="{stroke}"' if stroke else ""
        self.add(f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{r}" fill="{fill}"{st} opacity="{op}" {extra}/>')

    def circ(self, x, y, r, fill=ACC, op=1, stroke=None, sw=2):
        st = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ""
        self.add(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{fill}" opacity="{op}"{st}/>')

    def line(self, x1, y1, x2, y2, c=INK3, w=2, dash=""):
        d = f' stroke-dasharray="{dash}"' if dash else ""
        self.add(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{c}" stroke-width="{w}" stroke-linecap="round"{d}/>')

    def path(self, d, c=ACC, w=3, fill="none", op=1):
        self.add(f'<path d="{d}" stroke="{c}" stroke-width="{w}" fill="{fill}" stroke-linecap="round" stroke-linejoin="round" opacity="{op}"/>')

    def text_lines(self, x, y, w, n, gap=22, h=9, first=None, c=INK3):
        for i in range(n):
            lw = w * (self.r.uniform(0.55, 1.0) if i < n - 1 else self.r.uniform(0.3, 0.6))
            self.rect(x, y + i * gap, lw, h, h / 2, first if (i == 0 and first) else c)

    def window(self, x, y, w, h, title=True):
        self.rect(x, y, w, h, 18, PANEL, LINE)
        if title:
            for i in range(3):
                self.circ(x + 24 + i * 18, y + 22, 5, INK3)
            self.line(x, y + 44, x + w, y + 44, LINE, 1)
        return y + (44 if title else 0)

    def svg(self):
        defs = (f'<defs><radialGradient id="g" cx="0.85" cy="0.1" r="0.8"><stop offset="0" stop-color="{ACC}" stop-opacity="0.20"/>'
                f'<stop offset="1" stop-color="{ACC}" stop-opacity="0"/></radialGradient>'
                f'<pattern id="d" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.3" fill="rgba(255,255,255,0.05)"/></pattern>'
                f'<linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{ACC2}"/><stop offset="1" stop-color="{ACC}" stop-opacity="0.5"/></linearGradient>'
                f'<linearGradient id="af" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{ACC}" stop-opacity="0.35"/><stop offset="1" stop-color="{ACC}" stop-opacity="0"/></linearGradient></defs>')
        return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">{defs}'
                f'<rect width="{W}" height="{H}" fill="{BG}"/><rect width="{W}" height="{H}" fill="url(#d)"/>'
                f'<rect width="{W}" height="{H}" fill="url(#g)"/>' + "".join(self.p) + "</svg>")


# ── scene builders ───────────────────────────────────────────────────────────
def bubble(s, x, y, w, h, mine):
    s.rect(x, y, w, h, 20, ACC if mine else PANEL2, op=0.95 if mine else 1)
    s.text_lines(x + 22, y + 22, w - 60, max(1, int((h - 30) // 24)), 22, 8, c=("rgba(255,255,255,0.75)" if mine else INK3))


def chat(s, channels=True, sheet=False):
    top = s.window(180, 70, 840, 610)
    y = top + 34
    for i in range(5):
        mine = i % 2 == 1
        w = s.r.choice([300, 360, 420])
        h = s.r.choice([60, 84, 108])
        bubble(s, (1020 - 40 - w) if mine else 220, y, w, h, mine)
        y += h + 22
    s.rect(220, 600, 640, 50, 25, PANEL2)
    s.circ(905, 625, 25, ACC)
    s.path("M895 625 L915 625 M907 617 L915 625 L907 633", "#fff", 3)
    if channels:
        cols = ["#25d366", "#e1306c", "#1877f2", "#5865f2", ACC]
        for i, c in enumerate(cols):
            s.circ(110, 170 + i * 92, 30, c, 0.9)
            s.line(140, 170 + i * 92, 180, 170 + i * 92, INK3, 2, "4 6")
    if sheet:
        s.rect(1040, 210, 120, 300, 14, PANEL, LINE)
        for i in range(7):
            s.rect(1056, 232 + i * 38, 88, 22, 6, OK if i % 3 == 0 else PANEL2, op=0.8 if i % 3 == 0 else 1)


def wave(s, x, y, w, h, n=48, op=1):
    bw = w / n * 0.62
    for i in range(n):
        env = math.sin(math.pi * (i + 0.5) / n) ** 1.2
        bh = max(8, env * s.r.uniform(0.25, 1.0) * h)
        s.rect(x + i * w / n, y + (h - bh) / 2, bw, bh, bw / 2, "url(#a)", op=op)


def voice(s):
    s.circ(600, 330, 170, ACC, 0.06)
    s.circ(600, 330, 120, ACC, 0.10)
    wave(s, 250, 230, 700, 200)
    for i, (lab, x) in enumerate([("stt", 300), ("llm", 600), ("tts", 900)]):
        s.rect(x - 90, 520, 180, 70, 18, PANEL, LINE)
        s.circ(x - 55, 555, 10, [OK, ACC, GOLD][i])
        s.rect(x - 32, 548, 90, 14, 7, INK3)
        if i < 2:
            s.path(f"M{x + 95} 555 L{x + 205} 555", INK2, 2)
    s.rect(470, 640, 260, 40, 20, PANEL2)
    s.rect(500, 655, 140, 10, 5, OK, op=0.8)


def calls(s):
    top = s.window(90, 70, 1020, 610)
    s.rect(90, top, 220, 610 - 44, 0, PANEL2)
    for i in range(7):
        s.rect(116, top + 30 + i * 52, 160, 14, 7, ACC if i == 1 else INK3, op=0.9 if i == 1 else 1)
    for i in range(3):
        s.rect(340 + i * 250, top + 30, 230, 110, 16, PANEL2)
        s.rect(362 + i * 250, top + 56, 90, 12, 6, INK3)
        s.rect(362 + i * 250, top + 86, 140, 26, 8, [ACC, OK, GOLD][i], op=0.85)
    for i in range(5):
        y = top + 170 + i * 74
        s.rect(340, y, 730, 60, 14, PANEL2)
        s.circ(372, y + 30, 14, [OK, ACC][i % 2], 0.85)
        s.rect(400, y + 24, 160, 12, 6, INK3)
        wave(s, 640, y + 12, 300, 36, 40, 0.8)
        s.rect(980, y + 22, 64, 16, 8, INK3)


def seo(s):
    top = s.window(70, 60, 1060, 630)
    xs = [130, 330, 530, 730, 930]
    for i, x in enumerate(xs):
        s.rect(x, top + 40, 140, 64, 16, PANEL2, LINE)
        s.circ(x + 28, top + 72, 9, ACC if i == 2 else INK3)
        s.rect(x + 46, top + 66, 70, 12, 6, INK3)
        if i < 4:
            s.path(f"M{x + 145} {top + 72} C{x + 170} {top + 72} {x + 165} {top + 72} {x + 195} {top + 72}", INK2, 2)
    s.rect(110, top + 150, 560, 400, 18, PANEL2)
    pts = [(140 + i * 50, top + 480 - s.r.uniform(40, 300) * (0.4 + i / 14)) for i in range(11)]
    s.path("M" + " L".join(f"{x:.0f} {y:.0f}" for x, y in pts) + f" L{pts[-1][0]} {top + 520} L140 {top + 520} Z", "none", 0, "url(#af)")
    s.path("M" + " L".join(f"{x:.0f} {y:.0f}" for x, y in pts), ACC, 4)
    s.rect(700, top + 150, 390, 400, 18, PANEL2)
    for i in range(6):
        y = top + 180 + i * 60
        s.rect(724, y, 22, 22, 6, OK if i < 3 else PANEL, LINE)
        s.rect(760, y + 5, 200, 12, 6, INK3)
        s.rect(990, y, 74, 22, 11, ACC if i == 3 else PANEL, op=0.85)


def pages(s):
    for k in range(3):
        x, y = 210 + k * 70, 90 + k * 40
        s.rect(x, y, 520, 560, 18, PANEL if k < 2 else PANEL2, LINE)
        if k == 2:
            s.rect(x + 40, y + 50, 300, 24, 12, INK)
            s.text_lines(x + 40, y + 110, 440, 5, 26, 10)
            s.rect(x + 40, y + 270, 440, 130, 14, ACC, op=0.18)
            s.text_lines(x + 40, y + 430, 440, 4, 26, 10)
    for i in range(6):
        s.circ(930 + (i % 2) * 90, 180 + (i // 2) * 120, 34, PANEL2)
        s.circ(930 + (i % 2) * 90, 180 + (i // 2) * 120, 12, ACC if i in (1, 4) else INK3)
    s.path("M870 560 Q960 470 1050 560", ACC, 3)


def site(s, steps=True):
    top = s.window(300, 60, 820, 620)
    s.rect(300, top, 820, 260, 0, "url(#af)")
    s.rect(350, top + 70, 380, 34, 17, INK)
    s.rect(350, top + 124, 300, 14, 7, INK2)
    s.rect(350, top + 166, 150, 44, 22, ACC)
    s.rect(780, top + 40, 290, 190, 18, PANEL2)
    for i in range(3):
        s.rect(350 + i * 250, top + 300, 220, 220, 16, PANEL2)
        s.rect(370 + i * 250, top + 320, 180, 100, 10, INK3, op=0.6)
        s.text_lines(370 + i * 250, top + 440, 170, 3, 22, 8)
    if steps:
        for i in range(4):
            y = 140 + i * 130
            s.circ(150, y, 32, ACC if i == 3 else PANEL2, 1, LINE)
            s.path(f"M138 {y} L148 {y + 10} L164 {y - 10}", "#fff" if i == 3 else INK2, 3)
            if i < 3:
                s.line(150, y + 36, 150, y + 94, INK3, 2, "4 6")


def social(s):
    cols = ["#000000", "#e1306c", "#1877f2", "#ff0000"]
    for i, c in enumerate(cols):
        x, y = 120, 110 + i * 140
        s.rect(x, y, 300, 100, 20, PANEL, LINE)
        s.circ(x + 46, y + 50, 26, c if c != "#000000" else "#25f4ee", 0.9)
        s.text_lines(x + 88, y + 34, 180, 2, 24, 9)
        s.path(f"M{x + 310} {y + 50} C520 {y + 50} 520 375 600 375", INK3, 2)
    s.rect(600, 300, 150, 150, 30, PANEL2, LINE)
    s.circ(675, 375, 34, ACC)
    s.path("M660 375 L672 387 L692 362", "#fff", 4)
    for i in range(3):
        y = 160 + i * 160
        s.path(f"M760 375 C820 375 820 {y + 50} 880 {y + 50}", INK3, 2)
        bubble(s, 880, y, 220, 100, True)


def coach(s):
    s.circ(330, 330, 150, PANEL2, 1, LINE)
    s.circ(330, 285, 52, ACC, 0.85)
    s.path("M245 410 Q330 330 415 410", ACC, 18, op=0.85)
    for i in range(4):
        y = 120 + i * 130
        mine = i % 2 == 0
        bubble(s, 560 if not mine else 640, y, 460 if not mine else 380, 96, mine)


def blocks(s):
    top = s.window(330, 60, 790, 630)
    for i in range(4):
        y = top + 30 + i * 140
        s.rect(370, y, 710, 120, 16, PANEL2, ACC if i == 2 else LINE)
        s.rect(390, y + 46, 10, 28, 3, INK3)
        s.rect(420, y + 30, 260, 18, 9, INK2)
        s.text_lines(420, y + 66, 380, 2, 22, 8)
        s.rect(900, y + 24, 150, 72, 12, INK3, op=0.5)
    s.rect(80, 170, 200, 400, 22, PANEL, LINE)
    for i in range(5):
        s.rect(104, 200 + i * 70, 152, 50, 12, PANEL2)
        s.circ(128, 225 + i * 70, 8, ACC if i == 1 else INK3)
    s.path("M280 300 C310 300 320 400 360 400", ACC, 3)
    s.circ(360, 400, 7, ACC)


def terminal(s, accent_rows=(1, 4)):
    top = s.window(150, 70, 900, 610)
    y = top + 40
    for i in range(12):
        s.rect(190, y, 16, 12, 3, ACC if i in accent_rows else INK3)
        s.rect(222, y, s.r.uniform(200, 640), 12, 6, INK2 if i in accent_rows else INK3)
        y += 40
    s.rect(190, y, 16, 22, 3, ACC)


def agent_sql(s):
    chat(s, channels=False)
    s.rect(1030, 160, 130, 420, 18, PANEL, LINE)
    for i in range(3):
        s.add(f'<ellipse cx="1095" cy="{220 + i * 110}" rx="40" ry="14" fill="none" stroke="{ACC if i == 1 else INK2}" stroke-width="3"/>')
        s.line(1055, 220 + i * 110, 1055, 270 + i * 110, INK2, 3)
        s.line(1135, 220 + i * 110, 1135, 270 + i * 110, INK2, 3)
        s.add(f'<path d="M1055 {270 + i * 110} A40 14 0 0 0 1135 {270 + i * 110}" fill="none" stroke="{INK2}" stroke-width="3"/>')


def chart(s):
    top = s.window(120, 70, 960, 610)
    s.rect(160, top + 40, 560, 470, 18, PANEL2)
    for i in range(9):
        h = s.r.uniform(80, 380)
        s.rect(200 + i * 56, top + 470 - h, 34, h, 8, "url(#a)" if i in (3, 6) else INK3)
    for i in range(3):
        s.rect(750, top + 40 + i * 160, 290, 140, 18, PANEL2)
        s.circ(800, top + 110 + i * 160, 30, [ACC, OK, GOLD][i], 0.85)
        s.rect(850, top + 90 + i * 160, 150, 14, 7, INK2)
        s.rect(850, top + 118 + i * 160, 100, 12, 6, INK3)


def email(s):
    s.rect(130, 180, 400, 280, 24, PANEL, LINE)
    s.path("M130 200 L330 350 L530 200", ACC, 5)
    top = s.window(600, 80, 500, 590)
    for i in range(8):
        y = top + 30 + i * 62
        s.circ(640, y + 20, 14, PANEL2, 1, LINE)
        s.rect(670, y + 14, 220, 12, 6, INK3)
        s.rect(1000, y + 8, 70, 24, 12, OK if s.r.random() > 0.35 else PANEL2, op=0.8)


def mobile(s):
    for k, x in enumerate((380, 640)):
        s.rect(x, 70, 260, 560, 40, PANEL, LINE)
        s.rect(x + 95, 88, 70, 12, 6, PANEL2)
        for i in range(4):
            w = s.r.uniform(60, 200)
            s.rect(x + 26, 150 + i * 90, 208, 64, 14, PANEL2)
            s.rect(x + 26, 150 + i * 90, w, 64, 14, ACC if i == (0 if k == 0 else 2) else INK3, op=0.55)
        s.rect(x + 26, 540, 208, 52, 26, ACC)


def table(s):
    top = s.window(90, 70, 1020, 610)
    for i in range(4):
        s.rect(130 + i * 240, top + 30, 220, 96, 16, PANEL2)
        s.rect(150 + i * 240, top + 54, 90, 12, 6, INK3)
        s.rect(150 + i * 240, top + 80, 130, 22, 8, [ACC, OK, GOLD, INK2][i], op=0.8)
    for i in range(7):
        y = top + 160 + i * 56
        s.rect(130, y, 940, 44, 10, PANEL2 if i % 2 else PANEL)
        for j, w in enumerate((200, 120, 120, 160)):
            s.rect(150 + j * 230, y + 16, w * s.r.uniform(0.5, 1), 12, 6, INK3)
        s.circ(1040, y + 22, 7, [OK, GOLD, ACC][i % 3])


def report(s):
    s.rect(330, 50, 540, 650, 16, "#f4f4f5")
    s.rect(380, 100, 260, 26, 13, "#18181b")
    s.rect(380, 146, 180, 12, 6, "#a1a1aa")
    for i in range(6):
        h = s.r.uniform(40, 180)
        s.rect(390 + i * 70, 400 - h, 44, h, 6, ACC if i == 4 else "#d4d4d8")
    s.circ(740, 300, 80, "#e4e4e7")
    s.path("M740 220 A80 80 0 0 1 818 318 L740 300 Z", "none", 0, ACC)
    for i in range(6):
        s.rect(380, 450 + i * 36, 440 * s.r.uniform(0.5, 1), 12, 6, "#d4d4d8")


def convert(s):
    for k, x in enumerate((140, 740)):
        s.rect(x, 170, 320, 410, 22, PANEL, LINE)
        for i in range(6):
            s.rect(x + 30, 210 + i * 58, 260, 38, 10, PANEL2)
            s.rect(x + 46, 223 + i * 58, 150 * s.r.uniform(0.5, 1), 12, 6, OK if (k and i % 2) else INK3)
    s.circ(600, 375, 70, ACC, 0.9)
    s.path("M565 360 L635 360 M615 340 L635 360 L615 380 M635 395 L565 395 M585 375 L565 395 L585 415", "#fff", 5)


def org(s):
    s.rect(520, 90, 160, 80, 18, ACC, op=0.9)
    for i in range(3):
        x = 220 + i * 300
        s.path(f"M600 170 L600 210 L{x + 80} 210 L{x + 80} 250", INK2, 2)
        s.rect(x, 250, 160, 70, 16, PANEL2, LINE)
        for j in range(2):
            xx = x - 40 + j * 140
            s.path(f"M{x + 80} 320 L{x + 80} 360 L{xx + 60} 360 L{xx + 60} 400", INK3, 2)
            s.rect(xx, 400, 120, 60, 14, PANEL, LINE)
            s.circ(xx + 30, 430, 12, INK3)
    s.rect(220, 540, 760, 120, 20, PANEL, LINE)
    for i in range(7):
        s.rect(250 + i * 104, 570, 84, 60, 10, OK if i in (1, 2, 4) else PANEL2, op=0.7 if i in (1, 2, 4) else 1)


def attribution(s):
    srcs = [("#4285f4", 150), ("#1877f2", 260), (ACC, 370), ("#10a37f", 480), ("#25d366", 590)]
    for c, y in srcs:
        s.circ(170, y, 28, c, 0.9)
        s.path(f"M200 {y} C420 {y} 420 375 600 375", INK3, 2)
    s.rect(600, 300, 160, 150, 28, PANEL2, LINE)
    s.circ(680, 375, 30, ACC)
    top = s.window(820, 160, 300, 430)
    for i in range(6):
        s.rect(850, top + 26 + i * 58, 240, 40, 10, PANEL2)
        s.rect(866, top + 40 + i * 58, 120, 12, 6, INK3)


def radar(s):
    for r in (280, 210, 140, 70):
        s.circ(600, 375, r, "none", 1, "rgba(255,91,58,0.25)", 2)
    s.line(600, 95, 600, 655, "rgba(255,91,58,0.15)", 2)
    s.line(320, 375, 880, 375, "rgba(255,91,58,0.15)", 2)
    s.path("M600 375 L795 175 A280 280 0 0 1 880 375 Z", "none", 0, "url(#af)")
    for _ in range(9):
        a, d = s.r.uniform(0, 6.28), s.r.uniform(60, 270)
        s.circ(600 + d * math.cos(a), 375 + d * math.sin(a), s.r.choice([6, 8, 10]), s.r.choice([ACC, INK2, GOLD]))
    s.rect(940, 180, 200, 390, 20, PANEL, LINE)
    for i in range(6):
        s.rect(964, 206 + i * 60, 152, 36, 10, PANEL2)


def schema(s):
    s.path("M380 140 Q330 140 330 200 L330 320 Q330 375 290 375 Q330 375 330 430 L330 550 Q330 610 380 610", ACC, 8)
    s.path("M820 140 Q870 140 870 200 L870 320 Q870 375 910 375 Q870 375 870 430 L870 550 Q870 610 820 610", ACC, 8)
    for i in range(8):
        y = 180 + i * 54
        s.rect(410, y, 120, 14, 7, ACC2 if i % 3 == 0 else INK2)
        s.rect(550, y, 220 * s.r.uniform(0.5, 1), 14, 7, INK3)


def store(s, n=6):
    top = s.window(120, 60, 960, 630)
    for i in range(n):
        x, y = 160 + (i % 3) * 300, top + 30 + (i // 3) * 280
        s.rect(x, y, 270, 250, 16, PANEL2)
        s.rect(x + 20, y + 20, 230, 140, 10, INK3, op=0.5)
        s.rect(x + 20, y + 180, 150, 12, 6, INK2)
        s.rect(x + 20, y + 206, 80, 22, 8, ACC, op=0.85)


def scrape(s):
    top = s.window(100, 110, 520, 520)
    for i in range(6):
        s.rect(130, top + 30 + i * 72, 460, 56, 12, PANEL2)
        s.rect(146, top + 44 + i * 72, 40, 28, 6, INK3)
        s.rect(200, top + 50 + i * 72, 260 * s.r.uniform(0.5, 1), 12, 6, INK3)
    s.path("M630 375 L700 375", ACC, 4)
    s.path("M690 360 L705 375 L690 390", ACC, 4)
    for i in range(4):
        x, y = 740 + (i % 2) * 210, 160 + (i // 2) * 230
        s.rect(x, y, 190, 200, 16, PANEL, LINE)
        s.rect(x + 18, y + 18, 154, 100, 10, INK3, op=0.5)
        for j in range(4):
            s.circ(x + 30 + j * 32, y + 150, 10, [ACC, OK, GOLD, INK2][j])


def inspect(s):
    site(s, steps=False)
    s.rect(330, 250, 400, 120, 4, "none", ACC, 1, 'stroke-width="3" stroke-dasharray="8 6"')
    s.rect(60, 300, 220, 330, 16, PANEL, LINE)
    for i in range(7):
        s.rect(80, 330 + i * 40, 60, 10, 5, ACC2)
        s.rect(150, 330 + i * 40, 100 * s.r.uniform(0.4, 1), 10, 5, INK3)


def three_d(s):
    cx, cy, R = 600, 370, 230
    for k in range(9):
        a = k * math.pi / 9
        s.add(f'<ellipse cx="{cx}" cy="{cy}" rx="{abs(R * math.cos(a)):.0f}" ry="{R}" fill="none" stroke="{ACC if k == 4 else INK3}" stroke-width="2"/>')
    for k in range(1, 6):
        y = cy - R + k * R / 3
        rx = math.sqrt(max(0, R * R - (y - cy) ** 2))
        s.add(f'<ellipse cx="{cx}" cy="{y:.0f}" rx="{rx:.0f}" ry="{rx * 0.22:.0f}" fill="none" stroke="{INK3}" stroke-width="2"/>')
    s.circ(cx + 120, cy - 120, 16, ACC)
    s.circ(cx - 160, cy + 80, 10, GOLD)


def sheet(s):
    top = s.window(110, 70, 980, 610)
    for i in range(10):
        s.rect(110, top + 20 + i * 52, 980, 1, 0, LINE)
    for j in range(6):
        s.rect(110 + j * 163, top, 1, 566, 0, LINE)
    for i in range(9):
        for j in range(6):
            if s.r.random() > 0.3:
                s.rect(126 + j * 163, top + 38 + i * 52, 120 * s.r.uniform(0.4, 1), 12, 6, OK if j == 5 and i % 2 else INK3, op=0.8)
    s.rect(110, top, 980, 20, 0, "rgba(62,207,142,0.18)")


def sites(s):
    for k, (x, y, sc) in enumerate([(120, 120, 1), (460, 80, 1), (800, 140, 1)]):
        s.rect(x, y, 300, 470, 18, PANEL, LINE)
        s.rect(x, y, 300, 170, 18, [ACC, PANEL2, "rgba(242,193,78,0.35)"][k], op=0.5 if k != 1 else 1)
        s.rect(x + 24, y + 200, 200, 16, 8, INK2)
        s.text_lines(x + 24, y + 236, 250, 4, 24, 9)
        s.rect(x + 24, y + 380, 110, 36, 18, ACC if k == 1 else PANEL2)


def device(s):
    s.rect(150, 230, 360, 260, 24, PANEL, LINE)
    for i in range(4):
        s.rect(180, 260 + i * 52, 160, 30, 8, PANEL2)
    s.circ(440, 300, 34, "none", 1, ACC, 4)
    s.line(440, 300, 462, 280, ACC, 4)
    s.path("M520 360 C600 360 600 300 680 300", INK2, 2)
    s.path("M520 380 C600 380 600 440 680 440", INK2, 2, )
    s.rect(680, 200, 400, 340, 22, PANEL, LINE)
    for i in range(6):
        s.rect(710, 232 + i * 50, 16, 12, 3, ACC if i == 2 else INK3)
        s.rect(740, 232 + i * 50, 280 * s.r.uniform(0.4, 1), 12, 6, INK3)


def form(s, pay=True):
    top = s.window(330, 50, 540, 650)
    for i in range(5):
        y = top + 36 + i * 92
        s.rect(370, y, 140, 12, 6, INK2)
        s.rect(370, y + 26, 460, 46, 12, PANEL2, LINE)
    if pay:
        s.rect(370, top + 500, 460, 60, 16, ACC)
    s.circ(990, 250, 60, OK, 0.85)
    s.path("M965 250 L985 270 L1018 232", "#fff", 7)


def booking(s):
    top = s.window(110, 90, 560, 570)
    for i in range(5):
        for j in range(7):
            on = s.r.random() > 0.7
            s.rect(140 + j * 72, top + 36 + i * 92, 56, 72, 12, ACC if on else PANEL2, op=0.8 if on else 1)
    s.rect(740, 160, 350, 220, 22, PANEL, LINE)
    s.rect(770, 190, 200, 16, 8, INK2)
    s.text_lines(770, 230, 280, 4, 26, 9)
    s.rect(740, 420, 350, 170, 22, "#f4f4f5")
    for i in range(5):
        s.rect(770 + i * 54, 450, 30, 100, 3, "#18181b")


def audit(s):
    table(s)
    s.circ(980, 160, 70, BG, 1, ACC, 6)
    s.line(1030, 210, 1080, 260, ACC, 10)


def design(s):
    for i, (c, x, y, r) in enumerate([(ACC, 400, 330, 140), (GOLD, 560, 300, 110), ("#7c5cff", 480, 440, 120)]):
        s.circ(x, y, r, c, 0.55)
    s.rect(760, 170, 300, 400, 24, PANEL, LINE)
    for i in range(5):
        s.circ(800, 220 + i * 70, 18, [ACC, GOLD, "#7c5cff", OK, INK2][i])
        s.rect(836, 214 + i * 70, 170, 12, 6, INK3)
    s.path("M200 600 C300 480 360 680 460 560 S640 520 700 600", ACC, 5)


def cv(s):
    site(s, steps=False)


def record(s):
    top = s.window(190, 70, 820, 610)
    s.circ(600, top + 140, 70, ACC, 0.9)
    s.rect(580, top + 110, 40, 60, 20, "#fff")
    wave(s, 260, top + 250, 680, 120, 60)
    s.rect(260, top + 410, 680, 130, 16, PANEL2)
    s.text_lines(290, top + 436, 600, 3, 30, 10)


SCENES = {"chat": chat, "leads": lambda s: chat(s, channels=False, sheet=True), "voice": voice, "calls": calls, "seo": seo,
          "pages": pages, "site": site, "social": social, "coach": coach, "blocks": blocks, "terminal": terminal,
          "agent-sql": agent_sql, "chart": chart, "email": email, "mobile": mobile, "table": table, "report": report,
          "convert": convert, "org": org, "attribution": attribution, "radar": radar, "schema": schema, "store": store,
          "scrape": scrape, "inspect": inspect, "3d": three_d, "sheet": sheet, "sites": sites, "device": device,
          "form": form, "booking": booking, "audit": audit, "design": design, "cv": cv, "record": record,
          "fulfil": lambda s: (table(s), s.circ(1040, 150, 50, OK, 0.9)), "email2": email}

if __name__ == "__main__":
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    import json
    jobs = json.load(open(sys.argv[2]))
    for slug, kind in jobs.items():
        s = S(slug)
        SCENES[kind](s)
        open(os.path.join(out, f"{slug}.svg"), "w").write(s.svg())
    print(len(jobs), "previews")
