/* BOOMBAY — Vídeos */
(window.BB_PAGE_INIT = window.BB_PAGE_INIT || []).push(function videos() {
  const C = window.BOOMBAY, { $, esc } = window.BB, I = window.BB_ICONS || {};
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const card = (v) => `<button class="yt" data-id="${esc(v.id)}" aria-label="Assistir: ${esc(v.titulo)}"><span class="yt__cap"><b>${esc(v.titulo)}</b><span>${esc(v.sub || "")}</span></span></button>`;
  const main = C.videos.find((v) => v.destaque) || C.videos[0];
  $("#video-main").innerHTML = main ? card(main) : "";
  $("#video-grid").innerHTML = C.videos.filter((v) => v !== main).map(card).join("");
  $("#ig-cta").href = C.contato.instagram;

  /* ---------- Reels do Instagram: carrossel com o player oficial ---------- */
  // aceita link completo (reel, p ou tv) ou só o código
  const link = (r) => {
    const t = String(r || "").trim();
    const m = t.match(/instagram\.com\/(?:[^/]+\/)?(reels?|p|tv)\/([A-Za-z0-9_-]+)/);
    if (m) return `https://www.instagram.com/${m[1] === "reels" ? "reel" : m[1]}/${m[2]}/`;
    return /^[A-Za-z0-9_-]{5,}$/.test(t) ? `https://www.instagram.com/reel/${t}/` : "";
  };
  const reels = (C.reels || []).map(link).filter(Boolean);
  if (!reels.length) return;

  const box = $("#reels-box"), track = $("#reels"), prog = $("#reels-prog");
  box.hidden = false; $("#ig-box").hidden = true;
  const user = "@" + ((C.contato.instagram.match(/instagram\.com\/([^/?#]+)/) || [, "boombaybrasil"])[1]);
  const follow = $("#ig-follow");
  follow.href = C.contato.instagram;
  follow.innerHTML = `${I.ig || ""}Seguir ${esc(user)}`;
  $$(".reels__nav", box).forEach((b) => (b.innerHTML = I.arrow || "→"));

  track.innerHTML = reels.map((u, i) => `
    <div class="reel" role="group" aria-label="Reel ${i + 1} de ${reels.length}">
      <blockquote class="instagram-media" data-instgrm-permalink="${esc(u)}?utm_source=ig_embed" data-instgrm-version="14">
        <a class="reel__ph" href="${esc(u)}" target="_blank" rel="noopener">
          <span class="reel__ph-ic">${I.ig || ""}</span>
          <span class="reel__ph-play">${I.play || "▶"}</span>
          <span class="reel__ph-txt">Carregando reel…</span>
        </a>
      </blockquote>
    </div>`).join("");

  // carrega o script do Instagram só quando o carrossel estiver chegando na tela
  let carregado = false;
  const carregar = () => {
    if (carregado) return;
    carregado = true;
    if (window.instgrm) return window.instgrm.Embeds.process();
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.instagram.com/embed.js";
    s.onload = () => window.instgrm && window.instgrm.Embeds.process();
    s.onerror = () => $$(".reel__ph-txt", track).forEach((t) => (t.textContent = "Assistir no Instagram"));
    document.body.appendChild(s);
  };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { io.disconnect(); carregar(); }
    }, { rootMargin: "800px 0px" });
    io.observe(box);
  } else carregar();

  // setas, barra de progresso e teclado
  const [prev, next] = $$(".reels__nav", box);
  const passo = () => {
    const c = $(".reel", track);
    return c ? c.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 16) : 300;
  };
  const ir = (d) => track.scrollBy({ left: d * passo(), behavior: "smooth" });
  prev.addEventListener("click", () => ir(-1));
  next.addEventListener("click", () => ir(1));
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); ir(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); ir(-1); }
  });
  const atualizar = () => {
    const max = track.scrollWidth - track.clientWidth;
    const vis = track.scrollWidth ? track.clientWidth / track.scrollWidth : 1;
    const p = max > 0 ? track.scrollLeft / max : 1;
    prog.style.width = `${100 * (vis + p * (1 - vis))}%`;
    prev.disabled = track.scrollLeft < 4;
    next.disabled = track.scrollLeft > max - 4;
    box.classList.toggle("is-static", max <= 4);
  };
  track.addEventListener("scroll", atualizar, { passive: true });
  addEventListener("resize", atualizar);
  // o Instagram ajusta a altura dos players depois de carregar
  if ("ResizeObserver" in window) new ResizeObserver(atualizar).observe(track);
  atualizar();
});
