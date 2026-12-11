/* =====================================================================
   BOOMBAY — Fotos
   Álbuns por edição (assets/data/fotos/<edicao>.json), fotos no Cloudflare R2.
   Cada foto: [caminho, largura, altura, índice do crédito]
   Arquivos: <base><caminho>-s.webp (640px) · -m.webp (1280px) · -l.webp (2048px)
   ===================================================================== */
(window.BB_PAGE_INIT = window.BB_PAGE_INIT || []).push(function fotos() {
  const C = window.BOOMBAY, { $, $$, esc } = window.BB;
  const BASE = (C.fotos && C.fotos.base) || "";
  const DADOS = "assets/data/fotos/";
  const LOTE = 48;                         // fotos por "página" da rolagem infinita
  const nf = (n) => n.toLocaleString("pt-BR");
  const url = (p, t) => `${BASE}${p}-${t}.webp`;

  const el = { eds: $("#filters"), fot: $("#fotografos"), meta: $("#album-meta"), grid: $("#masonry"), mais: $("#mais") };
  let edicoes = [], album = null, lista = [], mostradas = 0, fotografo = -1;
  const cache = {};

  /* ---------- grade em colunas (estável ao adicionar mais fotos) ---------- */
  let cols = [], alturas = [];
  const nCols = () => (innerWidth < 600 ? 2 : innerWidth < 1000 ? 3 : 4);
  function montarColunas() {
    const n = nCols();
    el.grid.innerHTML = "";
    cols = Array.from({ length: n }, () => { const c = document.createElement("div"); c.className = "masonry__col"; el.grid.appendChild(c); return c; });
    alturas = new Array(n).fill(0);
  }
  function itemHTML(f, i) {
    const [p, w, h] = f;
    return `<button class="ph" data-i="${i}" style="aspect-ratio:${w}/${h}" aria-label="Ampliar foto ${i + 1}">
      <img src="${url(p, "s")}" width="${w}" height="${h}" alt="Boombay ${esc(album.titulo)}: foto de ${esc(album.creditos[f[3]] || "")}" loading="lazy" decoding="async"></button>`;
  }
  function adicionar(ate) {
    const frag = cols.map(() => []);
    for (let i = mostradas; i < Math.min(ate, lista.length); i++) {
      const f = lista[i];
      const c = alturas.indexOf(Math.min(...alturas));
      alturas[c] += f[2] / f[1];
      frag[c].push(itemHTML(f, i));
    }
    frag.forEach((h, c) => h.length && cols[c].insertAdjacentHTML("beforeend", h.join("")));
    mostradas = Math.min(ate, lista.length);
    el.mais.hidden = mostradas >= lista.length;
  }
  function redesenhar() { const n = mostradas || LOTE; mostradas = 0; montarColunas(); adicionar(n); }
  let nAtual = nCols();
  addEventListener("resize", () => { if (nCols() !== nAtual) { nAtual = nCols(); redesenhar(); } });

  // rolagem infinita: carrega mais quando o fim da grade aparece
  new IntersectionObserver((es) => { if (es[0].isIntersecting && album && mostradas < lista.length) adicionar(mostradas + LOTE); }, { rootMargin: "1200px 0px" }).observe(el.mais);
  el.mais.addEventListener("click", () => adicionar(mostradas + LOTE));

  /* ---------- abas de edição e filtro de fotógrafo ---------- */
  async function abrir(ed, foto) {
    const info = edicoes.find((e) => e.edicao === ed) || edicoes[0];
    $$(".filter", el.eds).forEach((b) => b.setAttribute("aria-pressed", b.dataset.ed === info.edicao));
    el.meta.textContent = "Carregando fotos…";
    try {
      album = cache[info.edicao] || (cache[info.edicao] = await fetch(DADOS + info.edicao + ".json").then((r) => { if (!r.ok) throw r.status; return r.json(); }));
    } catch (e) { el.meta.textContent = "Não foi possível carregar este álbum agora. Tente de novo em instantes."; return; }
    fotografo = foto ?? -1;
    const cont = album.creditos.map((_, i) => album.fotos.filter((f) => f[3] === i).length);
    el.fot.innerHTML = album.creditos.length > 1
      ? `<button class="chip-f" data-f="-1" aria-pressed="${fotografo < 0}">Todos <span>${nf(album.fotos.length)}</span></button>`
        + album.creditos.map((c, i) => `<button class="chip-f" data-f="${i}" aria-pressed="${fotografo === i}">${esc(c)} <span>${nf(cont[i])}</span></button>`).join("")
      : "";
    filtrar();
    try { history.replaceState(null, "", "#" + info.edicao); } catch (e) {}
  }
  function filtrar() {
    lista = fotografo < 0 ? album.fotos : album.fotos.filter((f) => f[3] === fotografo);
    $$(".chip-f", el.fot).forEach((b) => b.setAttribute("aria-pressed", +b.dataset.f === fotografo));
    const quem = fotografo < 0 ? (album.creditos.length > 1 ? `${album.creditos.length} fotógrafos` : `Fotos: ${album.creditos[0]}`) : `Fotos: ${album.creditos[fotografo]}`;
    el.meta.textContent = `${album.titulo}${album.ano ? " · " + album.ano : ""} · ${nf(lista.length)} fotos · ${quem}`;
    mostradas = 0; montarColunas(); adicionar(LOTE);
  }
  el.eds.addEventListener("click", (e) => { const b = e.target.closest(".filter"); if (b) abrir(b.dataset.ed); });
  el.fot.addEventListener("click", (e) => { const b = e.target.closest(".chip-f"); if (b) { fotografo = +b.dataset.f; filtrar(); } });

  /* ---------- lightbox ---------- */
  const lb = $("#lightbox"), cap = $(".lightbox__cap", lb);
  let img = $("img", lb);
  let idx = 0, lastFocus;
  const srcset = (p) => `${url(p, "m")} 1280w, ${url(p, "l")} 2048w`;
  function show(i) {
    idx = (i + lista.length) % lista.length;
    const [p, w, h, c] = lista[idx];
    // imagem nova a cada troca: a miniatura (já em cache) aparece de fundo na hora
    // e a versão grande (1280 ou 2048 px, conforme a tela) é desenhada por cima ao chegar
    const novo = new Image(w, h);
    novo.style.backgroundImage = `url("${url(p, "s")}")`;
    novo.sizes = "92vw"; novo.srcset = srcset(p); novo.src = url(p, "l");
    novo.alt = `Boombay ${album.titulo}: foto de ${album.creditos[c]}`;
    img.replaceWith(novo); img = novo;
    cap.innerHTML = `<b>Foto: ${esc(album.creditos[c])}</b><span>${esc(album.titulo)} · ${nf(idx + 1)} de ${nf(lista.length)}</span>`;
    const n = lista[(idx + 1) % lista.length];
    const pre = new Image(); pre.sizes = "92vw"; pre.srcset = srcset(n[0]);
    if (idx + 1 >= mostradas - 4) adicionar(mostradas + LOTE);  // mantém a grade acompanhando
  }
  function open(i) { lastFocus = document.activeElement; show(i); lb.classList.add("is-open"); window.lenis && lenis.stop(); document.body.style.overflow = "hidden"; $(".lightbox__close", lb).focus(); }
  function close() {
    lb.classList.remove("is-open"); window.lenis && lenis.start(); document.body.style.overflow = "";
    const alvo = el.grid.querySelector(`.ph[data-i="${idx}"]`) || lastFocus;
    if (alvo) { alvo.focus({ preventScroll: true }); alvo.scrollIntoView({ block: "center" }); }
  }
  el.grid.addEventListener("click", (e) => { const p = e.target.closest(".ph"); if (p) open(+p.dataset.i); });
  $(".lightbox__close", lb).addEventListener("click", close);
  $(".lightbox__prev", lb).addEventListener("click", () => show(idx - 1));
  $(".lightbox__next", lb).addEventListener("click", () => show(idx + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  addEventListener("keydown", (e) => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") show(idx + 1);
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "Tab") { const f = $$("button", lb); const i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
  });
  let sx = null;
  lb.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => { if (sx == null) return; const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) show(idx + (d < 0 ? 1 : -1)); sx = null; });

  /* ---------- início ---------- */
  fetch(DADOS + "edicoes.json").then((r) => r.json()).then((eds) => {
    edicoes = eds;
    el.eds.innerHTML = eds.map((e) => `<button class="filter" data-ed="${esc(e.edicao)}" aria-pressed="false">${esc(e.titulo.replace(/^Boombay\s*/, ""))}<span>${nf(e.total)}</span></button>`).join("");
    const h = location.hash.slice(1).replace(/^g/, "");   // aceita links antigos (#g17)
    abrir(eds.some((e) => e.edicao === h) ? h : eds[0].edicao);
  }).catch(() => { el.meta.textContent = "Não foi possível carregar as fotos agora."; });
});
