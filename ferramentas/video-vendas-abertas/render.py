"""Vídeo 'Vendas abertas' Boombay 18 Anos — 1080x1920, 30 fps, 20 s, sem áudio.
Uso: python3 render.py video  |  python3 render.py quadros 0.3 1.0 3 10 19
Requer: pip install pillow numpy  e  ffmpeg instalado.
"""
import sys, subprocess, random
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

import os, urllib.request
AQUI = os.path.dirname(os.path.abspath(__file__)) + "/"
LOGO = AQUI + "../../site/assets/img/logo.png"
R2 = "https://pub-fe0d87bec7e547d7b4706730d6097a1c.r2.dev/fotos/"
# fotos usadas (caminho no R2, tamanho -l)
FOTOS = {"000": "17/phill-s/foto-1", "072": "16/phill-s/foto-1", "025": "17/gmzk-photo/gmzk4666",
         "001": "17/phill-s/foto-34", "102": "16/phill-s/foto-931", "044": "17/revista-tribus/boombay26-0430-1",
         "096": "16/phill-s/foto-745", "017": "17/gmzk-photo/gmzk2658", "002": "17/phill-s/foto-67",
         "117": "16/phill-s/foto-1397", "088": "16/phill-s/foto-497", "097": "16/phill-s/foto-776", "074": "16/phill-s/foto-63"}
W, H, FPS, DUR = 1080, 1920, 30, 30.0
CREME = (243, 222, 198)
CREME_ESC = (214, 184, 158)
OURO = (255, 194, 26)
# margens seguras dos Stories: topo e base ficam cobertos pela barra do perfil e pela de resposta
TOPO, BASE_SEGURA = 290, 1920 - 330
UNB = AQUI + "fontes/Unbounded.ttf"
SPG = AQUI + "fontes/SpaceGrotesk.ttf"

def fonte(arq, tam, peso):
    f = ImageFont.truetype(arq, tam)
    f.set_variation_by_name(peso)
    return f

# ---------------- camadas de texto (cada uma: imagem RGBA recortada + posição) ----------------
def texto_espacado(txt, f, track, cor=CREME, contorno=0):
    """desenha texto com espaçamento entre letras (track em px)"""
    larg = [f.getlength(c) for c in txt]
    w = int(sum(larg) + track * (len(txt) - 1)) + 2 * contorno + 4
    asc, desc = f.getmetrics()
    h = asc + desc + 2 * contorno + 4
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    x = contorno + 2
    for c, l in zip(txt, larg):
        if contorno:
            d.text((x, contorno + 2), c, font=f, fill=(0, 0, 0, 0), stroke_width=contorno, stroke_fill=cor + (255,))
        else:
            d.text((x, 2), c, font=f, fill=cor + (255,))
        x += l + track
    return im.crop(im.getbbox())

def granulado(im, dens=0.22, seed=7):
    """textura de grão nas letras, como na arte de referência"""
    a = np.array(im).astype(np.int16)
    rng = np.random.default_rng(seed)
    m = (rng.random(a.shape[:2]) < dens) & (a[..., 3] > 0)
    for k in range(3):
        a[..., k][m] = CREME_ESC[k]
    m2 = (rng.random(a.shape[:2]) < 0.06) & (a[..., 3] > 0)
    a[..., 3][m2] = (a[..., 3][m2] * 0.35).astype(np.int16)
    return Image.fromarray(a.clip(0, 255).astype(np.uint8), "RGBA")

def camadas():
    cs = []
    # logo BOOMBAY vazado (fonte do site, contorno dourado) + 18 ANOS
    lg = texto_espacado("BOOMBAY", fonte(UNB, 100, "Black"), 2, cor=OURO, contorno=3)
    escala = 600 / lg.width
    lg = texto_espacado("BOOMBAY", fonte(UNB, int(100 * escala), "Black"), 2, cor=OURO, contorno=3)
    y_logo = TOPO
    cs.append(dict(img=lg, x=(W - lg.width) // 2, y=y_logo, t=0.35))
    anos = texto_espacado("18 ANOS", fonte(UNB, 34, "SemiBold"), 20)
    cs.append(dict(img=anos, x=(W - anos.width) // 2, y=y_logo + lg.height + 26, t=0.65))
    # VENDAS / ABERTAS — grande, terminando logo acima do meio
    fb = fonte(UNB, 100, "ExtraBold")
    escala = 960 / fb.getlength("ABERTAS")
    fb = fonte(UNB, int(100 * escala), "ExtraBold")
    l1 = granulado(texto_espacado("VENDAS", fb, 0), seed=1)
    l2 = granulado(texto_espacado("ABERTAS", fb, 0), seed=2)
    base = 935
    gap = 26
    y2 = base - l2.height
    y1 = y2 - gap - l1.height
    cs.append(dict(img=l1, x=(W - l1.width) // 2, y=y1, t=0.95))
    cs.append(dict(img=l2, x=(W - l2.width) // 2, y=y2, t=1.15))
    # site
    site = texto_espacado("BOOMBAY.COM.BR", fonte(SPG, 34, "Medium"), 15)
    cs.append(dict(img=site, x=(W - site.width) // 2, y=base + 70, t=1.55))
    # rodapé
    f1 = texto_espacado("BETIM, MINAS GERAIS", fonte(UNB, 30, "SemiBold"), 7)
    f2 = texto_espacado("24 · 04 · 2027", fonte(UNB, 66, "Bold"), 4, contorno=3)
    yb = BASE_SEGURA
    cs.append(dict(img=f1, x=(W - f1.width) // 2, y=yb - f2.height - 26 - f1.height, t=1.85))
    cs.append(dict(img=f2, x=(W - f2.width) // 2, y=yb - f2.height, t=2.05))
    return cs

# escurecimento suave atrás dos textos (legibilidade), fixo
def mascara_escura():
    y = np.linspace(0, 1, H)[:, None]
    topo = 0.50 * np.clip(1 - (y - 0.05) / 0.55, 0, 1) ** 1.2 + 0.18
    base = 0.62 * np.clip((y - 0.72) / 0.28, 0, 1) ** 1.3
    return np.clip(topo + base, 0, 0.75).astype(np.float32)

# ---------------- cenas (fotos dos álbuns) ----------------
# (arquivo, duração, zoom inicial, zoom final, foco horizontal 0..1)
CENAS = [
    ("000", 3.00, 1.32, 1.00, 0.50),   # aérea do palco — recua como drone
    ("072", 1.25, 1.12, 1.03, 0.50),   # jatos de CO2
    ("025", 1.25, 1.12, 1.03, 0.45),   # galera mãos pra cima
    ("001", 1.25, 1.12, 1.03, 0.55),   # pista lotada
    ("102", 1.25, 1.12, 1.03, 0.60),   # fogo à noite
    ("044", 1.25, 1.12, 1.03, 0.50),   # laser verde
    ("096", 1.25, 1.12, 1.03, 0.45),   # multidão de dia
    ("017", 1.25, 1.12, 1.03, 0.50),   # palco à noite
    ("002", 1.25, 1.12, 1.03, 0.50),   # DJ mãos pra cima
    ("117", 1.25, 1.12, 1.03, 0.50),   # tenda com lasers
    ("088", 1.25, 1.12, 1.03, 0.30),   # bandeira na galera
    ("097", 1.25, 1.12, 1.03, 0.45),   # palco iluminado
    ("074", 3.25, 1.00, 1.10, 0.50),   # final aberto
]
assert abs(sum(c[1] for c in CENAS) - DUR) < 1e-6

_cache = {}
def foto(nome):
    if nome not in _cache:
        arq = AQUI + f"cache/{nome}.webp"
        if not os.path.exists(arq):
            os.makedirs(AQUI + "cache", exist_ok=True)
            req = urllib.request.Request(R2 + FOTOS[nome] + "-l.webp", headers={"User-Agent": "Mozilla/5.0 Chrome/124"})
            open(arq, "wb").write(urllib.request.urlopen(req, timeout=60).read())
        im = Image.open(arq).convert("RGB")
        # tira a faixa de baixo, onde fica a marca d'água dos fotógrafos
        _cache[nome] = im.crop((0, 0, im.width, int(im.height * 0.86)))
    return _cache[nome]

def ease_out(x):
    return 1 - (1 - x) ** 3

def fundo(t):
    t0 = 0
    for nome, d, z0, z1, fx in CENAS:
        if t < t0 + d or nome == CENAS[-1][0]:
            p = min(max((t - t0) / d, 0), 1)
            z = z0 + (z1 - z0) * (ease_out(p) if nome != CENAS[-1][0] else p)
            im = foto(nome)
            # recorte vertical 9:16 dentro da foto
            ch = im.height / z
            cw = ch * W / H
            cx = fx * im.width
            cx = min(max(cx, cw / 2), im.width - cw / 2)
            cy = im.height / 2
            box = (cx - cw / 2, cy - ch / 2, cx + cw / 2, cy + ch / 2)
            return im.resize((W, H), Image.BICUBIC, box=box)
        t0 += d

def grade(a, rng):
    a = a.astype(np.float32)
    # leve dessaturação + tons quentes + pretos levantados
    cinza = a.mean(axis=2, keepdims=True)
    a = cinza + (a - cinza) * 0.88
    a[..., 0] *= 1.05
    a[..., 2] *= 0.93
    a = a * 0.9 + 14
    return a

ESC = mascara_escura()[..., None]
CAMADAS = None

def quadro(t, rng):
    global CAMADAS
    if CAMADAS is None:
        CAMADAS = camadas()
    a = grade(np.array(fundo(t)), rng)
    a = a * (1 - ESC)
    img = Image.fromarray(a.clip(0, 255).astype(np.uint8))
    # textos com entrada desfocado -> nítido
    for c in CAMADAS:
        p = (t - c["t"]) / 0.6
        if p <= 0:
            continue
        p = min(p, 1)
        e = ease_out(p)
        lay = c["img"]
        if e < 1:
            r = 16 * (1 - e)
            pad = int(r * 3) + 2
            big = Image.new("RGBA", (lay.width + 2 * pad, lay.height + 2 * pad), (0, 0, 0, 0))
            big.paste(lay, (pad, pad))
            big = big.filter(ImageFilter.GaussianBlur(r))
            al = big.getchannel("A").point(lambda v: int(v * e))
            big.putalpha(al)
            img.paste(big, (c["x"] - pad, c["y"] - pad + int(10 * (1 - e))), big)
        else:
            img.paste(lay, (c["x"], c["y"]), lay)
    a = np.array(img).astype(np.float32)
    # grão de filme
    a += rng.normal(0, 7, (H, W, 1)).astype(np.float32)
    # fade final para preto
    if t > DUR - 1.5:
        a *= max(0, (DUR - t) / 1.5)
    # fade inicial curto do preto
    if t < 0.25:
        a *= t / 0.25
    return a.clip(0, 255).astype(np.uint8)

if __name__ == "__main__":
    rng = np.random.default_rng(0)
    if sys.argv[1] == "quadros":
        for ts in sys.argv[2:]:
            Image.fromarray(quadro(float(ts), rng)).save(AQUI + f"q_{ts}.jpg", quality=90)
            print("ok", ts)
    else:
        out = AQUI + "boombay-vendas-abertas.mp4"
        ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                               "-c:v", "libx264", "-preset", "slow", "-crf", "17", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out], stdin=subprocess.PIPE)
        n = int(DUR * FPS)
        for i in range(n):
            ff.stdin.write(quadro(i / FPS, rng).tobytes())
        ff.stdin.close(); ff.wait()
        print("vídeo:", out)
