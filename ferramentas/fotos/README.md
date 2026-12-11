# Fotos — como subir o álbum de uma edição

As fotos ficam no **Cloudflare R2** (bucket `boombay-fotos`) e a página **Fotos** do site
mostra uma aba por edição, com filtro por fotógrafo e o crédito em cada foto.
O site só guarda um índice leve de cada edição em `site/assets/data/fotos/<edição>.json`.

## Jeito mais fácil: pedir para o Claude

No computador com o Claude Code e esta pasta `boombay`:

1. Copie as fotos para uma pasta, **uma subpasta por fotógrafo**. O nome da subpasta vira o crédito:

   ```
   Boombay 18/
     Phill's/
     Revista Tribus/
     Tulio Barros (@tuliogb)/
   ```
   Pode ser JPG, PNG, WebP ou HEIC (iPhone), do tamanho que vier da câmera.

2. Peça ao Claude:
   > Sobe as fotos da pasta `D:\Fotos\Boombay 18` como edição 18, título "Boombay Tema · 18 Anos", ano 2027, e publica o site.

Ele converte, envia para o Cloudflare, cria a aba da edição e publica. ~2.000 fotos levam uns 20–40 min.

## Fazendo você mesmo (linha de comando)

Uma vez só, na máquina:

```bash
pip install pillow boto3
```

E crie o arquivo `ferramentas/fotos/.env` (ele **não** vai para o GitHub):

```
CLOUDFLARE_ACCOUNT_ID=cf02db510d7fd7727f67fb8ce9414af8
R2_ACCESS_KEY_ID=<ID da chave de acesso>
R2_SECRET_ACCESS_KEY=<Chave de acesso secreta>
```

As chaves são as do token R2 com permissão **Leitura e gravação de objetos** no bucket `boombay-fotos`
(Cloudflare › Armazenamento de objetos R2 › Gerenciar tokens de API).

Depois, a cada edição:

```bash
python ferramentas/fotos/fotos.py album --edicao 18 --pasta "D:/Fotos/Boombay 18" --titulo "Boombay Tema · 18 Anos" --ano 2027
```

```bash
git add site/assets/data/fotos && git commit -m "Fotos da edição 18" && git push
```

Uns segundos depois do `push`, a aba nova aparece em Fotos.

## Bom saber

- **Fotógrafo chegou depois?** Crie só a subpasta dele e rode o mesmo comando: as fotos já enviadas são puladas e as novas entram no fim do álbum.
- **Ordem das fotos:** a ordem alfabética dos arquivos dentro de cada subpasta. Para a primeira foto da aba (a capa), comece o nome com `000-`.
- **Tamanhos gerados:** 640 px (grade), 1280 px (celular) e 2048 px (computador), em WebP. O arquivo original não é enviado; guarde-o com vocês.
- **Fotos HEIC de iPhone:** adicione `--heic` ao comando (precisa de `pip install pillow-heif`).
- **Tirar uma foto do site:** apague a linha dela no `site/assets/data/fotos/<edição>.json` (ou peça ao Claude) e publique.
- **Espaço:** o plano grátis do R2 tem 10 GB; as edições 14 a 17 (5.567 fotos) ocupam ~2,5 GB. Uma edição nova costuma ocupar ~1 GB.
- **Endereço das fotos:** está em `site/assets/js/config.js` › `fotos.base`. Se um dia ligarem um domínio próprio no bucket (ex.: `fotos.boombay.com.br`), basta trocar ali.
