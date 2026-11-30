/* BOOMBAY — Fotos (galeria com filtros e lightbox) */
(window.BB_PAGE_INIT = window.BB_PAGE_INIT || []).push(function fotos() {
  const { $, $$, esc, reduce } = window.BB;
  const A = window.BOOMBAY_ALBUNS;
  const base = "assets/img/galeria/";
  let atual = [];

  A.forEach((a) => (a.fotos = a.fotos.map((f) => (f[3] ? f : [...f, a]))));
  const all = { id: "todos", titulo: "Todos", fotos: A.flatMap((a) => a.fotos) };
  const albuns = [all, ...A];

  $("#filters").innerHTML = albuns.map((a, i) => `<button class="filter" data-album="${a.id}" aria-pressed="${i === 0}">${esc(a.titulo)}<span>${a.fotos.length}</span></button>`).join("");

  function render(id) {
    const a = albuns.find((x) => x.id === id) || all;
    atual = a.fotos;
    $$(".filter").forEach((b) => b.setAttribute("aria-pressed", b.dataset.album === a.id));
    $("#album-meta").textContent = a.id === "todos" ? `${a.fotos.length} fotos de ${A.length} álbuns` : `${a.data} · Fotos: ${a.credito}`;
    $("#masonry").innerHTML = a.fotos.map(([f, w, h, al], i) =>
      `<button class="ph" data-i="${i}" aria-label="Ampliar foto ${i + 1} (${esc(al.titulo)})"><img src="${base}${f}-sm.webp" width="${w}" height="${h}" alt="Boombay ${esc(al.titulo)}" loading="${i < 8 ? "eager" : "lazy"}"></button>`).join("");
    if (window.gsap && !reduce) {
      gsap.from("#masonry .ph", { opacity: 0, y: 60, scale: .96, duration: 1, ease: "expo.out", stagger: .04, clearProps: "transform" });
      $$("#masonry img").forEach((im) => im.complete || im.addEventListener("load", () => ScrollTrigger.refresh(), { once: true }));
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
    try { history.replaceState(null, "", a.id === "todos" ? location.pathname : "#" + a.id); } catch (e) {}
  }
  $("#filters").addEventListener("click", (e) => { const b = e.target.closest(".filter"); if (b) render(b.dataset.album); });

  /* Lightbox */
  const lb = $("#lightbox"), img = $("img", lb), cap = $(".lightbox__cap", lb);
  let idx = 0, lastFocus;
  function show(i) {
    idx = (i + atual.length) % atual.length;
    const [f, , , al] = atual[idx];
    img.src = base + f + ".webp"; img.alt = "Boombay " + al.titulo;
    cap.textContent = `${idx + 1} / ${atual.length} · ${al.titulo} · Fotos: ${al.credito}`;
    const n = atual[(idx + 1) % atual.length]; new Image().src = base + n[0] + ".webp";
  }
  function open(i) { lastFocus = document.activeElement; show(i); lb.classList.add("is-open"); window.lenis && lenis.stop(); document.body.style.overflow = "hidden"; $(".lightbox__close", lb).focus(); }
  function close() { lb.classList.remove("is-open"); window.lenis && lenis.start(); document.body.style.overflow = ""; lastFocus && lastFocus.focus(); }
  $("#masonry").addEventListener("click", (e) => { const p = e.target.closest(".ph"); if (p) open(+p.dataset.i); });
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

  render(location.hash.slice(1) || "todos");
});
