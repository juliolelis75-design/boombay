#!/usr/bin/env python3
"""
BOOMBAY — Ferramenta de fotos
=============================
Converte fotos para a web, sobe para o Cloudflare R2 e atualiza o índice
que a página Fotos do site lê (site/assets/data/fotos/<edicao>.json).

Uso para um álbum novo (passo a passo completo em ferramentas/fotos/README.md):

    python ferramentas/fotos/fotos.py album --edicao 18 --pasta "D:/Fotos/Boombay 18"

    A pasta deve ter UMA SUBPASTA POR FOTÓGRAFO; o nome da subpasta vira o crédito:
        Boombay 18/
            Phillipe Guimarães - Phill's/   (fotos .jpg/.png/.webp/.heic convertidas)
            Revista Tribus/
            Tulio Barros (@tuliogb)/

Requisitos: Python 3.9+  (pip install pillow boto3)
Credenciais (só na sua máquina, nunca no GitHub) no arquivo ferramentas/fotos/.env:
    CLOUDFLARE_ACCOUNT_ID=...
    R2_ACCESS_KEY_ID=...
    R2_SECRET_ACCESS_KEY=...
"""
import argparse, concurrent.futures as cf, io, json, os, re, sys, time, unicodedata, urllib.request, urllib.error
from pathlib import Path

try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit("Falta o Pillow. Rode:  pip install pillow")

RAIZ = Path(__file__).resolve().parents[2]
INDICE = RAIZ / "site" / "assets" / "data" / "fotos"
BUCKET = os.environ.get("BOOMBAY_BUCKET", "boombay-fotos")

# tamanho (largura máx.) e qualidade de cada versão
TAMANHOS = {"s": (640, 74), "m": (1280, 80), "l": (2048, 84)}
EXTS = {".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif", ".tif", ".tiff"}


# ---------------------------------------------------------------- utilidades
def slug(t):
    t = unicodedata.normalize("NFD", t).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-") or "foto"


def carregar_env():
    env = Path(__file__).with_name(".env")
    if env.exists():
        for linha in env.read_text(encoding="utf-8").splitlines():
            if "=" in linha and not linha.strip().startswith("#"):
                k, v = linha.split("=", 1)
                os.environ.setdefault(k.strip(), v.strip().strip('"'))


def converter(origem, destino_base):
    """origem: caminho ou bytes. Grava <destino_base>-s/m/l.webp e devolve (largura, altura) da maior."""
    im = Image.open(io.BytesIO(origem) if isinstance(origem, (bytes, bytearray)) else origem)
    im = ImageOps.exif_transpose(im)
    if im.mode not in ("RGB", "L"):
        im = im.convert("RGB")
    destino_base = Path(destino_base)
    destino_base.parent.mkdir(parents=True, exist_ok=True)
    tam_l = None
    for nome, (larg, q) in sorted(TAMANHOS.items(), key=lambda x: -x[1][0]):
        w, h = im.size
        if w > larg:
            im_r = im.resize((larg, round(h * larg / w)), Image.LANCZOS)
        else:
            im_r = im
        im_r.save(f"{destino_base}-{nome}.webp", "WEBP", quality=q, method=4)
        if nome == "l":
            tam_l = im_r.size
        im = im_r  # reduz a partir da versão anterior (mais rápido)
    return tam_l


# ---------------------------------------------------------------- Cloudflare R2
class R2:
    """Envio pelo acesso S3 do Cloudflare R2 (token "Leitura e gravação de objetos")."""
    def __init__(self):
        carregar_env()
        try:
            import boto3
        except ImportError:
            sys.exit("Falta o boto3. Rode:  pip install boto3")
        faltam = [k for k in ("CLOUDFLARE_ACCOUNT_ID", "R2_ACCESS_KEY_ID", "R2_SECRET_ACCESS_KEY") if not os.environ.get(k)]
        if faltam:
            sys.exit("Defina em ferramentas/fotos/.env: " + ", ".join(faltam))
        from botocore.config import Config
        self.s3 = boto3.client(
            "s3", endpoint_url=f"https://{os.environ['CLOUDFLARE_ACCOUNT_ID']}.r2.cloudflarestorage.com",
            aws_access_key_id=os.environ["R2_ACCESS_KEY_ID"], aws_secret_access_key=os.environ["R2_SECRET_ACCESS_KEY"],
            region_name="auto", config=Config(retries={"max_attempts": 8, "mode": "adaptive"}, max_pool_connections=32))

    def put(self, chave, dados, tipo="image/webp"):
        self.s3.put_object(Bucket=BUCKET, Key=chave, Body=dados, ContentType=tipo,
                           CacheControl="public, max-age=31536000, immutable")
        return 200


def subir_pasta(pasta_local, prefixo, paralelo=16):
    """Sobe todos os .webp de pasta_local para <prefixo>/... no R2. Pula os já enviados (registro .enviados)."""
    r2 = R2()
    pasta_local = Path(pasta_local)
    reg = pasta_local / ".enviados"
    feitos = set(reg.read_text().split("\n")) if reg.exists() else set()
    arquivos = [p for p in sorted(pasta_local.rglob("*.webp")) if p.relative_to(pasta_local).as_posix() not in feitos]
    print(f"Enviando {len(arquivos)} arquivos para o Cloudflare ({len(feitos)} já enviados)...")
    ok = 0
    with open(reg, "a") as log, cf.ThreadPoolExecutor(paralelo) as ex:
        # cada arquivo é lido só na hora do envio (não carrega tudo na memória)
        fut = {ex.submit(lambda p=p: r2.put(f"{prefixo}/{p.relative_to(pasta_local).as_posix()}", p.read_bytes())): p for p in arquivos}
        for f in cf.as_completed(fut):
            p = fut[f]
            f.result()
            log.write(p.relative_to(pasta_local).as_posix() + "\n"); log.flush()
            ok += 1
            if ok % 200 == 0:
                print(f"  {ok}/{len(arquivos)}", flush=True)
    print(f"Enviados: {ok}")


# ---------------------------------------------------------------- índice da edição
def salvar_indice(edicao, titulo, ano, fotos, creditos):
    """fotos: lista de [caminho_sem_tamanho, largura, altura, indice_credito]"""
    INDICE.mkdir(parents=True, exist_ok=True)
    dados = {"edicao": str(edicao), "titulo": titulo, "ano": ano, "creditos": creditos, "fotos": fotos}
    (INDICE / f"{edicao}.json").write_text(json.dumps(dados, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    lista = INDICE / "edicoes.json"
    eds = json.loads(lista.read_text(encoding="utf-8")) if lista.exists() else []
    eds = [e for e in eds if e["edicao"] != str(edicao)]
    capa = fotos[0][0] if fotos else ""
    antigo = next((e for e in json.loads(lista.read_text(encoding="utf-8")) if e["edicao"] == str(edicao)), {}) if lista.exists() else {}
    capa = antigo.get("capa") if antigo.get("capa") in {f[0] for f in fotos} else capa   # mantém capa escolhida
    eds.append({"edicao": str(edicao), "titulo": titulo, "ano": ano, "total": len(fotos), "fotografos": len(creditos), "capa": capa})
    eds.sort(key=lambda e: -int(re.sub(r"\D", "", e["edicao"]) or 0))
    lista.write_text(json.dumps(eds, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"Índice salvo: site/assets/data/fotos/{edicao}.json ({len(fotos)} fotos)")


# ---------------------------------------------------------------- comando: album
def _converter_tarefa(t):
    arq, rel, ci, saida, heic = t
    if heic:
        from pillow_heif import register_heif_opener; register_heif_opener()
    w, h = converter(arq, Path(saida) / rel)
    return [rel, w, h, ci]


def cmd_album(a):
    pasta = Path(a.pasta)
    if not pasta.is_dir():
        sys.exit(f"Pasta não encontrada: {pasta}")
    subpastas = sorted(p for p in pasta.iterdir() if p.is_dir())
    if not subpastas:
        sys.exit("Crie uma subpasta por fotógrafo dentro da pasta do álbum (o nome vira o crédito).")
    saida = Path(a.saida or (RAIZ / ".fotos-saida" / str(a.edicao)))
    titulo = a.titulo or f"Boombay {a.edicao} Anos"
    # junta com o que já existe da edição (permite subir fotógrafos em dias diferentes)
    atual = INDICE / f"{a.edicao}.json"
    fotos, creditos, ano = [], [], a.ano or ""
    if atual.exists():
        d = json.loads(atual.read_text(encoding="utf-8"))
        fotos, creditos = d["fotos"], d["creditos"]
        titulo = a.titulo or d["titulo"]
        ano = a.ano or d.get("ano", "")
    tarefas = []
    for sp in subpastas:
        credito = sp.name.strip()
        if credito not in creditos:
            creditos.append(credito)
        ci = creditos.index(credito)
        for arq in sorted(p for p in sp.rglob("*") if p.suffix.lower() in EXTS):
            rel = f"{a.edicao}/{slug(credito)}/{slug(arq.stem)}"
            tarefas.append((arq, rel, ci))
    ja = {f[0] for f in fotos}
    tarefas = [t for t in tarefas if t[1] not in ja]
    print(f"{len(tarefas)} fotos novas em {len(subpastas)} pasta(s). Convertendo...")
    if a.heic:
        from pillow_heif import register_heif_opener; register_heif_opener()

    with cf.ProcessPoolExecutor() as ex:
        for i, r in enumerate(ex.map(_converter_tarefa, [(arq, rel, ci, str(saida), a.heic) for arq, rel, ci in tarefas]), 1):
            fotos.append(r)
            if i % 100 == 0:
                print(f"  {i}/{len(tarefas)}")
    if not a.sem_upload:
        subir_pasta(saida, "fotos")
    salvar_indice(a.edicao, titulo, ano, fotos, creditos)
    print("\nPronto! Agora publique o site (commit + push) para o álbum aparecer.")


def main():
    ap = argparse.ArgumentParser(description="Fotos da Boombay")
    sub = ap.add_subparsers(dest="cmd", required=True)
    p = sub.add_parser("album", help="converte e sobe um álbum (uma subpasta por fotógrafo)")
    p.add_argument("--edicao", required=True, help="número da edição, ex: 18")
    p.add_argument("--pasta", required=True, help="pasta do álbum")
    p.add_argument("--titulo", help='ex: "Boombay 18 Anos - Tema"')
    p.add_argument("--ano", type=int, help="ano da edição, ex: 2027")
    p.add_argument("--saida", help="pasta temporária dos arquivos convertidos")
    p.add_argument("--sem-upload", action="store_true", help="só converte, não envia")
    p.add_argument("--heic", action="store_true", help="aceitar fotos HEIC de iPhone (pip install pillow-heif)")
    p.set_defaults(fn=cmd_album)
    s = sub.add_parser("subir", help="envia uma pasta já convertida")
    s.add_argument("--pasta", required=True)
    s.set_defaults(fn=lambda a: subir_pasta(a.pasta, "fotos"))
    a = ap.parse_args()
    a.fn(a)


if __name__ == "__main__":
    main()
