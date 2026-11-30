/* BOOMBAY — Vídeos */
(window.BB_PAGE_INIT = window.BB_PAGE_INIT || []).push(function videos() {
  const C = window.BOOMBAY, { $, esc } = window.BB;
  const card = (v) => `<button class="yt" data-id="${esc(v.id)}" aria-label="Assistir: ${esc(v.titulo)}"><span class="yt__cap"><b>${esc(v.titulo)}</b><span>${esc(v.sub || "")}</span></span></button>`;
  const main = C.videos.find((v) => v.destaque) || C.videos[0];
  $("#video-main").innerHTML = main ? card(main) : "";
  $("#video-grid").innerHTML = C.videos.filter((v) => v !== main).map(card).join("");
  $("#ig-cta").href = C.contato.instagram;
});
