/* =====================================================================
   BOOMBAY — Home
   ===================================================================== */
(window.BB_PAGE_INIT = window.BB_PAGE_INIT || []).push(function home() {
  const C = window.BOOMBAY, { $, $$, esc, waLink, igLink, reduce, fine } = window.BB, I = window.BB_ICONS;
  const hasGsap = !!window.gsap;
  const eventDate = new Date(C.evento.data);

  /* ---------------- Ingressos: botão do hero + bloco de lotes ----------------
     Antes da abertura: contagem regressiva. Na hora da abertura tudo vira "Comprar" sozinho. */
  const V = C.vendas || {}, abre = new Date(V.abertura), link = C.evento.ingressos;
  const antesDaAbertura = () => !isNaN(abre) && Date.now() < abre;
  const reais = (v) => "R$ " + Number(v).toLocaleString("pt-BR", { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 });
  const diaMes = isNaN(abre) ? "" : new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit" }).format(abre);
  const hora = isNaN(abre) ? "" : new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo", hour: "numeric" }).format(abre).replace(/\D/g, "") + "h";
  const comprar = (txt, cls = "btn btn--grad") => `<a class="${cls}" href="${esc(link)}" target="_blank" rel="noopener">${I.ticket}${txt}</a>`;

  function renderIngressos() {
    const aberto = C.vendasAbertas(), antes = antesDaAbertura();
    const hb = $("#hero-ingressos");
    if (aberto) {
      hb.href = link; hb.target = "_blank"; hb.rel = "noopener"; hb.innerHTML = `${I.ticket}Comprar ingresso`;
      $$(".header__cta .btn").forEach((a) => { a.href = link; a.target = "_blank"; a.rel = "noopener"; });
    }
    else { hb.href = "#ingressos"; hb.removeAttribute("target"); hb.innerHTML = `${I.ticket}Garanta seu ingresso`; }

    const box = $("#p-ingressos"); if (!box) return;
    const dia = new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo", weekday: "long" }).format(eventDate);
    $("#tk-info").textContent = `${dia.charAt(0).toUpperCase() + dia.slice(1)}, ${C.evento.dataTexto} · Betim/MG`;
    $("#tk-status").innerHTML = aberto ? "<i></i>Vendas abertas" : antes ? `<i class="espera"></i>Abertura ${esc(diaMes)} · ${esc(hora)}` : `<i class="espera"></i>Ingressos em breve`;
    $("#tk-bar").hidden = !antes;
    if (antes) $("#tk-quando").textContent = V.aberturaTexto ? `Abertura oficial: ${V.aberturaTexto}` : "";

    const lotes = V.lotes || [];
    const ul = $("#tk-lotes");
    ul.classList.toggle("lotes--um", lotes.length === 1);
    ul.innerHTML = lotes.map((l) => {
      let st = l.status;
      const prox = st === "aberto" && !aberto;          // ainda não abriu (ou falta o link)
      const cls = st === "esgotado" ? "lote--off" : st === "breve" ? "lote--soon" : "lote--atual";
      const tag = st === "esgotado" ? `<span class="tag tag--off">Esgotado</span>`
        : st === "breve" ? `<span class="tag tag--soon">Em breve</span>`
        : prox ? `<span class="tag tag--soon">${antes && diaMes ? "Abre " + esc(diaMes) : "Em breve"}</span>`
        : `<span class="tag tag--hot">À venda</span>`;
      return `<article class="lote ${cls}">
          <div class="lote__top"><span class="lote__nome">${esc(l.nome)}</span>${tag}</div>
          ${l.tipo && aberto ? `<p class="lote__tipo">${esc(l.tipo)}</p>` : ""}
          ${aberto && l.preco !== "" && l.preco != null ? `<div class="lote__preco">${reais(l.preco)}${l.taxa ? `<small>${esc(l.taxa)}</small>` : ""}</div>` : ""}
          ${st === "aberto" && aberto ? comprar("Comprar agora") : ""}
        </article>`;
    }).join("");

    // depois da abertura o botão do próprio lote já basta; antes, fica o "Avise-me"
    $("#tk-cta").innerHTML = aberto ? "" : `<p>${I.shield}Venda oficial e segura pela Zig. Desconfie de links de outros sites.</p>`
      + `<a class="btn btn--ghost" href="#novidades">${I.ticket}Avise-me na abertura</a>`;
  }
  renderIngressos();

  // contagem até a abertura das vendas; ao zerar, o bloco vira "Comprar"
  if (antesDaAbertura()) {
    const tk = Object.fromEntries($$("[data-tk]").map((el) => [el.dataset.tk, el]));
    const p2 = (n) => String(n).padStart(2, "0");
    const passo = () => {
      let s = Math.max(0, Math.ceil((abre - Date.now()) / 1000));
      if (!s) { clearInterval(t); renderIngressos(); return; }
      const d = Math.floor(s / 86400); s -= d * 86400;
      const h = Math.floor(s / 3600); s -= h * 3600;
      const m = Math.floor(s / 60); s -= m * 60;
      tk.d.textContent = p2(d); tk.h.textContent = p2(h); tk.m.textContent = p2(m); tk.s.textContent = p2(s);
    };
    const t = setInterval(passo, 1000);
    passo();
  }

  /* ---------------- Data grande do banner: 17 — ABRIL — 2027 ---------------- */
  if (!isNaN(eventDate)) {
    const tz = { timeZone: "America/Sao_Paulo" };
    const parte = (o) => new Intl.DateTimeFormat("pt-BR", { ...tz, ...o }).format(eventDate);
    $(".hd-d").textContent = parte({ day: "2-digit" });
    $(".hd-m").textContent = parte({ month: "long" }).toUpperCase();
    $(".hd-y").textContent = parte({ year: "numeric" });
    $("#hero-date").setAttribute("aria-label", C.evento.dataTexto);
    const dia = parte({ weekday: "long" });
    if (C.evento.horario) $("#hero-when").textContent = dia.charAt(0).toUpperCase() + dia.slice(1) + " · " + C.evento.horario;
  } else $("#hero-date").hidden = true;
  if (!$("#hero-when").textContent) $("#hero-when").remove();
  if (C.evento.tema) $(".hero__info").insertAdjacentHTML("afterbegin", `<strong>${esc(C.evento.tema)}</strong>`);

  /* ---------------- Bloco "em breve" (lineup, aniversariantes, comissários) ---------------- */
  const igUser = "@" + (C.contato.instagram.match(/instagram\.com\/([^/?#]+)/) || [, "boombaybrasil"])[1];
  const soon = (icon, titulo, texto) => `<div class="soon card card--glow">
      <div class="bigicon">${icon}</div>
      <span class="eyebrow">Em breve</span>
      <h3 class="h-md">${titulo}</h3>
      <p>${texto}</p>
      <a class="btn btn--grad" href="${C.contato.instagram}" target="_blank" rel="noopener">${I.ig}Acompanhe ${esc(igUser)}</a>
    </div>`;
  // garante que a data grande nunca passe da largura da tela (meses têm tamanhos diferentes)
  function fitDate() {
    const el = $("#hero-date"); if (el.hidden) return;
    el.style.fontSize = "";
    const avail = el.clientWidth;
    if (avail && el.scrollWidth > avail) el.style.fontSize = (parseFloat(getComputedStyle(el).fontSize) * avail / el.scrollWidth * 0.97) + "px";
  }
  fitDate();
  addEventListener("resize", fitDate);
  if (document.fonts) document.fonts.ready.then(fitDate);

  /* ---------------- Contagem regressiva ---------------- */
  const cd = Object.fromEntries($$("[data-cd]").map((el) => [el.dataset.cd, el]));
  const pad = (n) => String(n).padStart(2, "0");
  function tick() {
    let s = Math.max(0, Math.floor((eventDate - Date.now()) / 1000));
    const d = Math.floor(s / 86400); s -= d * 86400;
    const h = Math.floor(s / 3600); s -= h * 3600;
    const m = Math.floor(s / 60); s -= m * 60;
    cd.d.textContent = d > 99 ? d : pad(d); cd.h.textContent = pad(h); cd.m.textContent = pad(m); cd.s.textContent = pad(s);
  }
  if (!isNaN(eventDate)) { tick(); setInterval(tick, 1000); } else $("#countdown").hidden = true;

  /* ---------------- Animação do hero ---------------- */
  const l1 = $(".hero__title .l1");
  l1.innerHTML = [...l1.textContent].map((c) => `<span class="ch" aria-hidden="true">${c}</span>`).join("");
  if (hasGsap && !reduce) {
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from(".hero__media img", { scale: 1.35, duration: 2.4, ease: "power3.out" }, 0)
      .from(".hero__title .ch", { yPercent: 120, rotate: 12, opacity: 0, duration: 1.4, stagger: .06 }, .2)
      .from(".hero__title .l2 > *", { y: 60, opacity: 0, duration: 1.2, stagger: .12 }, .7)
      .from(".hero__date .hd-d, .hero__date .hd-my", { y: 50, opacity: 0, duration: 1.2, stagger: .1 }, .8)
      .from(".hero__info > *, .hero__actions", { y: 30, opacity: 0, duration: 1, stagger: .07 }, 1)
      .from(".countdown > div", { y: 40, opacity: 0, duration: 1, stagger: .08 }, 1.1);

    // Ao rolar: a foto aproxima, o título abre e o conteúdo sobe
    const st = { trigger: ".hero", start: "top top", end: "bottom top", scrub: true };
    gsap.to(".hero__media img", { scale: 1.25, yPercent: 8, ease: "none", scrollTrigger: st });
    gsap.to(".hero__title .l1", { scale: .9, transformOrigin: "0% 100%", ease: "none", scrollTrigger: st });
    gsap.to(".hero__in", { yPercent: -18, opacity: 0, ease: "none", scrollTrigger: { ...st, start: "30% top" } });
    gsap.to(".hero__glow1", { x: "30vw", ease: "none", scrollTrigger: st });
  }

  /* ---------------- Abas ---------------- */
  const tabs = $$(".tab"), pill = $(".tabs__pill"), tablist = $(".tabs");
  const opened = new Set();
  function movePill(btn) { pill.style.width = btn.offsetWidth + "px"; pill.style.transform = `translateX(${btn.offsetLeft}px)`; }
  function openTab(name, focus) {
    const btn = tabs.find((t) => t.dataset.tab === name) || tabs[0];
    tabs.forEach((t) => {
      const on = t === btn;
      t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1;
      $("#" + t.getAttribute("aria-controls")).hidden = !on;
    });
    movePill(btn);
    // centraliza a aba na barra (só na horizontal, sem rolar a página)
    tablist.scrollTo({ left: btn.offsetLeft - (tablist.clientWidth - btn.offsetWidth) / 2, behavior: "smooth" });
    if (focus) btn.focus();
    onPanel(btn.dataset.tab);
    if (window.ScrollTrigger) requestAnimationFrame(() => ScrollTrigger.refresh());
  }
  tabs.forEach((t) => t.addEventListener("click", () => openTab(t.dataset.tab)));
  tablist.addEventListener("keydown", (e) => {
    const i = tabs.indexOf(document.activeElement); if (i < 0) return;
    let n = null;
    if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
    if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
    if (e.key === "Home") n = 0; if (e.key === "End") n = tabs.length - 1;
    if (n !== null) { e.preventDefault(); openTab(tabs[n].dataset.tab, true); }
  });
  const pillNaAtual = () => movePill(tabs.find((t) => t.getAttribute("aria-selected") === "true"));
  addEventListener("resize", pillNaAtual);
  if (document.fonts) document.fonts.ready.then(pillNaAtual);   // a fonte muda a largura da aba
  $$("[data-open-tab]").forEach((a) => a.addEventListener("click", () => openTab(a.dataset.openTab)));

  function onPanel(name) {
    if (name === "lineup") requestAnimationFrame(fitArtists);
    if (name === "info" && !opened.has("info")) {
      $("#map").innerHTML = `<iframe loading="lazy" title="Mapa: ${esc(C.evento.local)}" src="https://www.google.com/maps?q=${encodeURIComponent(C.evento.mapaBusca)}&output=embed"></iframe>`;
    }
    if (name === "lineup" && hasGsap && !reduce && opened.size && $("#lineup-list .artist")) {
      gsap.from("#lineup-list .artist", { y: 40, opacity: 0, duration: .9, ease: "expo.out", stagger: .03 });
    }
    opened.add(name);
  }

  /* ---------------- Lineup ---------------- */
  let fitArtists = () => {};
  if (!C.lineup.anunciado) {
    $("#p-lineup").innerHTML = soon(I.star, `Lineup <span class="grad-text">em breve</span>`,
      `Os artistas da Boombay ${esc(C.evento.edicao)} serão revelados no nosso Instagram. Siga e ative as notificações para saber primeiro.`);
  } else {
  const lu = $("#lineup-list");
  const rows = [1, 2, 3].map((n) => C.lineup.artistas.filter((a) => a.destaque === n)).filter((r) => r.length);
  lu.innerHTML = rows.map((r) => `<div class="lineup__row lineup__row--${r[0].destaque}">${r.map((a) =>
    `<span class="artist" ${a.foto ? `data-foto="${esc(a.foto)}"` : ""}>${esc(a.nome)}${a.pais ? `<sup>${esc(a.pais)}</sup>` : ""}</span>`).join("")}</div>`).join("")
    + `<p class="lineup__note">Lineup sujeito a alterações. Novos artistas serão anunciados no <a href="${C.contato.instagram}" target="_blank" rel="noopener" style="color:var(--gold)">@boombaybrasil</a>.</p>`;
  // nomes longos encolhem só o necessário para caber na largura (importante no celular)
  fitArtists = () => {
    const max = lu.clientWidth;
    $$(".artist", lu).forEach((a) => {
      a.style.fontSize = "";
      const w = a.scrollWidth;
      if (max && w > max) a.style.fontSize = (max / w * 0.97).toFixed(3) + "em";
    });
  };
  fitArtists();
  addEventListener("resize", fitArtists);
  if (document.fonts) document.fonts.ready.then(fitArtists);
  if (hasGsap && !reduce) {
    $$(".lineup__row", lu).forEach((row, i) => {
      gsap.from($$(".artist", row), {
        yPercent: 80, opacity: 0, rotateX: -60, transformOrigin: "50% 100%", duration: 1.2, ease: "expo.out", stagger: .07,
        scrollTrigger: { trigger: row, start: "top 88%" },
      });
    });
  }
  // Foto que segue o cursor ao passar sobre o artista
  if (fine) {
    const fl = $(".lineup__float"), img = $("img", fl);
    const qx = hasGsap ? gsap.quickTo(fl, "x", { duration: .5, ease: "power3" }) : (v) => (fl.style.left = v + "px");
    const qy = hasGsap ? gsap.quickTo(fl, "y", { duration: .5, ease: "power3" }) : (v) => (fl.style.top = v + "px");
    lu.addEventListener("pointermove", (e) => {
      const a = e.target.closest(".artist[data-foto]");
      qx(e.clientX + 24); qy(e.clientY - 140);
      if (a) { if (img.getAttribute("src") !== a.dataset.foto) img.src = a.dataset.foto; fl.classList.add("is-on"); }
      else fl.classList.remove("is-on");
    });
    lu.addEventListener("pointerleave", () => fl.classList.remove("is-on"));
  }
  }

  /* ---------------- Aniversariantes ---------------- */
  if (!C.aniversario.cadastroAberto) {
    $("#p-aniversario").innerHTML = soon(I.cake, `Cadastro de aniversariantes <span class="grad-text">em breve</span>`,
      `Faz aniversário perto da festa? O cadastro abre em breve. Fique de olho no nosso Instagram para não perder a data.`);
  }
  // validação da data de nascimento
  window.BB.checks.aniversario = (v) => {
    if (!v || isNaN(eventDate)) return "";
    const nasc = new Date(v + "T12:00:00");
    if (isNaN(nasc)) return "Data inválida";
    let idade = eventDate.getFullYear() - nasc.getFullYear();
    const aniv = new Date(eventDate.getFullYear(), nasc.getMonth(), nasc.getDate(), 12);
    if (aniv > eventDate) idade--;
    if (idade < 18) return "Evento exclusivo para maiores de 18 anos";
    const dias = [-1, 0, 1].map((k) => Math.abs((new Date(eventDate.getFullYear() + k, nasc.getMonth(), nasc.getDate(), 12) - eventDate) / 864e5));
    if (Math.min(...dias) > C.aniversario.janelaDias) return `Seu aniversário precisa ser até ${C.aniversario.janelaDias} dias da festa (${C.evento.dataTexto})`;
    return "";
  };

  /* ---------------- Excursões ---------------- */
  const norm = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
  const actions = (p, msg) => `<div class="item__actions">
      <a class="icon-btn" ${p.whatsapp ? `href="${waLink(p.whatsapp, msg)}" target="_blank" rel="noopener"` : 'aria-disabled="true"'} aria-label="WhatsApp de ${esc(p.responsavel || p.nome)}">${I.wa}</a>
      <a class="icon-btn" ${p.instagram ? `href="${igLink(p.instagram)}" target="_blank" rel="noopener"` : 'aria-disabled="true"'} aria-label="Instagram de ${esc(p.responsavel || p.nome)}">${I.ig}</a>
    </div>`;
  function renderExc(q = "") {
    const list = C.excursoes.filter((e) => !q || norm(`${e.cidade} ${e.uf} ${e.responsavel}`).includes(norm(q)));
    $("#exc-list").innerHTML = list.length ? list.map((e) => `<div class="item">
        <span class="item__badge">${esc(e.uf)}</span>
        <div><div class="item__name">${esc(e.cidade)}</div><div class="item__meta">${esc(e.responsavel)}</div></div>
        ${actions(e, `Olá! Vi no site da Boombay a excursão de ${e.cidade} para a Boombay ${C.evento.edicao}.`)}
      </div>`).join("") : `<div class="empty">Ainda não há excursão autorizada saindo de “${esc(q)}”.<br>Que tal organizar uma? Use o formulário ao lado.</div>`;
  }
  if (C.excursoes.length) {
    renderExc();
    $("#exc-busca").addEventListener("input", (e) => renderExc(e.target.value));
  } else {
    const g = $("#p-excursoes .grid-2");
    g.firstElementChild.remove();
    g.classList.add("grid-solo");
    $("#p-excursoes h3").textContent = "Cadastro de excursões aberto";
  }

  /* ---------------- Comissários (com verificação) ---------------- */
  const igs = (c) => [].concat(c.instagram || []).filter(Boolean);
  function renderCom(q = "") {
    const nq = norm(q).replace(/^@/, "");
    const list = C.comissarios.filter((c) => !nq || norm(`${c.nome} ${igs(c).join(" ")}`).includes(nq))
      .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR", { sensitivity: "base" }));   // ordem alfabética
    $("#com-list").innerHTML = list.length ? list.map((c) => `<div class="item">
        <span class="item__badge">${esc(c.nome.split(" ").map((p) => p[0]).slice(0, 2).join(""))}</span>
        <div><div class="item__name">${esc(c.nome)}<span class="verified" title="Comissário autorizado">${I.check}</span></div>
        <div class="item__meta">${igs(c).map((u) => `<a href="${igLink(u)}" target="_blank" rel="noopener">@${esc(u)}</a>`).join(" · ")}</div></div>
        ${actions({ ...c, instagram: igs(c)[0] }, `Olá! Vi seu nome na lista de comissários da Boombay ${C.evento.edicao}. Quero comprar ingresso.`)}
      </div>`).join("") : "";
    const box = $("#com-verify");
    box.className = "verify-result";
    if (nq.length >= 3) {
      const exact = C.comissarios.find((c) => igs(c).some((u) => norm(u) === nq) || norm(c.nome) === nq);
      if (exact) { box.classList.add("is-ok"); box.innerHTML = `<b>✓ Comissário autorizado.</b> ${esc(exact.nome)}${igs(exact).length ? " (" + igs(exact).map((u) => "@" + esc(u)).join(", ") + ")" : ""} faz parte da lista oficial.`; }
      else if (!list.length) { box.classList.add("is-bad"); box.innerHTML = `<b>Não encontrado na lista oficial.</b> Não compre com “${esc(q)}”. Em caso de dúvida, chame a produção pelo <a href="${C.contato.instagram}" target="_blank" rel="noopener" style="text-decoration:underline">Instagram</a>.`; }
    }
  }
  if (C.comissarios.length) {
    renderCom();
    $("#com-busca").addEventListener("input", (e) => renderCom(e.target.value));
  } else {
    $("#p-comissarios .grid-2").firstElementChild.outerHTML = soon(I.shield, `Lista de comissários <span class="grad-text">em breve</span>`,
      `A lista oficial de comissários autorizados será publicada aqui. Até lá, compre só pelos canais oficiais da Boombay e desconfie de vendas fora deles.`);
  }

  /* ---------------- FAQ ---------------- */
  $("#faq").innerHTML = C.faq.map((f, i) => `<details ${i === 0 ? "open" : ""}><summary>${esc(f.p)}</summary><p>${esc(f.r)}</p></details>`).join("");

  /* ---------------- Feel the vibe ---------------- */
  const vibeFotos = [
    ["g17_10", "17 Anos · Interestelar"], ["r17_07", "Revista Tribus"], ["g16_01", "16 Anos · Dubai"], ["g17_11", "17 Anos"],
    ["g16_09", "16 Anos · Dubai"], ["g17_22", "17 Anos"], ["r17_04", "Revista Tribus"], ["g16_14", "16 Anos · Dubai"], ["g17_19", "17 Anos"], ["g17_01", "Vista aérea"],
  ];
  $("#vibe-track").innerHTML = vibeFotos.map(([f, cap]) => `<figure class="vibe__card" style="margin:0"><img src="assets/img/galeria/${f}.webp" alt="Boombay: ${esc(cap)}" loading="lazy"><figcaption>${esc(cap)}</figcaption></figure>`).join("")
    + `<div class="vibe__card vibe__card--text"><b>Reviva<br>cada<br>minuto</b><a class="btn" href="fotos.html">Abrir galeria</a></div>`;
  const desktop = matchMedia("(min-width: 901px)").matches;
  if (hasGsap && !reduce && desktop) {
    const track = $("#vibe-track");
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    const tween = gsap.to(track, {
      x: () => -dist(), ease: "none",
      scrollTrigger: { trigger: "#vibe", start: "top top", end: () => "+=" + dist(), pin: ".vibe__pin", scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 },
    });
    $$(".vibe__card img", track).forEach((img) => {
      gsap.fromTo(img, { xPercent: -6 }, { xPercent: 6, ease: "none", scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
    });
    $$(".vibe__card", track).forEach((card, i) => {
      gsap.from(card, { rotate: i % 2 ? 4 : -4, y: i % 2 ? 60 : -40, ease: "none", scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "center center", scrub: true } });
    });
    // garante medidas corretas depois que as fotos carregarem
    $$("img", track).forEach((im) => im.complete || im.addEventListener("load", () => ScrollTrigger.refresh(), { once: true }));
  }

  /* ---------------- Números ---------------- */
  const stats = [];
  if (C.historia.publico) stats.push({ n: C.historia.publico, label: "Público presente" });
  if (C.historia.seguidores) stats.push({ n: C.historia.seguidores, label: "Seguidores nas redes sociais" });
  const fmtN = (n) => n.toLocaleString("pt-BR") + "+";
  $("#stats").innerHTML = stats.map((s) => `<div class="stat"><b data-count="${s.n}" data-suffix="+">${fmtN(s.n)}</b><span>${s.label}</span></div>`).join("");
  const redes = [
    ["instagram", "Instagram", I.ig], ["facebook", "Facebook", I.fb], ["youtube", "YouTube", I.yt],
  ].filter(([k]) => C.contato[k]);
  $("#social-links").innerHTML = redes.map(([k, nome, ic]) =>
    `<a href="${esc(C.contato[k])}" target="_blank" rel="noopener" aria-label="Boombay no ${nome}">${ic}<b>${nome}</b></a>`).join("");

  /* ---------------- Edições ---------------- */
  $("#timeline").innerHTML = C.edicoes.map((e, i) => `<a class="edition" href="eventos.html#edicao-${i}">
      <img src="${esc(e.img)}" alt="${esc(e.titulo)}" loading="lazy">
      <div class="edition__body"><span class="edition__n">${esc(e.anos)} · ${esc(e.data)}</span><h3>${esc(e.titulo)}</h3><p>${esc(e.texto)}</p></div>
    </a>`).join("");

  /* ---------------- Aftermovie ---------------- */
  const ytCard = (x, cls = "") => `<button class="yt ${cls}" data-id="${esc(x.id)}" aria-label="Assistir: ${esc(x.titulo)}"><span class="yt__cap"><b>${esc(x.titulo)}</b><span>${esc(x.sub || "")}</span></span></button>`;
  const v = C.videos.find((x) => x.destaque) || C.videos[0];
  if (v) $("#aftermovie").innerHTML = ytCard(v);
  $("#aftermovie-more").innerHTML = C.videos.filter((x) => x !== v).map((x) => ytCard(x, "yt--sm")).join("");

  /* ---------------- Aba inicial (via link do rodapé ou #hash) ---------------- */
  let first = "ingressos";
  try { first = sessionStorage.getItem("bb-tab") || first; sessionStorage.removeItem("bb-tab"); } catch (e) {}
  const h = location.hash.replace("#", "");
  if (tabs.some((t) => t.dataset.tab === h)) first = h;
  openTab(first);
  if (first !== "ingressos" || h === "proxima" || h === "ingressos") setTimeout(() => window.lenis ? lenis.scrollTo("#proxima", { offset: -80, immediate: true }) : $("#proxima").scrollIntoView(), 50);
  addEventListener("hashchange", () => {
    const k = location.hash.slice(1);
    if (tabs.some((t) => t.dataset.tab === k)) { openTab(k); window.lenis ? lenis.scrollTo("#proxima", { offset: -80 }) : $("#proxima").scrollIntoView({ behavior: "smooth" }); }
  });
});
