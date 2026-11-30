/* BOOMBAY — Eventos */
(window.BB_PAGE_INIT = window.BB_PAGE_INIT || []).push(function eventos() {
  const C = window.BOOMBAY, { $, esc } = window.BB, I = window.BB_ICONS;
  const E = C.evento, d = new Date(E.data);
  const meses = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  const ok = !isNaN(d);
  $("#next-event").innerHTML = `
    <div class="next-event__media"><img src="assets/img/edicoes/hero1.webp" alt="DJs no palco da Boombay" loading="lazy"></div>
    <div class="next-event__body">
      <span class="chip" style="justify-self:start"><span class="dot"></span>Próxima edição</span>
      <div class="next-event__date">
        <span class="d">${ok ? String(d.getDate()).padStart(2, "0") : "??"}</span>
        <span class="m">${ok ? meses[d.getMonth()] + " " + d.getFullYear() : "Data em breve"}<small>${esc(E.horario)}</small></span>
      </div>
      <h2 class="h-md">Boombay ${esc(E.edicao)}<br><span class="grad-text">${esc(E.tema)}</span></h2>
      <p class="lead" style="margin:0">${esc(E.chamada)} ${esc(E.local)}, ${esc(E.endereco)}.</p>
      <div class="hero__actions" style="margin-top:6px">
        ${E.ingressos ? `<a class="btn btn--grad" href="${esc(E.ingressos)}" target="_blank" rel="noopener">${I.ticket}Comprar ingresso</a>` : `<a class="btn btn--grad" href="index.html#novidades">${I.ticket}Avise-me dos ingressos</a>`}
        <a class="btn btn--ghost" href="index.html#lineup">Ver lineup</a>
      </div>
    </div>`;

  $("#past").innerHTML = C.edicoes.map((e, i) => `
    <article class="past__item" id="edicao-${i}">
      <div class="past__media reveal">
        <img src="${esc(e.img)}" alt="${esc(e.titulo)}" loading="lazy" data-speed="-0.12">
        ${e.poster ? `<div class="past__poster"><img src="${esc(e.poster)}" alt="Arte da edição ${esc(e.titulo)}" loading="lazy"></div>` : ""}
      </div>
      <div class="past__body">
        <div class="past__n" aria-hidden="true">${esc(e.anos.split(" ")[0])}</div>
        <span class="chip">${esc(e.data)} · Betim, MG</span>
        <h3 data-split>${esc(e.titulo)}</h3>
        <p class="reveal">${esc(e.texto)}</p>
        <div class="hero__actions reveal">
          ${e.album ? `<a class="btn btn--sm" href="fotos.html#${esc(e.album)}">Ver fotos</a>` : ""}
          ${e.video ? `<a class="btn btn--ghost btn--sm" href="videos.html">Ver aftermovie</a>` : ""}
        </div>
      </div>
    </article>`).join("");
});
