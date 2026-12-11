/* =====================================================================
   BOOMBAY — base comum a todas as páginas
   (header, menu, footer, rolagem suave, animações, formulários)
   ===================================================================== */
(() => {
  const C = window.BOOMBAY;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer: fine)").matches;
  document.documentElement.classList.add("js");

  /* ---------------- Ícones ---------------- */
  const I = {
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.3V10H7v4h3v8h4v-8h3l1-4h-4V8.5c0-.3.2-.5.5-.5z"/></svg>',
    tt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3c.4 2.2 1.8 3.7 4 3.9v3.3c-1.5 0-2.9-.4-4-1.1v6.4A6.5 6.5 0 1 1 10 9v3.4a3.2 3.2 0 1 0 3.2 3.2V3h3.4z"/></svg>',
    yt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.8 15.1V8.9l5.8 3.1-5.8 3.1z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.8 3h3.3l-7.2 8.2L22.4 21h-6.6l-5.2-6.8L4.6 21H1.3l7.7-8.8L1 3h6.8l4.7 6.2L17.8 3zm-1.2 16h1.8L7.5 4.9H5.6L16.6 19z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>',
    ticket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 9V6a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a3 3 0 0 0 0 6v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a3 3 0 0 0 0-6z"/><path d="M14 5v2M14 11v2M14 17v2"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5A1 1 0 0 0 7 4.5z"/></svg>',
    star: '<svg class="star" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1l2.6 2.2 3.4-.4.9 3.3 3 1.7-1.2 3.2 1.2 3.2-3 1.7-.9 3.3-3.4-.4L12 23l-2.6-2.2-3.4.4-.9-3.3-3-1.7L3.3 13 2.1 9.8l3-1.7.9-3.3 3.4.4L12 1zm-1.3 14.6l6-6-1.4-1.4-4.6 4.6-2.3-2.3-1.4 1.4 3.7 3.7z"/></svg>',
    cake: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V12a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9M2 21h20M4 15c1.3 1 2.7 1 4 0s2.7-1 4 0 2.7 1 4 0 2.7-1 4 0M12 10V7M12 4.5c.8-.8.8-1.7 0-2.5-.8.8-.8 1.7 0 2.5z"/></svg>',
    bus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 18v3M16 18v3"/><circle cx="8" cy="14.5" r=".8" fill="currentColor"/><circle cx="16" cy="14.5" r=".8" fill="currentColor"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l10 18H2L12 3z"/><path d="M12 10v5M12 18h.01"/></svg>',
  };
  window.BB_ICONS = I;

  /* ---------------- Utilidades ---------------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const onlyDigits = (s) => String(s || "").replace(/\D/g, "");
  const waLink = (num, msg = "") => (onlyDigits(num) ? `https://wa.me/${onlyDigits(num)}${msg ? "?text=" + encodeURIComponent(msg) : ""}` : "");
  const igLink = (u) => (u ? `https://instagram.com/${String(u).replace(/^@/, "")}` : "");

  let toastT;
  function toast(msg) {
    let t = $(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("is-on");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("is-on"), 4200);
  }

  /* ---------------- Header, menu mobile e footer ---------------- */
  const page = document.body.dataset.page || "home";
  const links = [["home", "index.html", "Home"], ["fotos", "fotos.html", "Fotos"], ["videos", "videos.html", "Vídeos"], ["eventos", "eventos.html", "Eventos"]];
  const cur = (k) => (k === page ? ' aria-current="page"' : "");
  const socials = `<div class="socials">
      <a href="${C.contato.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${I.ig}</a>
      <a href="${C.contato.tiktok}" target="_blank" rel="noopener" aria-label="TikTok">${I.tt}</a>
      <a href="${C.contato.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${I.fb}</a>
      <a href="${C.contato.youtube}" target="_blank" rel="noopener" aria-label="YouTube">${I.yt}</a>
      <a href="${C.contato.x}" target="_blank" rel="noopener" aria-label="X (Twitter)">${I.x}</a>
    </div>`;
  const ticketHref = C.evento.ingressos || "index.html#proxima";
  const ticketLabel = C.evento.ingressos ? "Ingressos" : "Próxima edição";

  document.body.insertAdjacentHTML("afterbegin", `
    <canvas id="stars" aria-hidden="true"></canvas>
    <div class="cursor" aria-hidden="true"><div class="cursor__dot"></div><div class="cursor__ring"></div></div>
    <header class="header">
      <div class="wrap header__in">
        <a class="header__logo" href="index.html" aria-label="Boombay — início"><img src="assets/img/logo.webp" alt="Boombay" width="1200" height="455"></a>
        <nav class="nav" aria-label="Principal">${links.map(([k, h, t]) => `<a href="${h}"${cur(k)}>${t}</a>`).join("")}</nav>
        <div class="header__cta">
          <a class="btn btn--grad btn--sm" data-magnetic href="${ticketHref}" ${C.evento.ingressos ? 'target="_blank" rel="noopener"' : ""}>${I.ticket}${ticketLabel}</a>
          <button class="burger" aria-label="Abrir menu" aria-expanded="false" aria-controls="mobile-menu"><span></span><span></span></button>
        </div>
      </div>
    </header>
    <div class="mobile-menu" id="mobile-menu" aria-hidden="true">
      ${links.map(([k, h, t]) => `<a class="mm-link" href="${h}"${cur(k)}>${t}</a>`).join("")}
      <a class="btn btn--grad" style="margin-top:32px;align-self:flex-start" href="${ticketHref}">${I.ticket}${ticketLabel}</a>
      ${socials}
    </div>`);

  document.body.insertAdjacentHTML("beforeend", `
    <footer class="footer">
      <div class="wrap">
        <p class="footer__big" aria-hidden="true" data-fit data-fit-ls="-0.06em">Boombay</p>
        <div class="footer__grid">
          <div>
            <h4>Boombay Brasil</h4>
            <p>Desde ${C.historia.desde} levando felicidade, psytrance e entretenimento para o público mineiro. ${esc(C.evento.local)}, ${esc(C.evento.endereco)}.</p>
            <div style="margin-top:20px">${socials}</div>
          </div>
          <div>
            <h4>Navegue</h4>
            <ul>${links.map(([, h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul>
          </div>
          <div>
            <h4>Próxima edição</h4>
            <ul>
              <li><a href="index.html#lineup" data-tab-link="lineup">Lineup</a></li>
              <li><a href="index.html#aniversario" data-tab-link="aniversario">Aniversariantes</a></li>
              <li><a href="index.html#excursoes" data-tab-link="excursoes">Excursões</a></li>
              <li><a href="index.html#comissarios" data-tab-link="comissarios">Comissários autorizados</a></li>
            </ul>
          </div>
        </div>
        <div class="footer__bottom">
          <span>© ${new Date().getFullYear()} Boombay Brasil. Todos os direitos reservados.</span>
          <span>${esc(C.evento.classificacao)}</span>
        </div>
      </div>
    </footer>`);

  // Menu mobile
  const burger = $(".burger"), mm = $("#mobile-menu");
  burger.addEventListener("click", () => {
    const open = !document.body.classList.contains("menu-open");
    document.body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", open); mm.setAttribute("aria-hidden", !open);
    burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    if (window.lenis) open ? lenis.stop() : lenis.start();
  });
  $$(".mobile-menu a").forEach((a) => a.addEventListener("click", () => { if (document.body.classList.contains("menu-open")) burger.click(); }));

  // Links do footer que abrem uma aba específica
  $$("[data-tab-link]").forEach((a) => a.addEventListener("click", () => { try { sessionStorage.setItem("bb-tab", a.dataset.tabLink); } catch (e) {} }));

  /* ---------------- Rolagem suave (Lenis) + GSAP ---------------- */
  const hasGsap = !!window.gsap;
  if (hasGsap) gsap.registerPlugin(ScrollTrigger);
  if (!reduce && window.Lenis) {
    window.lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 1 });
    if (hasGsap) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
    // âncoras internas com rolagem suave
    $$('a[href^="#"], a[href^="index.html#"]').forEach((a) => a.addEventListener("click", (e) => {
      const hash = a.getAttribute("href").split("#")[1];
      const el = hash && document.getElementById(hash);
      if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: -80 }); }
    }));
  }

  // Velocidade de rolagem (usada pelas estrelas e pelo marquee)
  window.BB = { velocity: 0, esc, waLink, igLink, onlyDigits, toast, reduce, fine, $, $$ };
  let lastY = scrollY;
  const header = $(".header");
  function onScroll() {
    const y = scrollY, d = y - lastY;
    header.classList.toggle("is-scrolled", y > 40);
    if (y > 300 && d > 4 && !document.body.classList.contains("menu-open")) header.classList.add("is-hidden");
    else if (d < -4 || y < 300) header.classList.remove("is-hidden");
    lastY = y;
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  if (window.lenis) lenis.on("scroll", (l) => { window.BB.velocity = l.velocity; });
  else addEventListener("scroll", () => { window.BB.velocity = (scrollY - (window._py || scrollY)); window._py = scrollY; }, { passive: true });

  /* ---------------- Fundo de estrelas (calmo, com brilho suave) ----------------
     Ajuste em config.js → fundo: { estrelas, velocidade, reacaoRolagem } */
  (function stars() {
    const cv = $("#stars"); if (!cv) return;
    const F = Object.assign({ estrelas: 140, velocidade: 0.12, reacaoRolagem: 0.15 }, C.fundo || {});
    if (!F.estrelas) { cv.remove(); return; }
    const ctx = cv.getContext("2d");
    let w, h, dpr, list = [];
    const N = Math.round(innerWidth < 700 ? F.estrelas * 0.55 : F.estrelas);
    const palette = ["255,255,255", "255,194,26", "46,242,226", "255,61,203"];
    function resize() {
      dpr = Math.min(devicePixelRatio || 1, 1.5);
      w = cv.width = innerWidth * dpr; h = cv.height = innerHeight * dpr;
      cv.style.width = innerWidth + "px"; cv.style.height = innerHeight + "px";
    }
    const mk = (z) => ({
      x: (Math.random() - .5) * w * 1.6, y: (Math.random() - .5) * h * 1.6, z: z ?? Math.random() * w,
      c: palette[Math.random() < .9 ? 0 : 1 + (Math.random() * 3 | 0)],
      r: .5 + Math.random() * 1.1, a: .25 + Math.random() * .5, tw: Math.random() * 6.28, ts: .6 + Math.random() * 1.6,
    });
    resize(); for (let i = 0; i < N; i++) list.push(mk());
    addEventListener("resize", resize);
    let speed = F.velocidade, running = true, t0 = performance.now();
    document.addEventListener("visibilitychange", () => { running = !document.hidden; if (running) requestAnimationFrame(tick); });
    function tick(now) {
      if (!running) return;
      const t = (now - t0) / 1000;
      const boost = reduce ? 0 : Math.min(Math.abs(window.BB.velocity) * F.reacaoRolagem, 1.5);
      speed += ((reduce ? F.velocidade * .3 : F.velocidade + boost) - speed) * 0.04;
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2;
      for (const s of list) {
        s.z -= speed * dpr;
        if (s.z < 20) { Object.assign(s, mk(w)); continue; }
        const k = 160 / s.z, x = s.x * k + cx, y = s.y * k + cy;
        if (x < -10 || x > w + 10 || y < -10 || y > h + 10) { Object.assign(s, mk(w)); continue; }
        const near = 1 - s.z / w;                                   // 0 longe → 1 perto
        const twinkle = .65 + .35 * Math.sin(t * s.ts + s.tw);      // pisca devagar
        const alpha = Math.min(.85, s.a * (.35 + near) * twinkle);
        ctx.fillStyle = `rgba(${s.c},${alpha})`;
        ctx.beginPath(); ctx.arc(x, y, s.r * dpr * (.6 + near * .8), 0, 6.283); ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  })();

  /* ---------------- Cursor e botões magnéticos ---------------- */
  if (fine && !reduce && hasGsap) {
    const dot = $(".cursor__dot"), ring = $(".cursor__ring"), cur = $(".cursor");
    const xd = gsap.quickTo(dot, "x", { duration: .1 }), yd = gsap.quickTo(dot, "y", { duration: .1 });
    const xr = gsap.quickTo(ring, "x", { duration: .45, ease: "power3" }), yr = gsap.quickTo(ring, "y", { duration: .45, ease: "power3" });
    addEventListener("pointermove", (e) => { cur.classList.add("is-on"); xd(e.clientX); yd(e.clientY); xr(e.clientX); yr(e.clientY); });
    document.addEventListener("pointerleave", () => cur.classList.remove("is-on"));
    document.addEventListener("pointerover", (e) => cur.classList.toggle("is-hover", !!e.target.closest("a, button, .ph, .yt, .artist, summary, label.consent")));
    $$("[data-magnetic]").forEach((el) => {
      const qx = gsap.quickTo(el, "x", { duration: .6, ease: "elastic.out(1,.4)" }), qy = gsap.quickTo(el, "y", { duration: .6, ease: "elastic.out(1,.4)" });
      el.addEventListener("pointermove", (e) => { const r = el.getBoundingClientRect(); qx((e.clientX - r.left - r.width / 2) * .35); qy((e.clientY - r.top - r.height / 2) * .45); });
      el.addEventListener("pointerleave", () => { qx(0); qy(0); });
    });
  }

  /* ---------------- Texto que se encaixa na largura (data-fit) ----------------
     Mede o texto e define o tamanho da fonte para caber exatamente no espaço
     disponível. data-fit-max="220" limita o tamanho máximo em px e
     data-fit-vh="0.26" limita pela altura da tela. */
  const probe = document.createElement("span");
  Object.assign(probe.style, { position: "absolute", visibility: "hidden", whiteSpace: "nowrap", left: "-9999px", top: "0", fontSize: "100px" });
  probe.setAttribute("aria-hidden", "true");
  function fitText() {
    if (!probe.isConnected) document.body.appendChild(probe);
    $$("[data-fit]").forEach((el) => {
      const cs = getComputedStyle(el);
      probe.textContent = el.textContent;
      // espaçamento real do elemento, convertido para "em" (vale em qualquer tamanho)
      const lsEm = (parseFloat(cs.letterSpacing) || 0) / parseFloat(cs.fontSize);
      Object.assign(probe.style, { fontFamily: cs.fontFamily, fontWeight: cs.fontWeight, textTransform: cs.textTransform, letterSpacing: el.dataset.fitLs || lsEm + "em" });
      const ratio = probe.getBoundingClientRect().width / 100;
      const avail = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      if (!ratio || !avail) return;
      let size = (avail * 0.965) / ratio;
      if (el.dataset.fitMax) size = Math.min(size, +el.dataset.fitMax);
      if (el.dataset.fitVh) size = Math.min(size, innerHeight * +el.dataset.fitVh);
      el.style.fontSize = Math.max(24, Math.floor(size)) + "px";
    });
  }
  window.BB.fitText = fitText;

  /* ---------------- Split de palavras ---------------- */
  function split(el) {
    if (el.dataset.splitDone) return;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(" "));
            else { const w = document.createElement("span"); w.className = "w"; w.innerHTML = `<span>${esc(part)}</span>`; frag.appendChild(w); }
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !n.classList.contains("w")) walk(n);
      });
    };
    walk(el); el.classList.add("split"); el.dataset.splitDone = 1;
  }
  window.BB.split = split;

  /* ---------------- Animações de entrada / scroll ---------------- */
  function initAnimations() {
    if (!hasGsap || reduce) { $$(".reveal").forEach((el) => (el.style.opacity = 1)); return; }

    $$("[data-split]").forEach((el) => {
      split(el);
      gsap.from($$(".w > span", el), {
        yPercent: 110, rotate: 4, duration: 1.1, ease: "expo.out", stagger: .06,
        scrollTrigger: { trigger: el, start: "top 88%" },
      });
    });

    $$(".reveal").forEach((el) => {
      gsap.to(el, { opacity: 1, y: 0, duration: 1.1, ease: "expo.out", delay: +(el.dataset.delay || 0), scrollTrigger: { trigger: el, start: "top 90%" } });
    });

    $$("[data-stagger]").forEach((wrap) => {
      gsap.from(wrap.children, { opacity: 0, y: 50, duration: 1, ease: "expo.out", stagger: .08, scrollTrigger: { trigger: wrap, start: "top 85%" } });
    });

    // Parallax: data-speed="-0.2" (negativo sobe mais devagar)
    $$("[data-speed]").forEach((el) => {
      gsap.fromTo(el, { yPercent: -50 * +el.dataset.speed }, {
        yPercent: 50 * +el.dataset.speed, ease: "none",
        scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
      });
    });

    // Imagens que dão zoom-out ao entrar
    $$("[data-zoom]").forEach((el) => {
      gsap.fromTo(el, { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    });

    // Contadores
    $$("[data-count]").forEach((el) => {
      const end = +el.dataset.count, o = { v: +(el.dataset.from || 0) };
      const fmt = (n) => (el.hasAttribute("data-raw") ? String(Math.round(n)) : Math.round(n).toLocaleString("pt-BR")) + (el.dataset.suffix || "");
      el.textContent = fmt(o.v);
      gsap.to(o, { v: end, duration: 2.2, ease: "power3.out", onUpdate: () => (el.textContent = fmt(o.v)), scrollTrigger: { trigger: el, start: "top 90%" } });
    });
  }
  window.BB.initAnimations = initAnimations;

  /* ---------------- Marquee que reage à rolagem ---------------- */
  function marquees() {
    $$("[data-marquee]").forEach((m) => {
      const track = $(".marquee__track", m);
      const item = $(".marquee__item", m);
      while (track.scrollWidth < innerWidth * 2.2) track.appendChild(item.cloneNode(true));
      track.appendChild(item.cloneNode(true));
      if (reduce) return;
      const dir = m.dataset.marquee === "rev" ? 1 : -1;
      let x = 0, skew = 0;
      const w = () => item.offsetWidth;
      (function loop() {
        const v = window.BB.velocity || 0;
        x += dir * (1.1 + Math.min(Math.abs(v) * .6, 18));
        const iw = w();
        if (x <= -iw) x += iw; if (x > 0) x -= iw;
        skew += ((-v * .5) - skew) * .1; skew = Math.max(-12, Math.min(12, skew));
        track.style.transform = `translate3d(${x}px,0,0) skewX(${skew}deg)`;
        requestAnimationFrame(loop);
      })();
    });
  }

  /* ---------------- YouTube leve (carrega só no clique) ---------------- */
  function liteYT() {
    $$(".yt[data-id]").forEach((b) => {
      const id = b.dataset.id;
      if (!$("img", b)) b.insertAdjacentHTML("afterbegin", `<img src="https://i.ytimg.com/vi/${id}/maxresdefault.jpg" alt="" loading="lazy" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${id}/hqdefault.jpg'" onload="if(this.naturalWidth<200&&!/hqdefault/.test(this.src))this.src='https://i.ytimg.com/vi/${id}/hqdefault.jpg'">`);
      if (!$(".yt__play", b)) b.insertAdjacentHTML("beforeend", `<span class="yt__play" aria-hidden="true">${I.play}</span>`);
      b.addEventListener("click", () => {
        b.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="${esc(b.getAttribute("aria-label") || "Vídeo")}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
      }, { once: true });
    });
  }
  window.BB.liteYT = liteYT;

  /* ---------------- Formulários ----------------
     <form data-form="aniversario"> ... os campos com name="" são enviados. */
  const labels = { aniversario: "Cadastro de aniversariante", excursao: "Quero organizar uma excursão", comissario: "Quero ser comissário", newsletter: "Newsletter" };
  async function submitForm(form) {
    const tipo = form.dataset.form;
    const data = Object.fromEntries(new FormData(form).entries());
    const consent = "consent" in data; delete data.consent;
    const payload = { tipo, edicao: C.evento.edicao, enviadoEm: new Date().toISOString(), ...data, ...(consent ? { consent: true } : {}) };
    const btn = $('button[type="submit"]', form);
    btn && (btn.disabled = true);
    try {
      if (C.formularios.endpoint) {
        // Google Apps Script só aceita "text/plain" vindo de outro site (sem pré-verificação CORS)
        const gas = /script\.google\.com/.test(C.formularios.endpoint);
        const r = await fetch(C.formularios.endpoint, {
          method: "POST",
          headers: gas ? { "Content-Type": "text/plain;charset=utf-8" } : { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        if (!r.ok) throw new Error("HTTP " + r.status);
        if (gas) { const res = await r.json().catch(() => ({})); if (!res.ok) throw new Error(res.erro || "planilha recusou o envio"); }
        form.classList.add("is-sent");
      } else if (onlyDigits(C.contato.whatsapp)) {
        const linhas = Object.entries(data).filter(([, v]) => v).map(([k, v]) => `• ${k}: ${v}`).join("\n");
        const msg = `*${labels[tipo] || tipo} — Boombay ${C.evento.edicao}*\n${linhas}`;
        window.open(waLink(C.contato.whatsapp, msg), "_blank", "noopener");
        form.classList.add("is-sent");
      } else {
        console.info("[Boombay] Modo demonstração. Configure formularios.endpoint ou contato.whatsapp em assets/js/config.js", payload);
        form.classList.add("is-sent");
        toast("Modo demonstração: o envio real será ativado na configuração do site.");
      }
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    } catch (err) {
      console.error(err);
      toast("Não foi possível enviar agora. Tente de novo em instantes.");
    } finally { btn && (btn.disabled = false); }
  }
  function validate(form) {
    let ok = true;
    $$(".field", form).forEach((f) => { f.classList.remove("is-invalid"); const e = $(".field__err", f); e && e.remove(); });
    $$("input, select, textarea", form).forEach((inp) => {
      let msg = "";
      if (inp.required && !inp.value.trim() && inp.type !== "checkbox") msg = "Campo obrigatório";
      else if (inp.type === "checkbox" && inp.required && !inp.checked) msg = "Necessário para continuar";
      else if (inp.type === "email" && inp.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value)) msg = "E-mail inválido";
      else if (inp.dataset.phone !== undefined && inp.value && onlyDigits(inp.value).length < 10) msg = "Informe DDD + número";
      else if (inp.dataset.check) { const r = window.BB.checks?.[inp.dataset.check]?.(inp.value); if (r) msg = r; }
      if (msg) {
        ok = false;
        const f = inp.closest(".field") || inp.closest(".consent");
        if (f) { f.classList.add("is-invalid"); f.insertAdjacentHTML("beforeend", `<div class="field__err">${msg}</div>`); }
      }
    });
    if (!ok) { const first = $(".is-invalid input, .is-invalid select", form); first && first.focus(); }
    return ok;
  }
  window.BB.checks = {};
  // campo invisível: pessoas não veem, robôs preenchem e o envio é descartado
  $$("form[data-form]").forEach((f) => f.insertAdjacentHTML("afterbegin", '<input name="_hp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">'));
  document.addEventListener("submit", (e) => {
    const form = e.target.closest("form[data-form]"); if (!form) return;
    e.preventDefault();
    if (validate(form)) submitForm(form);
  });
  // máscara simples de telefone
  document.addEventListener("input", (e) => {
    const i = e.target; if (i.dataset.phone === undefined) return;
    const d = onlyDigits(i.value).slice(0, 11);
    i.value = d.length > 6 ? `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}` : d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2)}` : d;
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-form-reset]"); if (!b) return;
    const f = b.closest("form"); f.reset(); f.classList.remove("is-sent");
  });

  /* ---------------- Inicialização ---------------- */
  window.BB.ready = (fn) => (document.readyState !== "loading" ? fn() : document.addEventListener("DOMContentLoaded", fn));
  window.BB.ready(() => {
    // ícones: <span data-icon="ticket"></span>
    $$("[data-icon]").forEach((el) => { if (I[el.dataset.icon]) { el.innerHTML = I[el.dataset.icon]; el.setAttribute("aria-hidden", "true"); } });
    // textos vindos do config: <span data-bind="evento.local"></span>
    $$("[data-bind]").forEach((el) => {
      const v = el.dataset.bind.split(".").reduce((o, k) => (o == null ? o : o[k]), C);
      if (v != null) el.textContent = v;
    });
    // páginas registram seu próprio init antes das animações
    (window.BB_PAGE_INIT || []).forEach((fn) => fn());
    fitText();
    let rt;
    addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { fitText(); window.ScrollTrigger && ScrollTrigger.refresh(); }, 120); });
    if (document.fonts) document.fonts.ready.then(() => { fitText(); window.ScrollTrigger && ScrollTrigger.refresh(); });
    marquees(); liteYT();
    initAnimations();
    addEventListener("load", () => window.ScrollTrigger && ScrollTrigger.refresh());
  });
})();
