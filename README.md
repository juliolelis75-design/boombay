# boombay

Novo site da **Boombay**, a rave de psytrance de Minas Gerais desde 2009.

O site fica na pasta [`site/`](site/). É HTML, CSS e JavaScript puros, sem build: dá para abrir direto no navegador ou publicar em qualquer hospedagem.

## Páginas

| Página | Arquivo | O que tem |
|---|---|---|
| Home | `site/index.html` | Banner da próxima edição com contagem regressiva; abas de Lineup, Aniversariantes, Excursões, Comissários e Info & local; galeria com rolagem horizontal; história; últimas edições; aftermovie; newsletter |
| Fotos | `site/fotos.html` | Uma aba por edição, filtro por fotógrafo, rolagem infinita e visualizador em tela cheia com o crédito de cada foto. As fotos ficam no Cloudflare R2 |
| Vídeos | `site/videos.html` | Aftermovies do YouTube (o player só carrega no clique, então a página abre rápido) |
| Eventos | `site/eventos.html` | Próxima edição e histórico das edições |

## Como ver o site

Baixe ou atualize o repositório e abra o arquivo `site/index.html` no navegador (duplo clique). Não precisa instalar nada.

## Como atualizar a cada edição

**Quase tudo fica em um arquivo só: [`site/assets/js/config.js`](site/assets/js/config.js).**
O que ainda está provisório está marcado com `// TODO`.

- **Próxima edição:** data, tema, horário, link dos ingressos
- **Lineup:** nomes, país e tamanho no pôster (`destaque` 1, 2 ou 3). Com `anunciado: false`, os nomes aparecem borrados com "revelação em breve"
- **Comissários autorizados:** nome, cidade, @ e WhatsApp. O público digita o @ do vendedor e o site diz se ele é autorizado
- **Excursões:** cidade, responsável e contato
- **Aniversariantes:** quantos dias antes/depois da festa contam e o texto do benefício
- **FAQ, vídeos, edições anteriores e números da história**

Fotos: para subir o álbum de uma edição, siga [`ferramentas/fotos/README.md`](ferramentas/fotos/README.md) (uma subpasta por fotógrafo, um comando).

## Formulários (aniversário, excursão, comissário, newsletter)

Em `config.js`:

1. **`formularios.endpoint`**: URL do Google Apps Script que grava cada cadastro numa planilha do Google (uma aba por formulário). Passo a passo em [`integracoes/google-planilha/README.md`](integracoes/google-planilha/README.md). Também aceita outros serviços que recebam JSON (Formspree, Make, etc.).
2. **Sem endpoint, mas com `contato.whatsapp`**: o formulário abre o WhatsApp da produção com a mensagem já preenchida.
3. **Sem nenhum dos dois**: modo demonstração (o formulário funciona, mas não envia para lugar nenhum).

## Publicar

**Prévia online (Vercel):** o arquivo `vercel.json` já faz a Vercel publicar a pasta `site/` sem build. Cada `git push` atualiza o link sozinho.
Enquanto for prévia, o `vercel.json` manda o Google **não indexar** o site (`X-Robots-Tag: noindex`). Quando ele virar o site oficial, apague o bloco `X-Robots-Tag`.


A pasta `site/` pode ser publicada em qualquer hospedagem estática: Netlify, Vercel, Cloudflare Pages, GitHub Pages ou a hospedagem atual do boombay.com.br, enviando o conteúdo da pasta por FTP.

## Tecnologia

- Animações de rolagem: [GSAP + ScrollTrigger](https://gsap.com) e rolagem suave com [Lenis], ambos dentro de `site/assets/vendor/`, então o site não depende de CDN
- Fontes: Unbounded e Space Grotesk (Google Fonts)
- Respeita a opção "reduzir movimento" do sistema e funciona no celular

[Lenis]: https://github.com/darkroomengineering/lenis

## Sincronizar entre PCs

```
git pull                         # antes de começar
git add . && git commit -m "..." # ao terminar
git push
```
