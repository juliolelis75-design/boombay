/* =====================================================================
   BOOMBAY — Fotos
   fotos.html        → lista de álbuns (um por edição)
   fotos.html#17     → dentro do álbum: filtro por fotógrafo + todas as fotos
   Dados: assets/data/fotos/edicoes.json e <edicao>.json  (fotos no Cloudflare R2)
   Cada foto: [caminho, largura, altura, índice do crédito]
   ===================================================================== */
(window.BB_PAGE_INIT = window.BB_PAGE_INIT || []).push(function fotos() {
  const C = window.BOOMBAY, { $, $$, esc } = window.BB, I = window.BB_ICONS || {};
  const BASE = (C.fotos && C.fotos.base) || "";
  const DADOS = "assets/data/fotos/";
  const LOTE = 48;
  const nf = (n) => Number(n).toLocaleString("pt-BR");
  const url = (p, t) => `${BASE}${p}-${t}.webp`;
  const scrollTopo = () => (window.lenis ? lenis.scrollTo(0, { immediate: true }) : scrollTo(0, 0));

  // "Boombay Interestelar · 17 Anos" → { nome: "Interestelar", sub: "17 Anos" }
  function partes(titulo) {
    const t = titulo.replace(/^Boombay\s*/i, "").split(/\s*·\s*/);
    return t.length > 1 ? { nome: t[0], sub: t.slice(1).join(" · ") } : { nome: t[0], sub: "" };
  }

  const el = {
    lista: $("#v-lista"), album: $("#v-album"), cards: $("#albums"),
    bg: $("#album-bg"), eyebrow: $("#album-eyebrow"), titulo: $("#album-titulo"), meta: $("#album-meta"),
    fot: $("#fotografos"), bar: $("#album-bar"), grid: $("#masonry"), mais: $("#mais"),
  };
  let edicoes = [], album = null, lista = [], mostradas = 0, fotografo = -1, ultimoCard = null;
  const cache = {};
  const carregar = (ed) => cache[ed] || (cache[ed] = fetch(DADOS + ed + ".json").then((r) => { if (!r.ok) throw r.status; return r.json(); }));

  /* ======================= LISTA DE ÁLBUNS ======================= */
  function cardHTML(e, i) {
    const { nome, sub } = partes(e.titulo);
    return `<a class="album-card" href="#${esc(e.edicao)}" data-ed="${esc(e.edicao)}" style="animation-delay:${i * 90}ms">
      <span class="album-card__img"><img src="${url(e.capa, "m")}" srcset="${url(e.capa, "s")} 640w, ${url(e.capa, "m")} 1280w" sizes="(max-width: 760px) 100vw, 50vw" alt="" loading="${i < 2 ? "eager" : "lazy"}"></span>
      <span class="album-card__top"><span class="chip">${e.ano || ""}</span></span>
      <span class="album-card__body">
        <span class="album-card__sub">Boombay${sub ? " · " + esc(sub) : ""}</span>
        <span class="album-card__nome">${esc(nome)}</span>
        <span class="album-card__meta">${nf(e.total)} fotos${e.fotografos ? ` · ${e.fotografos} fotógrafo${e.fotografos > 1 ? "s" : ""}` : ""}</span>
      </span>
      <span class="album-card__go" aria-hidden="true">${I.arrow || "→"}</span>
    </a>`;
  }
  function mostrarLista() {
    el.album.hidden = true; el.lista.hidden = false;
    document.title = "Fotos · Boombay Brasil";
    if (ultimoCard) {
      const c = el.cards.querySelector(`[data-ed="${ultimoCard}"]`);
      if (c) requestAnimationFrame(() => { c.scrollIntoView({ block: "center" }); c.focus({ preventScroll: true }); });
    } else scrollTopo();
    window.ScrollTrigger && ScrollTrigger.refresh();
  }

  /* ======================= DENTRO DO ÁLBUM ======================= */
  let cols = [], alturas = [];
  const nCols = () => (innerWidth < 600 ? 2 : innerWidth < 1000 ? 3 : 4);
  function montarColunas() {
    const n = nCols();
    el.grid.innerHTML = "";
    cols = Array.from({ length: n }, () => { const c = document.createElement("div"); c.className = "masonry__col"; el.grid.appendChild(c); return c; });
    alturas = new Array(n).fill(0);
  }
  function adicionar(ate) {
    const frag = cols.map(() => []);
    for (let i = mostradas; i < Math.min(ate, lista.length); i++) {
      const [p, w, h, c] = lista[i];
      const k = alturas.indexOf(Math.min(...alturas));
      alturas[k] += h / w;
      frag[k].push(`<button class="ph" data-i="${i}" style="aspect-ratio:${w}/${h}" aria-label="Ampliar foto ${i + 1}">
        <img src="${url(p, "s")}" width="${w}" height="${h}" alt="Boombay ${esc(album.titulo)}: foto de ${esc(album.creditos[c] || "")}" loading="lazy" decoding="async"></button>`);
    }
    frag.forEach((h, k) => h.length && cols[k].insertAdjacentHTML("beforeend", h.join("")));
    mostradas = Math.min(ate, lista.length);
    el.mais.hidden = mostradas >= lista.length;
  }
  let nAtual = nCols();
  addEventListener("resize", () => {
    if (nCols() === nAtual || !album) return;
    nAtual = nCols(); const n = mostradas; mostradas = 0; montarColunas(); adicionar(n);
  });
  new IntersectionObserver((es) => { if (es[0].isIntersecting && album && !el.album.hidden && mostradas < lista.length) adicionar(mostradas + LOTE); }, { rootMargin: "1200px 0px" }).observe(el.mais);
  el.mais.addEventListener("click", () => adicionar(mostradas + LOTE));

  async function mostrarAlbum(ed) {
    const info = edicoes.find((e) => e.edicao === ed);
    if (!info) { location.hash = ""; return; }
    ultimoCard = ed;
    el.lista.hidden = true; el.album.hidden = false;
    const { nome, sub } = partes(info.titulo);
    el.bg.style.backgroundImage = `url("${url(info.capa, "m")}")`;
    el.eyebrow.textContent = `Álbum${info.ano ? " · " + info.ano : ""}`;
    el.titulo.innerHTML = `${esc(nome)}${sub ? ` <span class="grad-text">${esc(sub)}</span>` : ""}`;
    el.meta.textContent = "Carregando fotos…";
    el.fot.innerHTML = ""; el.grid.innerHTML = ""; el.mais.hidden = true;
    document.title = `${info.titulo} · Fotos · Boombay Brasil`;
    scrollTopo();
    try { album = await carregar(ed); }
    catch (e) { el.meta.textContent = "Não foi possível carregar este álbum agora. Tente de novo em instantes."; return; }
    if (rotaAtual !== ed) return;                // a pessoa já saiu do álbum
    fotografo = -1;
    const cont = album.creditos.map((_, i) => album.fotos.filter((f) => f[3] === i).length);
    el.bar.hidden = album.creditos.length < 2;
    el.fot.innerHTML = `<span class="fotografos__label">Fotógrafo</span>`
      + `<button class="chip-f" data-f="-1" aria-pressed="true">Todos <span>${nf(album.fotos.length)}</span></button>`
      + album.creditos.map((c, i) => `<button class="chip-f" data-f="${i}" aria-pressed="false">${esc(c)} <span>${nf(cont[i])}</span></button>`).join("");
    filtrar();
  }
  function filtrar() {
    lista = fotografo < 0 ? album.fotos : album.fotos.filter((f) => f[3] === fotografo);
    $$(".chip-f", el.fot).forEach((b) => b.setAttribute("aria-pressed", +b.dataset.f === fotografo));
    const quem = fotografo >= 0 ? `Fotos: ${album.creditos[fotografo]}`
      : album.creditos.length > 1 ? `${album.creditos.length} fotógrafos` : `Fotos: ${album.creditos[0]}`;
    el.meta.textContent = `${nf(lista.length)} fotos · ${quem}`;
    mostradas = 0; montarColunas(); adicionar(LOTE);
  }
  el.fot.addEventListener("click", (e) => {
    const b = e.target.closest(".chip-f"); if (!b) return;
    fotografo = +b.dataset.f; filtrar();
    // volta para o começo das fotos sem esconder a barra de filtro
    const y = el.bar.getBoundingClientRect().top + scrollY - 70;
    if (scrollY > y) window.lenis ? lenis.scrollTo(y, { immediate: true }) : scrollTo(0, y);
  });
  // "Todos os álbuns": usa o voltar do navegador quando veio da lista (mantém a posição)
  $("#album-voltar").addEventListener("click", (e) => {
    e.preventDefault();
    if (history.state && history.state.bbLista) history.back(); else location.hash = "";
  });

  /* ======================= FOTO AMPLIADA ======================= */
  const lb = $("#lightbox"), cap = $(".lightbox__cap", lb);
  let img = $("img", lb), idx = 0, lastFocus;
  const srcset = (p) => `${url(p, "m")} 1280w, ${url(p, "l")} 2048w`;
  function show(i) {
    idx = (i + lista.length) % lista.length;
    const [p, w, h, c] = lista[idx];
    // a miniatura (já em cache) aparece na hora; a versão grande é desenhada por cima ao chegar
    const novo = new Image(w, h);
    novo.style.backgroundImage = `url("${url(p, "s")}")`;
    novo.sizes = "92vw"; novo.srcset = srcset(p); novo.src = url(p, "l");
    novo.alt = `Boombay ${album.titulo}: foto de ${album.creditos[c]}`;
    img.replaceWith(novo); img = novo;
    cap.innerHTML = `<b>Foto: ${esc(album.creditos[c])}</b><span>${esc(album.titulo)} · ${nf(idx + 1)} de ${nf(lista.length)}</span>`;
    const n = lista[(idx + 1) % lista.length];
    const pre = new Image(); pre.sizes = "92vw"; pre.srcset = srcset(n[0]);
    if (idx + 1 >= mostradas - 4) adicionar(mostradas + LOTE);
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

  /* ======================= NAVEGAÇÃO ======================= */
  let rotaAtual = null;
  function rota() {
    const h = location.hash.slice(1).replace(/^g/, "");   // aceita links antigos (#g17)
    if (h === rotaAtual) return;                          // voltar dispara popstate e hashchange
    rotaAtual = h;
    if (lb.classList.contains("is-open")) close();
    if (edicoes.some((e) => e.edicao === h)) mostrarAlbum(h); else mostrarLista();
  }
  el.cards.addEventListener("click", (e) => {
    const a = e.target.closest(".album-card"); if (!a) return;
    e.preventDefault();
    try { history.replaceState({ bbLista: true }, ""); } catch (err) {}
    history.pushState({ bbLista: true }, "", "#" + a.dataset.ed);
    rota();
  });
  addEventListener("popstate", rota);
  addEventListener("hashchange", rota);

  fetch(DADOS + "edicoes.json").then((r) => r.json()).then((eds) => {
    edicoes = eds;
    el.cards.innerHTML = eds.map(cardHTML).join("");
    rota();
  }).catch(() => { el.cards.innerHTML = `<p class="lead">Não foi possível carregar os álbuns agora.</p>`; });
});
