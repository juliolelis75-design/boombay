"""Vídeo 'Vendas abertas' Boombay 18 Anos — Stories 1080x1920, 30 fps, 30 s, sem áudio.
Fundo: recortes dos aftermovies 2025 e 2026 (lista em recortes.txt, vídeos em origens/).
Uso: python3 render.py fundo  |  python3 render.py video  |  python3 render.py quadros 0.3 1.0 3 10 19
Requer: pip install pillow numpy  e  ffmpeg instalado.
"""
import sys, subprocess, random
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

import os
AQUI = os.path.dirname(os.path.abspath(__file__)) + "/"
LOGO = AQUI + "../../site/assets/img/logo.png"
# aftermovies em 4K (baixe do Drive e coloque na pasta origens/ com estes nomes)
ORIGENS = {"2025": AQUI + "origens/am2025.mp4", "2026": AQUI + "origens/am2026.mp4"}
FUNDO = AQUI + "cache/fundo.mp4"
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

# ---------------- fundo: recortes dos aftermovies ----------------
# recortes.txt: "nº ano início fim" (segundos no aftermovie), somando DUR
def recortes():
    rs = [l.split() for l in open(AQUI + "recortes.txt") if l.strip()]
    rs = [(n, ano, float(a), float(b)) for n, ano, a, b in rs]
    assert abs(sum(b - a for _, _, a, b in rs) - DUR) < 1e-6, "recortes não somam a duração"
    return rs

def montar_fundo():
    """Corta cada trecho, recorta 9:16 no centro e junta tudo em cache/fundo.mp4."""
    os.makedirs(AQUI + "cache", exist_ok=True)
    partes, acum = [], 0.0
    for n, ano, a, b in recortes():
        q = round((acum + b - a) * FPS) - round(acum * FPS)
        acum += b - a
        arq = AQUI + f"cache/r{n}.mp4"
        subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-ss", f"{a:.3f}", "-i", ORIGENS[ano], "-an",
                        "-vf", f"fps={FPS},crop=ih*9/16:ih,scale={W}:{H}:flags=lanczos,setsar=1", "-frames:v", str(q),
                        "-c:v", "libx264", "-preset", "fast", "-crf", "12", "-pix_fmt", "yuv420p", arq], check=True)
        partes.append(arq)
        print("recorte", n, q, "quadros")
    lista = AQUI + "cache/lista.txt"
    open(lista, "w").write("".join(f"file '{p}'\n" for p in partes))
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lista, "-c", "copy", FUNDO], check=True)

def ease_out(x):
    return 1 - (1 - x) ** 3

def quadros_fundo():
    """Lê o fundo quadro a quadro."""
    ff = subprocess.Popen(["ffmpeg", "-nostdin", "-v", "error", "-i", FUNDO, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
    while True:
        b = ff.stdout.read(W * H * 3)
        if len(b) < W * H * 3:
            break
        yield np.frombuffer(b, np.uint8).reshape(H, W, 3)
    ff.wait()

def fundo_em(t):
    r = subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-ss", f"{t:.3f}", "-i", FUNDO, "-frames:v", "1",
                        "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout[:W * H * 3], np.uint8).reshape(H, W, 3)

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

def quadro(t, rng, base):
    global CAMADAS
    if CAMADAS is None:
        CAMADAS = camadas()
    a = grade(base, rng)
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
    if sys.argv[1] == "fundo" or not os.path.exists(FUNDO):
        montar_fundo()
    if sys.argv[1] == "quadros":
        for ts in sys.argv[2:]:
            Image.fromarray(quadro(float(ts), rng, fundo_em(float(ts)))).save(AQUI + f"q_{ts}.jpg", quality=90)
            print("ok", ts)
    elif sys.argv[1] == "video":
        out = AQUI + "boombay-vendas-abertas.mp4"
        ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                               "-c:v", "libx264", "-preset", "slow", "-crf", "17", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out], stdin=subprocess.PIPE)
        n = int(DUR * FPS)
        i = 0
        for base in quadros_fundo():
            if i >= n:
                break
            ff.stdin.write(quadro(i / FPS, rng, base).tobytes())
            i += 1
        ff.stdin.close(); ff.wait()
        print("vídeo:", out, i, "quadros")
