/* =====================================================================
   app.js — موتورِ سایتِ دیبانو (بدونِ وابستگی، بدونِ بیلد)
   محتوا از assets/js/data/*.js خوانده می‌شود.
   ===================================================================== */
(function () {
  "use strict";

  const S = window.SITE || {};
  const SERVICES = window.SERVICES || [];
  const PRINCIPLES = window.PRINCIPLES || [];
  const PROJECTS = window.PROJECTS || [];
  const PTYPES = window.PROJECT_TYPES || [];
  const COURSES = window.COURSES || [];
  const FAQ = window.FAQ || [];
  const POSTS = (window.POSTS || []).slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const BRAND = (S.brand && S.brand.name) || "دیبانو";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const LANG = document.documentElement.lang || "fa";
  const RTL = document.documentElement.dir !== "ltr";
  const fa = (s) => (LANG === "fa" ? String(s == null ? "" : s).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]) : String(s == null ? "" : s));
  const tx = (s) => fa(esc(s));
  const page = document.body.dataset.page || "";
  const params = new URLSearchParams(location.search);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ARW = RTL ? "left" : "right"; // فلشِ «بیشتر»
  const PREV = RTL ? "right" : "left", NEXT = RTL ? "left" : "right";
  const NEXT_KEY = RTL ? "ArrowLeft" : "ArrowRight", PREV_KEY = RTL ? "ArrowRight" : "ArrowLeft";
  const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };

  /* ---------------- آیکن‌ها ---------------- */
  const P = {
    menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    left: '<path d="M15 5l-7 7 7 7"/>', right: '<path d="M9 5l7 7-7 7"/>', up: '<path d="M5 15l7-7 7 7"/>',
    play: '<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',
    film: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',
    spark: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/><path d="M19 3v4M17 5h4"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.9 1.4-2-.5-1.3.4-2.5 1.8-2.5H17a4 4 0 0 0 4-4C21 7 17 3 12 3z"/><circle cx="7.5" cy="11" r="1.2" fill="currentColor"/><circle cx="10" cy="7" r="1.2" fill="currentColor"/><circle cx="15" cy="7.5" r="1.2" fill="currentColor"/>',
    restore: '<path d="M4 12a8 8 0 1 0 2.3-5.7"/><path d="M4 4v4h4"/><path d="M12 8v4l3 2"/>',
    pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 1 2-2h13"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 7l9 6 9-6"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14a5 5 0 0 1 5.5 5"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".9" fill="currentColor"/>',
    telegram: '<path d="M21 4L3 11l6 2 2 6 3-4 5 4z"/><path d="M9 13l12-9"/>',
    youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>',
    aparat: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="7.5" r="1.6"/><circle cx="12" cy="16.5" r="1.6"/><circle cx="7.5" cy="12" r="1.6"/><circle cx="16.5" cy="12" r="1.6"/>',
    whatsapp: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9.5 9c0 3 2.5 5.5 5.5 5.5"/>',
    x: '<path d="M4 4l16 16M20 4L4 20"/>',
    link: '<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
  };
  const icon = (n, cls = "") =>
    `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n] || ""}</svg>`;
  const MARK =
    '<svg class="brand-mark" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><defs><linearGradient id="dbm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6d4dff"/><stop offset="1" stop-color="#14c8d9"/></linearGradient></defs>' +
    '<rect x="2" y="2" width="44" height="44" rx="14" fill="url(#dbm)"/><path d="M12 18v-6h6M30 12h6v6M36 30v6h-6M18 36h-6v-6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M24 15l2.3 6.7L33 24l-6.7 2.3L24 33l-2.3-6.7L15 24l6.7-2.3z" fill="#fff"/></svg>';
  const tile = (name, colors, cls = "tile") => `<span class="${cls}" style="background:linear-gradient(135deg,${esc(colors?.[0] || "#6d4dff")},${esc(colors?.[1] || "#14c8d9")})">${icon(name)}</span>`;

  /* ---------------- تصویرِ موقت ---------------- */
  function hash(s) { let h = 2166136261; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
  function phSrc(colors, w, h, seed) {
    const [a, b] = colors && colors.length === 2 ? colors : ["#3b2bb0", "#14c8d9"];
    const r = hash(seed || a + b), id = "g" + (r % 99991), m = r % 4, mn = Math.min(w, h);
    let shapes = "";
    if (m === 0) shapes = `<circle cx="${w * 0.72}" cy="${h * 0.34}" r="${mn * 0.27}" fill="#fff" fill-opacity=".14"/><circle cx="${w * 0.72}" cy="${h * 0.34}" r="${mn * 0.15}" fill="#fff" fill-opacity=".14"/><path d="M0 ${h * 0.8} Q${w * 0.5} ${h * 0.6} ${w} ${h * 0.82} V${h} H0Z" fill="#000" fill-opacity=".25"/>`;
    else if (m === 1) shapes = `<path d="M0 ${h * 0.75} L${w * 0.25} ${h * 0.5} L${w * 0.45} ${h * 0.65} L${w * 0.65} ${h * 0.4} L${w} ${h * 0.7} V${h} H0Z" fill="#000" fill-opacity=".22"/><path d="M0 ${h * 0.88} L${w * 0.3} ${h * 0.7} L${w * 0.55} ${h * 0.82} L${w * 0.8} ${h * 0.64} L${w} ${h * 0.8} V${h} H0Z" fill="#000" fill-opacity=".25"/>`;
    else if (m === 2) for (let k = 1; k <= 4; k++) { const p = mn * 0.08 * k; shapes += `<rect x="${p}" y="${p}" width="${w - 2 * p}" height="${h - 2 * p}" rx="${mn * 0.05}" fill="none" stroke="#fff" stroke-opacity="${0.18 - k * 0.03}" stroke-width="${mn * 0.012}"/>`; }
    else for (let x = 0; x < w; x += mn * 0.12) for (let y = 0; y < h; y += mn * 0.12) shapes += `<circle cx="${x}" cy="${y}" r="${mn * 0.012}" fill="#fff" fill-opacity=".18"/>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#${id})"/>${shapes}</svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  function thumb(o) {
    const { src, colors, seed, alt = "", w = 800, h = 500, eager = false, cls = "" } = o;
    return `<div class="thumb ${src ? "" : "is-sample"} ${cls}"><img src="${esc(src || phSrc(colors, w, h, seed))}" alt="${esc(alt)}" width="${w}" height="${h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></div>`;
  }

  /* ---------------- تاریخ ---------------- */
  function j2g(jy, jm, jd) {
    jy += 1595;
    let days = -355668 + 365 * jy + Math.floor(jy / 33) * 8 + Math.floor(((jy % 33) + 3) / 4) + jd + (jm < 7 ? (jm - 1) * 31 : (jm - 7) * 30 + 186);
    let gy = 400 * Math.floor(days / 146097); days %= 146097;
    if (days > 36524) { gy += 100 * Math.floor(--days / 36524); days %= 36524; if (days >= 365) days++; }
    gy += 4 * Math.floor(days / 1461); days %= 1461;
    if (days > 365) { gy += Math.floor((days - 1) / 365); days = (days - 1) % 365; }
    let gd = days + 1;
    const leap = (gy % 4 === 0 && gy % 100 !== 0) || gy % 400 === 0;
    const ml = [0, 31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    let gm = 0;
    for (gm = 0; gm < 13 && gd > ml[gm]; gm++) gd -= ml[gm]; // حداکثر ۱۳ دور
    return [gy, gm, gd];
  }
  const MN = ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور", "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"];
  function fdate(s) {
    const [y, m, d] = String(s || "").split("/").map(Number);
    if (!y || !m || !d || m > 12 || d > 31) return tx(s);
    if (LANG !== "fa") { const [gy, gm, gd] = j2g(y, m, d); return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(new Date(gy, gm - 1, gd)); }
    return fa(`${d} ${MN[m - 1]} ${y}`);
  }

  /* ---------------- جستجو ---------------- */
  const norm = (s) => String(s || "").replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[ۀة]/g, "ه").replace(/[أإآ]/g, "ا").replace(/[ً-ٰٟ]/g, "").replace(/[‌‍]/g, " ").replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/\s+/g, " ").toLowerCase().trim();
  const hay = (o, keys) => norm(keys.map((k) => (Array.isArray(o[k]) ? o[k].join(" ") : o[k])).join(" "));
  const matches = (o, keys, q) => !q || norm(q).split(" ").every((w) => hay(o, keys).includes(w));

  /* ---------------- لینک‌ها ---------------- */
  const svcById = (id) => SERVICES.find((s) => s.id === id);
  const ptype = (slug) => PTYPES.find((t) => t.slug === slug) || { title: "", icon: "layers" };
  const projHref = (p) => `project.html?id=${encodeURIComponent(p.id)}`;
  const postHref = (p) => `post.html?id=${encodeURIComponent(p.id)}`;
  const KIND = { news: "خبر", event: "رویداد", article: "دانشنامه" };
  const MODE = { online: "آنلاین", inperson: "حضوری" };

  /* ---------------- هدر، جستجو، کشو ---------------- */
  const ACTIVE = { home: "home", services: "services", portfolio: "portfolio", project: "portfolio", academy: "academy", news: "news", post: "news", about: "about", contact: "contact" };
  const brandHtml = () => S.brand && S.brand.logo
    ? `<a class="brand" href="index.html"><img src="${esc(S.brand.logo)}" alt="${esc(BRAND)}"></a>`
    : `<a class="brand" href="index.html" aria-label="${esc(BRAND)} — صفحهٔ اصلی">${MARK}<span class="brand-text"><b>${esc(BRAND)}</b><small>${esc(S.brand?.nameEn || "")}</small></span></a>`;
  const navLinks = () => (S.nav || []).map((n) => `<li><a href="${esc(n.href)}"${n.id === ACTIVE[page] ? ' aria-current="page"' : ""}>${esc(n.label)}</a></li>`).join("");
  const socialHtml = () => { const s = (S.social || []).filter((x) => x.href); return s.length ? `<ul class="social">${s.map((x) => `<li><a href="${esc(x.href)}" target="_blank" rel="noopener" aria-label="${esc(x.name)}">${icon(x.icon)}</a></li>`).join("")}</ul>` : ""; };

  function trapFocus(container, e) {
    if (e.key !== "Tab") return;
    const f = $$('a[href], button:not([disabled]), input, select, textarea, iframe, [tabindex]:not([tabindex="-1"])', container).filter((x) => x.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* پنجرهٔ مودال با فوکوسِ محبوس، بستن با Esc و بازگرداندنِ فوکوس */
  function modal(el, { onOpen, onClose } = {}) {
    let last = null;
    const key = (e) => { if (e.key === "Escape") close(); else trapFocus(el, e); };
    const open = () => { last = document.activeElement; el.inert = false; el.classList.add("is-open"); document.body.classList.add("no-scroll"); document.addEventListener("keydown", key); onOpen && onOpen(); };
    const close = () => { if (!el.classList.contains("is-open")) return; el.classList.remove("is-open"); el.inert = true; document.body.classList.remove("no-scroll"); document.removeEventListener("keydown", key); onClose && onClose(); if (last && last.focus) last.focus(); };
    el.inert = true;
    return { open, close };
  }

  function renderHeader() {
    const el = $("#site-header");
    el.innerHTML = `<div class="wrap header-bar">
      ${brandHtml()}
      <nav class="main-nav" aria-label="منوی اصلی"><ul>${navLinks()}</ul></nav>
      <div class="header-tools">
        <button class="icon-btn" type="button" data-search aria-label="جستجو">${icon("search")}</button>
        ${S.cta ? `<a class="btn btn--grad header-cta" href="${esc(S.cta.href)}">${esc(S.cta.label)}</a>` : ""}
        <button class="icon-btn burger" type="button" aria-label="باز کردنِ منو" aria-expanded="false" aria-controls="drawer">${icon("menu")}</button>
      </div></div>`;

    // جستجو
    const sp = document.createElement("div");
    sp.className = "search-pop";
    sp.setAttribute("role", "dialog");
    sp.setAttribute("aria-modal", "true");
    sp.setAttribute("aria-label", "جستجو");
    sp.innerHTML = `<form action="search.html" method="get" role="search"><label class="sr-only" for="sp-q">عبارتِ جستجو</label>
      <input id="sp-q" name="q" type="search" placeholder="جستجو در خدمات، نمونه‌کارها، کارگاه‌ها…" autocomplete="off">
      <button class="btn btn--grad" type="submit">${icon("search")}<span class="sr-only">جستجو</span></button>
      <button class="icon-btn" type="button" data-close aria-label="بستن">${icon("close")}</button></form>`;
    document.body.append(sp);
    const sm = modal(sp, { onOpen: () => $("#sp-q").focus() });
    $("[data-search]", el).addEventListener("click", sm.open);
    $("[data-close]", sp).addEventListener("click", sm.close);
    sp.addEventListener("click", (e) => { if (e.target === sp) sm.close(); });

    // کشوی موبایل
    const bd = document.createElement("div");
    bd.className = "drawer-backdrop";
    bd.hidden = true;
    const dr = document.createElement("div");
    dr.className = "drawer";
    dr.id = "drawer";
    dr.setAttribute("role", "dialog");
    dr.setAttribute("aria-modal", "true");
    dr.setAttribute("aria-label", "منو");
    dr.innerHTML = `<div class="drawer-head">${brandHtml()}<button class="icon-btn" type="button" data-close aria-label="بستنِ منو">${icon("close")}</button></div>
      <nav aria-label="منوی موبایل"><ul>${navLinks()}</ul></nav>
      ${S.cta ? `<a class="btn btn--grad" href="${esc(S.cta.href)}">${esc(S.cta.label)}</a>` : ""}`;
    document.body.append(bd, dr);
    const burger = $(".burger", el);
    const dm = modal(dr, {
      onOpen: () => { bd.hidden = false; void bd.offsetWidth; bd.classList.add("is-open"); burger.setAttribute("aria-expanded", "true"); $("[data-close]", dr).focus(); },
      onClose: () => { bd.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); setTimeout(() => { bd.hidden = true; }, 300); },
    });
    burger.addEventListener("click", dm.open);
    bd.addEventListener("click", dm.close);
    $("[data-close]", dr).addEventListener("click", dm.close);
    dr.addEventListener("click", (e) => { if (e.target.closest("a")) dm.close(); });
    window.addEventListener("resize", () => { if (window.innerWidth > 991) dm.close(); });

    const tt = document.createElement("button");
    tt.className = "to-top";
    tt.type = "button";
    tt.setAttribute("aria-label", "بازگشت به بالا");
    tt.innerHTML = icon("up");
    tt.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));
    document.body.append(tt);
    const onScroll = () => { el.classList.toggle("is-scrolled", scrollY > 20); tt.classList.toggle("is-visible", scrollY > 700); };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function renderFooter() {
    const el = $("#site-footer");
    const c = S.contact || {};
    el.innerHTML = `<div class="wrap footer-grid">
        <div>${brandHtml()}<p>${tx(S.brand?.description || "")}</p>${socialHtml()}</div>
        <div><h2>دسترسیِ سریع</h2><ul class="f-links">${(S.nav || []).map((n) => `<li><a href="${esc(n.href)}">${esc(n.label)}</a></li>`).join("")}</ul></div>
        <div><h2>خدمات</h2><ul class="f-links">${SERVICES.map((s) => `<li><a href="services.html#${esc(s.id)}">${esc(s.title)}</a></li>`).join("")}</ul></div>
        <div><h2>تماس</h2><ul class="f-contact">
          ${c.address ? `<li>${icon("pin")}<span>${tx(c.address)}</span></li>` : ""}
          ${(c.phones || []).map((p) => `<li>${icon("phone")}<a class="ltr" href="tel:${esc(p.replace(/[^\d+]/g, ""))}">${tx(p)}</a></li>`).join("")}
          ${c.email ? `<li>${icon("mail")}<a href="mailto:${esc(c.email)}">${esc(c.email)}</a></li>` : ""}
          ${(S.family || []).filter((f) => f.href && f.name !== BRAND).map((f) => `<li>${icon("link")}<span>از خانوادهٔ دیبا: <a href="${esc(f.href)}">${esc(f.name)}</a></span></li>`).join("")}
        </ul></div>
      </div>
      <div class="wrap footer-bottom"><span>${tx(S.copyright || "")}</span><span>ساخته‌شده با نظارتِ انسان و کمکِ هوش مصنوعی</span></div>`;
  }

  /* ---------------- اجزا ---------------- */
  const secHead = (kicker, title, sub, more) =>
    `<div class="sec-head"><div>${kicker ? `<span class="kicker">${esc(kicker)}</span>` : ""}<h2>${title}</h2>${sub ? `<p>${esc(sub)}</p>` : ""}</div><span class="line" aria-hidden="true"></span>${more ? `<a class="link-more" href="${esc(more[1])}">${esc(more[0])} ${icon(ARW)}</a>` : ""}</div>`;
  const svcCard = (s) => `<article class="svc">${tile(s.icon, s.colors)}<h3><a href="services.html#${esc(s.id)}">${esc(s.title)}</a></h3><p>${tx(s.short)}</p><span class="link-more" aria-hidden="true">جزئیات ${icon(ARW)}</span></article>`;
  const pcard = (p) => `<article class="pcard">${thumb({ src: p.image, colors: p.colors, seed: p.id, alt: p.title })}<span class="badge badge--on">${icon(ptype(p.type).icon)} ${esc(ptype(p.type).title)}</span>
    <div class="pcard-body"><h3><a href="${projHref(p)}">${tx(p.title)}</a></h3><p>${tx(p.summary)}</p><div class="meta"><span>${icon("calendar")} ${fa(p.year)}</span>${p.client ? `<span>${icon("users")} ${tx(p.client)}</span>` : ""}</div></div></article>`;
  const featureCard = (p) => `<article class="feature-card">${thumb({ src: p.image, colors: p.colors, seed: p.id + "f", alt: p.title, w: 1000, h: 640 })}
    <div class="body"><span class="badge">${icon(ptype(p.type).icon)} ${esc(ptype(p.type).title)}</span><h3><a href="${projHref(p)}">${tx(p.title)}</a></h3><p>${tx(p.summary)}</p>
    <ul class="tags">${(p.tools || []).map((t) => `<li>${tx(t)}</li>`).join("")}</ul><span class="link-more" aria-hidden="true">مشاهدهٔ پروژه ${icon(ARW)}</span></div></article>`;
  const ncard = (p) => `<article class="ncard">${thumb({ src: p.image, colors: p.colors, seed: p.id, alt: p.title })}<div class="body"><span class="badge">${esc(KIND[p.kind] || "")}</span>
    <h3><a href="${postHref(p)}">${tx(p.title)}</a></h3><p>${tx(p.lead)}</p><div class="meta"><span>${icon("calendar")} ${fdate(p.date)}</span></div></div></article>`;
  const courseCard = (c) => `<article class="course"><div class="top" style="background:linear-gradient(135deg,${esc(c.colors?.[0] || "#6d4dff")},${esc(c.colors?.[1] || "#14c8d9")})">${icon("book")}<span class="mode">${esc(MODE[c.mode] || "")}</span></div>
    <div class="body"><h3>${tx(c.title)}</h3><p>${tx(c.summary)}</p><div class="facts"><span>${icon("layers")} ${tx(c.level)}</span><span>${icon("calendar")} ${fa(c.sessions)} جلسه</span><span>${icon("clock")} ${fa(c.hours)} ساعت</span><span>شروع: ${fdate(c.start)}</span></div>
    <a class="btn btn--ghost" href="contact.html?course=${encodeURIComponent(c.id)}#brief">پیش‌ثبت‌نام</a></div></article>`;

  function compareHtml(p, eager) {
    const src = p.image || phSrc(p.colors, 1280, 720, p.id + "c");
    return `<div class="compare ${p.image ? "" : "is-sample"}" style="--pos:50%">
      <img class="before" src="${esc(src)}" alt="" ${eager ? "" : 'loading="lazy"'}>
      <div class="after-wrap"><img src="${esc(src)}" alt="" ${eager ? "" : 'loading="lazy"'}></div>
      <label class="sr-only" for="cmp-${esc(p.id)}">مقایسهٔ قبل و بعد</label>
      <input id="cmp-${esc(p.id)}" type="range" min="0" max="100" value="50" aria-valuetext="۵۰٪ نسخهٔ بازسازی‌شده">
      <span class="handle" aria-hidden="true"></span>
      <span class="lbl lbl--before">قبل</span><span class="lbl lbl--after">بعد</span>
    </div>`;
  }
  function initCompare(root) {
    $$(".compare", root).forEach((c) => {
      const r = $("input", c);
      const set = () => { c.style.setProperty("--pos", r.value + "%"); r.setAttribute("aria-valuetext", fa(`${r.value}٪ نسخهٔ بازسازی‌شده`)); };
      r.addEventListener("input", set);
      set();
    });
  }

  /* ---------------- لایت‌باکس ---------------- */
  const LB = { el: null, items: [], i: 0, m: null };
  function lbBuild() {
    const el = document.createElement("div");
    el.className = "lightbox";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", "نمایشگرِ تصویر");
    el.innerHTML = `<div class="lb-bar"><span class="lb-count" aria-live="polite"></span><button class="lb-btn" type="button" data-close aria-label="بستن">${icon("close")}</button></div>
      <div class="lb-stage"><div class="lb-media"></div></div><div class="lb-cap"></div>
      <div class="lb-nav"><button class="lb-btn lb-prev" type="button" aria-label="قبلی">${icon(PREV)}</button><button class="lb-btn lb-next" type="button" aria-label="بعدی">${icon(NEXT)}</button></div>`;
    document.body.append(el);
    LB.m = modal(el, { onClose: () => { $(".lb-media", el).innerHTML = ""; } });
    $("[data-close]", el).addEventListener("click", LB.m.close);
    $(".lb-prev", el).addEventListener("click", () => lbShow(LB.i - 1));
    $(".lb-next", el).addEventListener("click", () => lbShow(LB.i + 1));
    el.addEventListener("keydown", (e) => { if (e.key === NEXT_KEY) lbShow(LB.i + 1); else if (e.key === PREV_KEY) lbShow(LB.i - 1); });
    let sx = null;
    el.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
    el.addEventListener("touchend", (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) lbShow((dx > 0) === RTL ? LB.i + 1 : LB.i - 1); sx = null; }, { passive: true });
    LB.el = el;
  }
  function lbShow(n) {
    const len = LB.items.length;
    LB.i = (n + len) % len;
    const it = LB.items[LB.i];
    $(".lb-media", LB.el).innerHTML = it.embed
      ? `<div class="lb-video"><iframe src="${esc(it.embed)}" title="${esc(it.title)}" allow="autoplay; fullscreen" allowfullscreen></iframe></div>`
      : `<div class="${it.sample ? "is-sample" : ""}" style="position:relative"><img src="${esc(it.src)}" alt="${esc(it.title)}"></div>`;
    $(".lb-cap", LB.el).innerHTML = `<b>${tx(it.title)}</b>${it.sub ? `<small>${tx(it.sub)}</small>` : ""}`;
    $(".lb-count", LB.el).textContent = fa(`${LB.i + 1} از ${len}`);
    $(".lb-nav", LB.el).hidden = len < 2;
  }
  function lbOpen(items, i) { if (!LB.el) lbBuild(); LB.items = items; LB.m.open(); lbShow(i); $("[data-close]", LB.el).focus(); }

  /* ---------------- فرم‌ها: بدونِ سرویس، صادقانه می‌گوید ارسال نشد ---------------- */
  function bindForms() {
    $$("form[data-msg-form]").forEach((form) => {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const status = $(".form-status", form);
        let ok = true;
        $$("[required]", form).forEach((f) => {
          const bad = !String(f.value).trim() || (f.type === "email" && !f.checkValidity());
          f.setAttribute("aria-invalid", bad ? "true" : "false");
          if (bad && ok) { ok = false; f.focus(); }
        });
        if (!ok) { status.className = "form-status is-err"; status.textContent = "لطفاً فیلدهای لازم را درست پر کنید."; return; }
        const data = Object.fromEntries(new FormData(form).entries());
        const c = S.contact || {};
        if (!c.formEndpoint) {
          const body = Object.entries(data).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");
          const mailto = c.email ? `mailto:${c.email}?subject=${encodeURIComponent("بریفِ پروژه — " + (data.name || ""))}&body=${encodeURIComponent(body)}` : "";
          status.className = "form-status is-warn";
          status.innerHTML = `این فرم هنوز به سرورِ دریافتِ پیام وصل نشده است و <b>پیامِ شما ارسال نشد</b>.${mailto ? ` می‌توانید آن را <a href="${esc(mailto)}">با ایمیل بفرستید</a>.` : ""}`;
          return;
        }
        const btn = $("button[type=submit]", form);
        btn.disabled = true;
        status.className = "form-status";
        status.textContent = "در حال ارسال…";
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 15000); // سقفِ ۱۵ ثانیه
        try {
          const res = await fetch(c.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data), signal: ctrl.signal });
          if (!res.ok) throw new Error("HTTP " + res.status);
          status.className = "form-status is-ok";
          status.textContent = "پیامِ شما دریافت شد. به‌زودی با شما تماس می‌گیریم.";
          form.reset();
        } catch (err) {
          status.className = "form-status is-err";
          status.textContent = "ارسال ناموفق بود (" + (err.name === "AbortError" ? "پایانِ مهلت" : err.message) + "). دوباره تلاش کنید یا ایمیل بزنید.";
        } finally { clearTimeout(timer); btn.disabled = false; }
      });
    });
  }

  /* ---------------- زبانه‌ها (الگوی tablist با کلیدهای جهت) ---------------- */
  function tabsHtml(items, label) {
    return `<div class="tabs" role="tablist" aria-label="${esc(label)}">${items.map((t, k) => `<button class="tab" type="button" role="tab" data-v="${esc(t.v)}" aria-selected="false" tabindex="-1">${t.icon ? icon(t.icon) : ""}${esc(t.label)}${t.n != null ? ` <span class="count">${fa(t.n)}</span>` : ""}</button>`).join("")}</div>`;
  }
  function bindTabs(root, current, onPick) {
    const tabs = $$(".tab", root);
    const sync = (v) => tabs.forEach((t) => { const on = t.dataset.v === v; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; });
    tabs.forEach((t, k) => {
      t.addEventListener("click", () => { sync(t.dataset.v); onPick(t.dataset.v); });
      t.addEventListener("keydown", (e) => {
        const d = e.key === NEXT_KEY ? 1 : e.key === PREV_KEY ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        const n = tabs[(k + d + tabs.length) % tabs.length];
        n.focus(); n.click();
      });
    });
    sync(current);
  }

  function pageHero(title, sub, crumbs) {
    const bc = [["خانه", "index.html"], ...(crumbs || [])];
    return `<section class="page-hero"><div class="wrap"><div class="panel">
      <nav class="crumbs" aria-label="مسیرِ صفحه"><ol>${bc.map(([t, h]) => `<li><a href="${h}">${tx(t)}</a></li>`).join("")}<li><span aria-current="page">${tx(title)}</span></li></ol></nav>
      <h1>${tx(title)}</h1>${sub ? `<p>${tx(sub)}</p>` : ""}</div></div></section>`;
  }
  const ctaBand = () => `<section class="section"><div class="wrap"><div class="cta-band"><div><h2>ایده‌ای در ذهن دارید؟</h2><p>بریفِ کوتاهی بفرستید؛ مسیرِ ساخت و برآوردِ زمان را با شما در میان می‌گذاریم.</p></div><a class="btn btn--white" href="contact.html#brief">شروعِ پروژه ${icon(ARW)}</a></div></div></section>`;
  const familyHtml = () => (S.family || []).length ? `<section class="section"><div class="wrap">${secHead("خانوادهٔ دیبا", "از یک ریشه، با دو نگاه", "")}
    <div class="family">${S.family.map((f) => { const inner = `<span class="ring" style="background:linear-gradient(135deg,${esc(f.colors?.[0] || "#6d4dff")},${esc(f.colors?.[1] || "#14c8d9")})"><span>${esc(f.name)}</span></span><b>${esc(f.name)}</b><small>${esc(f.note || "")}</small>`;
      return `<div class="fam">${f.href ? `<a href="${esc(f.href)}" style="display:contents">${inner}</a>` : inner}</div>`; }).join("")}</div></div></section>` : "";
  const notFound = (what, back, label) => { document.title = `پیدا نشد — ${BRAND}`; return `<div class="wrap notfound"><b class="grad-text">${fa(404)}</b><h1>${esc(what)} پیدا نشد</h1><p>ممکن است نشانی اشتباه باشد یا این مورد حذف شده باشد.</p><p><a class="btn btn--grad" href="${back}">${esc(label)}</a> <a class="btn btn--ghost" href="index.html">صفحهٔ اصلی</a></p></div>`; };

  /* =====================================================================
     صفحه‌ها
     ===================================================================== */
  const main = $("#main");

  function renderHome() {
    const H = S.hero || {};
    const title = esc(H.title || BRAND).replace(/&lt;br&gt;/g, "<br>");
    const cover = PROJECTS.find((p) => p.featured) || PROJECTS[0] || {};
    const archive = PROJECTS.find((p) => p.compare);
    const news = POSTS.slice(0, 5);
    main.innerHTML = `
    <section class="hero"><div class="wrap bento">
      <div class="hero-main">
        <span class="eyebrow"><span class="dot"></span>${esc(H.eyebrow || "")}</span>
        <h1>${title}</h1>
        <p class="lead">${tx(H.lead || "")}</p>
        <form class="prompt" action="contact.html#brief" method="get">
          ${icon("spark")}<label class="sr-only" for="brief-q">ایده‌تان را بنویسید</label>
          <textarea id="brief-q" name="brief" rows="1" placeholder="${esc(H.promptPlaceholder || "")}"></textarea>
          <button class="btn btn--grad" type="submit">ادامه ${icon(ARW)}</button>
        </form>
        <ul class="chips" aria-label="پیشنهادها">${(H.chips || []).map((c) => `<li><button class="chip" type="button" aria-pressed="false">${esc(c)}</button></li>`).join("")}</ul>
      </div>
      <div class="hero-side">
        <div class="arch-card">
          <div class="arch">${thumb({ src: cover.image, colors: ["#3b2bb0", "#14c8d9"], seed: "hero-arch", alt: "", w: 600, h: 800, eager: true })}</div>
          <span class="float-tag float-tag--a">${icon("spark")} ساخت با هوش مصنوعی</span>
          <span class="float-tag float-tag--b">${icon("user")} نظارتِ هنرمند</span>
          <span class="float-tag float-tag--c">${icon("restore")} احیای آرشیو</span>
        </div>
        <div class="mini-stats">
          <div class="mini-stat"><b class="grad-text">${fa(SERVICES.length)}</b><span>خدمت</span></div>
          <div class="mini-stat"><b class="grad-text">${fa(PROJECTS.length)}</b><span>نمونه‌کار</span></div>
          <div class="mini-stat"><b class="grad-text">${fa(COURSES.length)}</b><span>کارگاه</span></div>
        </div>
      </div>
    </div></section>

    <section class="section section--tight" aria-labelledby="svc-t"><div class="wrap">
      ${secHead("خدمات", '<span id="svc-t">هر چه برای <span class="grad-text">تصویر</span> لازم دارید</span>', "شش خدمت، یک تیم؛ هوش مصنوعی برای سرعت، هنرمند برای کیفیت.", ["همهٔ خدمات", "services.html"])}
      <div class="svc-row">${SERVICES.map(svcCard).join("")}</div>
    </div></section>

    <section class="section section--night" aria-labelledby="flow-t"><div class="wrap">
      ${secHead("روشِ کار", '<span id="flow-t">انسان + هوش مصنوعی</span>', "هر مرحله روشن است: کجا ابزار کمک می‌کند و کجا هنرمند تصمیم می‌گیرد.", null)}
      <ol class="flow">
        <li><span class="who who--human">${icon("user")} انسان</span><b>گفت‌وگو و بریف</b><span>هدف، مخاطب و حالِ اثر را با هم روشن می‌کنیم.</span></li>
        <li><span class="who who--both">${icon("users")} هر دو</span><b>پژوهش و ایده‌پردازی</b><span>منابع، مرجع‌های تصویری و چند مسیرِ خلاقه.</span></li>
        <li><span class="who who--ai">${icon("spark")} هوش مصنوعی</span><b>ساختِ پیش‌نمایش‌ها</b><span>نسخه‌های سریع برای دیدن و انتخاب، پیش از هزینهٔ اصلی.</span></li>
        <li><span class="who who--human">${icon("pen")} انسان</span><b>انتخاب و تکمیل</b><span>کارگردانی، طراحی، تدوین و اصلاحِ دستی.</span></li>
        <li><span class="who who--human">${icon("shield")} انسان</span><b>تحویل و پشتیبانی</b><span>کنترلِ کیفیت، حقوق و فایل‌های نهایی.</span></li>
      </ol>
    </div></section>

    <section class="section" aria-labelledby="pf-t"><div class="wrap">
      ${secHead("نمونه‌کارها", '<span id="pf-t">ساخته‌شده در دیبانو</span>', "", ["همهٔ نمونه‌کارها", "portfolio.html"])}
      ${tabsHtml([{ v: "all", label: "همه", icon: "layers" }, ...PTYPES.map((t) => ({ v: t.slug, label: t.title, icon: t.icon }))], "نوعِ نمونه‌کار")}
      <div id="pf-panel" role="tabpanel" aria-labelledby="pf-t"></div>
    </div></section>

    ${archive ? `<section class="section" aria-labelledby="cmp-t"><div class="wrap compare-grid">
      <div><span class="badge">${icon("restore")} بازسازیِ آرشیو</span><h2 id="cmp-t" style="font-size:clamp(1.3rem,2.6vw,1.8rem);margin:.6rem 0">گذشته را <span class="grad-text">دوباره ببینید</span></h2>
        <p style="color:var(--muted)">افزایشِ وضوح، حذفِ خش و لرزش و رنگی‌سازیِ مستند؛ با پژوهشِ تاریخی و اصلاحِ دستیِ هنرمند. دستگیره را بکشید.</p>
        <ul><li>بازسازیِ قاب‌به‌قاب</li><li>رنگ‌ها با پژوهشِ تاریخی</li><li>حفظِ اصالتِ اثر</li></ul>
        <a class="btn btn--ghost" href="${projHref(archive)}">دیدنِ پروژه ${icon(ARW)}</a></div>
      ${compareHtml(archive)}
    </div></section>` : ""}

    ${news.length ? `<section class="section" aria-labelledby="nw-t"><div class="wrap">
      ${secHead("تازه‌ها", '<span id="nw-t">خبر، رویداد و دانشنامه</span>', "", ["همهٔ تازه‌ها", "news.html"])}
      <div class="headlines"><div class="hl-media" aria-live="polite">${hlMedia(news[0])}</div>
        <ul class="hl-list">${news.map((p, k) => `<li><a href="${postHref(p)}" data-k="${k}" ${k === 0 ? 'aria-current="true"' : ""}><span class="n">${fa(k + 1)}</span><b>${tx(p.title)}</b><small>${esc(KIND[p.kind] || "")} · ${fdate(p.date)}</small></a></li>`).join("")}</ul></div>
    </div></section>` : ""}

    ${COURSES.length ? `<section class="section" aria-labelledby="ac-t"><div class="wrap">
      ${secHead("آکادمی", '<span id="ac-t">کارگاه‌های هوش مصنوعی برای هنرمندان</span>', "", ["همهٔ کارگاه‌ها", "academy.html"])}
      <div class="cgrid rail">${COURSES.slice(0, 4).map(courseCard).join("")}</div>
    </div></section>` : ""}

    ${familyHtml()}
    ${ctaBand()}`;

    // چیپ‌ها متنِ پیشنهادی را در جعبهٔ ایده می‌گذارند
    const ta = $("#brief-q");
    $$(".chip", main).forEach((c) => c.addEventListener("click", () => {
      const on = c.getAttribute("aria-pressed") !== "true";
      c.setAttribute("aria-pressed", String(on));
      const picked = $$(".chip[aria-pressed=true]", main).map((x) => x.textContent);
      ta.value = picked.length ? picked.join("، ") + ": " : "";
      ta.focus();
    }));
    ta.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ta.form.requestSubmit(); } });

    // نمونه‌کارها با زبانه
    const panel = $("#pf-panel");
    const drawPf = (v) => {
      const list = PROJECTS.filter((p) => v === "all" || p.type === v);
      if (!list.length) { panel.innerHTML = `<p class="empty">هنوز نمونه‌کاری در این دسته نیست.</p>`; return; }
      const [f, ...rest] = list;
      panel.innerHTML = featureCard(f) + (rest.length ? `<div class="pgrid">${rest.slice(0, 3).map(pcard).join("")}</div>` : "");
    };
    bindTabs(main, "all", drawPf);
    drawPf("all");

    initCompare(main);

    // تازه‌ها: انتخابِ تیتر تصویرِ ویژه را عوض می‌کند
    $$(".hl-list a", main).forEach((a) => {
      const show = () => { $(".hl-media", main).innerHTML = hlMedia(news[+a.dataset.k]); $$(".hl-list a", main).forEach((x) => x.removeAttribute("aria-current")); a.setAttribute("aria-current", "true"); };
      a.addEventListener("mouseenter", show);
      a.addEventListener("focus", show);
    });
  }
  function hlMedia(p) {
    return `${thumb({ src: p.image, colors: p.colors, seed: p.id + "h", alt: "", w: 900, h: 600 })}<div class="cap"><span class="badge" style="background:rgba(255,255,255,.18);color:#fff">${esc(KIND[p.kind] || "")}</span><h3><a href="${postHref(p)}">${tx(p.title)}</a></h3><small>${fdate(p.date)}</small></div>`;
  }

  function renderServices() {
    main.innerHTML = `${pageHero("خدمات", "هوش مصنوعی کارِ سریع و تکراری را انجام می‌دهد؛ تصمیمِ هنری و کیفیتِ نهایی با تیمِ ماست.")}
      <section class="section section--tight"><div class="wrap">${SERVICES.map((s) => `
        <article class="svc-detail" id="${esc(s.id)}">${tile(s.icon, s.colors)}
          <div><h2>${esc(s.title)}</h2><p>${tx(s.short)}</p><ul>${(s.deliverables || []).map((d) => `<li>${tx(d)}</li>`).join("")}</ul>
            <p style="margin-top:.9rem"><a class="link-more" href="contact.html?service=${encodeURIComponent(s.id)}#brief">درخواستِ این خدمت ${icon(ARW)}</a></p></div>
          <div class="roles"><div class="role role--ai"><b>${icon("spark")} نقشِ هوش مصنوعی</b><div>${tx(s.ai)}</div></div><div class="role role--human"><b>${icon("user")} نقشِ هنرمند</b><div>${tx(s.human)}</div></div></div>
        </article>`).join("")}</div></section>${ctaBand()}`;
  }

  function renderPortfolio() {
    const st = { type: params.get("type") || "all", q: params.get("q") || "" };
    main.innerHTML = `${pageHero("نمونه‌کارها", "ویدیو، انیمیشن، بازسازیِ آرشیو، طراحی و صدا.")}
      <section class="section section--tight"><div class="wrap">
        <div class="toolbar">${tabsHtml([{ v: "all", label: "همه", icon: "layers", n: PROJECTS.length }, ...PTYPES.map((t) => ({ v: t.slug, label: t.title, icon: t.icon, n: PROJECTS.filter((p) => p.type === t.slug).length }))], "نوعِ نمونه‌کار")}
          <div class="searchbox">${icon("search")}<label class="sr-only" for="pf-q">جستجو در نمونه‌کارها</label><input id="pf-q" type="search" placeholder="جستجو…" value="${esc(st.q)}"></div></div>
        <p class="result-count" aria-live="polite"></p><div class="pgrid" id="pf-list"></div></div></section>${ctaBand()}`;
    const draw = () => {
      const list = PROJECTS.filter((p) => (st.type === "all" || p.type === st.type) && matches(p, ["title", "summary", "client", "tools", "challenge", "solution"], st.q));
      $(".result-count", main).textContent = fa(`${list.length} نمونه‌کار`);
      $("#pf-list").innerHTML = list.length ? list.map(pcard).join("") : `<p class="empty" style="grid-column:1/-1">نمونه‌کاری با این مشخصات پیدا نشد.</p>`;
      const u = new URLSearchParams(); if (st.type !== "all") u.set("type", st.type); if (st.q) u.set("q", st.q);
      history.replaceState(null, "", location.pathname + (u.toString() ? "?" + u : ""));
    };
    bindTabs(main, st.type, (v) => { st.type = v; draw(); });
    $("#pf-q").addEventListener("input", debounce((e) => { st.q = e.target.value.trim(); draw(); }, 200));
    draw();
  }

  function renderProject() {
    const p = PROJECTS.find((x) => x.id === params.get("id"));
    if (!p) { main.innerHTML = notFound("نمونه‌کار", "portfolio.html", "همهٔ نمونه‌کارها"); return; }
    document.title = `${p.title} — ${BRAND}`;
    const gallery = (p.gallery && p.gallery.length ? p.gallery.map((src, k) => ({ src, sample: false, title: `${p.title} — ${fa(k + 1)}` }))
      : Array.from({ length: 6 }, (_, k) => ({ src: phSrc(p.colors, 1200, 900, p.id + "g" + k), sample: true, title: `${p.title} — تصویرِ نمونهٔ ${fa(k + 1)}` })));
    const svcs = (p.services || []).map(svcById).filter(Boolean);
    const related = PROJECTS.filter((x) => x.id !== p.id && x.type === p.type).concat(PROJECTS.filter((x) => x.id !== p.id && x.type !== p.type)).slice(0, 3);
    main.innerHTML = `${pageHero(p.title, p.summary, [["نمونه‌کارها", "portfolio.html"]])}
      <section class="section section--tight"><div class="wrap case">
        <div class="case-main">
          ${p.compare ? compareHtml(p, true) : `<div class="cover">${thumb({ src: p.image, colors: p.colors, seed: p.id + "f", alt: p.title, w: 1280, h: 720, eager: true })}</div>`}
          <div class="card"><h2>داستانِ پروژه</h2><div class="steps3">
            <div><b>چالش</b><p>${tx(p.challenge)}</p></div><div><b>راه‌حل</b><p>${tx(p.solution)}</p></div><div><b>نتیجه</b><p>${tx(p.result)}</p></div></div></div>
          <div class="card"><h2>تصاویر</h2><div class="gallery">${gallery.map((g, k) => `<button type="button" data-g="${k}" aria-label="نمایشِ ${esc(g.title)}"><div class="thumb ${g.sample ? "is-sample" : ""}"><img src="${esc(g.src)}" alt="" width="400" height="300" loading="lazy" decoding="async"></div></button>`).join("")}</div></div>
        </div>
        <aside class="case-side">
          <div class="card"><h2>مشخصات</h2><dl class="facts-list">
            <div><dt>نوع</dt><dd>${esc(ptype(p.type).title)}</dd></div><div><dt>سال</dt><dd>${fa(p.year)}</dd></div>
            ${p.client ? `<div><dt>کارفرما</dt><dd>${tx(p.client)}</dd></div>` : ""}
            ${svcs.length ? `<div><dt>خدمات</dt><dd>${svcs.map((s) => `<a href="services.html#${esc(s.id)}">${esc(s.title)}</a>`).join("، ")}</dd></div>` : ""}</dl></div>
          ${(p.tools || []).length ? `<div class="card"><h2>ابزارها و روش‌ها</h2><ul class="tags">${p.tools.map((t) => `<li>${tx(t)}</li>`).join("")}</ul></div>` : ""}
          <div class="card" style="background:var(--grad);color:#fff"><h2>پروژهٔ مشابهی دارید؟</h2><p style="color:rgba(255,255,255,.85)">بریفِ کوتاهی بفرستید.</p><a class="btn btn--white" href="contact.html?service=${encodeURIComponent((p.services || [])[0] || "")}#brief">شروعِ پروژه</a></div>
        </aside></div></section>
      ${related.length ? `<section class="section section--tight"><div class="wrap">${secHead("", "نمونه‌کارهای دیگر", "", ["همه", "portfolio.html"])}<div class="pgrid">${related.map(pcard).join("")}</div></div></section>` : ""}`;
    initCompare(main);
    $$("[data-g]", main).forEach((b) => b.addEventListener("click", () => lbOpen(gallery, +b.dataset.g)));
  }

  function renderAcademy() {
    const st = { mode: params.get("mode") || "all" };
    main.innerHTML = `${pageHero("آکادمیِ دیبانو", "کارگاه‌های کاربردیِ هوش مصنوعی برای فیلم‌سازان، طراحان و هنرمندان.")}
      <section class="section section--tight"><div class="wrap">
        ${tabsHtml([{ v: "all", label: "همه", icon: "layers", n: COURSES.length }, { v: "online", label: "آنلاین", icon: "film", n: COURSES.filter((c) => c.mode === "online").length }, { v: "inperson", label: "حضوری", icon: "users", n: COURSES.filter((c) => c.mode === "inperson").length }], "نحوهٔ برگزاری")}
        <div class="cgrid" id="c-list"></div></div></section>
      ${FAQ.length ? `<section class="section" aria-labelledby="faq-t"><div class="wrap">${secHead("", '<span id="faq-t">پرسش‌های متداول</span>', "", null)}
        <div class="faq">${FAQ.map((f) => `<details><summary>${tx(f.q)}</summary><p>${tx(f.a)}</p></details>`).join("")}</div></div></section>` : ""}${ctaBand()}`;
    const draw = (v) => { st.mode = v; const list = COURSES.filter((c) => v === "all" || c.mode === v); $("#c-list").innerHTML = list.length ? list.map(courseCard).join("") : `<p class="empty" style="grid-column:1/-1">کارگاهی در این دسته نیست.</p>`; };
    bindTabs(main, st.mode, draw);
    draw(st.mode);
  }

  function renderNews() {
    const st = { kind: params.get("kind") || "all", q: params.get("q") || "" };
    main.innerHTML = `${pageHero("تازه‌ها", "خبرها، رویدادها و مقاله‌های دانشنامهٔ هوش مصنوعی و هنر.")}
      <section class="section section--tight"><div class="wrap">
        <div class="toolbar">${tabsHtml([{ v: "all", label: "همه", icon: "layers", n: POSTS.length }, ...Object.keys(KIND).map((k) => ({ v: k, label: KIND[k], icon: k === "article" ? "book" : k === "event" ? "calendar" : "spark", n: POSTS.filter((p) => p.kind === k).length }))], "نوعِ مطلب")}
          <div class="searchbox">${icon("search")}<label class="sr-only" for="n-q">جستجو در تازه‌ها</label><input id="n-q" type="search" placeholder="جستجو…" value="${esc(st.q)}"></div></div>
        <p class="result-count" aria-live="polite"></p><div class="ngrid" id="n-list"></div></div></section>`;
    const draw = () => {
      const list = POSTS.filter((p) => (st.kind === "all" || p.kind === st.kind) && matches(p, ["title", "lead", "body", "tags"], st.q));
      $(".result-count", main).textContent = fa(`${list.length} مطلب`);
      $("#n-list").innerHTML = list.length ? list.map(ncard).join("") : `<p class="empty" style="grid-column:1/-1">مطلبی پیدا نشد.</p>`;
    };
    bindTabs(main, st.kind, (v) => { st.kind = v; draw(); });
    $("#n-q").addEventListener("input", debounce((e) => { st.q = e.target.value.trim(); draw(); }, 200));
    draw();
  }

  function renderPost() {
    const p = POSTS.find((x) => x.id === params.get("id"));
    if (!p) { main.innerHTML = notFound("مطلب", "news.html", "همهٔ تازه‌ها"); return; }
    document.title = `${p.title} — ${BRAND}`;
    const url = location.href;
    const rel = POSTS.filter((x) => x !== p && (x.kind === p.kind || (x.tags || []).some((t) => (p.tags || []).includes(t)))).slice(0, 3);
    main.innerHTML = `${pageHero(p.title, "", [["تازه‌ها", "news.html"]])}
      <section class="section section--tight"><div class="wrap"><article class="card article">
        <div class="meta" style="margin-bottom:1rem"><span class="badge">${esc(KIND[p.kind] || "")}</span><span>${icon("calendar")} ${fdate(p.date)}</span>${p.when ? `<span>${icon("clock")} ${tx(p.when)}</span>` : ""}${p.place ? `<span>${icon("pin")} ${tx(p.place)}</span>` : ""}</div>
        <div style="border-radius:var(--r-s);overflow:hidden;margin-bottom:1.25rem">${thumb({ src: p.image, colors: p.colors, seed: p.id, alt: p.title, w: 1200, h: 630, eager: true })}</div>
        <p class="lead">${tx(p.lead)}</p><div class="prose">${(p.body || []).map((x) => `<p>${tx(x)}</p>`).join("")}</div>
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:1rem;border-top:1px solid var(--line);padding-top:1rem;margin-top:1.5rem">
          <ul class="tags">${(p.tags || []).map((t) => `<li><a href="search.html?q=${encodeURIComponent(t)}" style="background:none;padding:0">${tx(t)}</a></li>`).join("")}</ul>
          <div class="share"><a href="https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(p.title)}" target="_blank" rel="noopener" aria-label="اشتراک در تلگرام">${icon("telegram")}</a>
            <a href="https://wa.me/?text=${encodeURIComponent(p.title + " " + url)}" target="_blank" rel="noopener" aria-label="اشتراک در واتساپ">${icon("whatsapp")}</a>
            <button type="button" data-copy aria-label="کپیِ لینک">${icon("copy")}</button>${navigator.share ? `<button type="button" data-share aria-label="اشتراک‌گذاری">${icon("link")}</button>` : ""}<span class="share-status" role="status"></span></div>
        </div></article></div></section>
      ${rel.length ? `<section class="section section--tight"><div class="wrap">${secHead("", "مطالبِ مرتبط", "", ["همه", "news.html"])}<div class="ngrid">${rel.map(ncard).join("")}</div></div></section>` : ""}`;
    $("[data-copy]", main).addEventListener("click", async () => {
      const s = $(".share-status", main);
      try { await navigator.clipboard.writeText(url); s.textContent = "کپی شد"; } catch (err) { s.textContent = "کپی نشد"; }
      setTimeout(() => { s.textContent = ""; }, 2500);
    });
    const sh = $("[data-share]", main);
    if (sh) sh.addEventListener("click", () => navigator.share({ title: p.title, url }).catch(() => {})); // لغوِ کاربر خطا نیست
  }

  function renderAbout() {
    main.innerHTML = `${pageHero("درباره دیبانو", S.brand?.tagline || "")}
      <section class="section section--tight"><div class="wrap">
        <p class="note">متن‌های این صفحه نمونه‌اند و پس از دریافتِ معرفیِ رسمی جایگزین می‌شوند.</p>
        <div class="two-col"><div class="card"><span class="badge">برآمده از نما نگاره دیبا</span><h2 style="font-size:1.5rem;margin:.6rem 0">ریشه در تصویر، نگاه به آینده</h2>
          <div class="prose"><p>${tx(S.brand?.description || "")}</p><p>دیبانو از دلِ تجربهٔ تولیدِ فیلم و محتوای دیبا آمده تا ابزارهای تازهٔ هوش مصنوعی را در خدمتِ تصویر و فرهنگ بگذارد؛ سریع‌تر، در دسترس‌تر و همچنان با امضای هنرمند. (متن نمونه)</p></div>
          <p><a class="btn btn--grad" href="services.html">خدماتِ ما</a> <a class="btn btn--ghost" href="portfolio.html">نمونه‌کارها</a></p></div>
          <div class="arch-card"><div class="arch">${thumb({ colors: ["#6d4dff", "#ff5c8a"], seed: "about-arch", alt: "", w: 600, h: 800 })}</div></div></div></div></section>
      <section class="section section--night" aria-labelledby="pr-t"><div class="wrap">${secHead("تعهدِ ما", '<span id="pr-t">اصولِ استفادهٔ مسئولانه از هوش مصنوعی</span>', "", null)}
        <div class="principles">${PRINCIPLES.map((x) => `<div class="principle"><span class="tile">${icon(x.icon)}</span><h3>${tx(x.title)}</h3><p>${tx(x.text)}</p></div>`).join("")}</div></div></section>
      ${familyHtml()}${ctaBand()}`;
  }

  function renderContact() {
    const c = S.contact || {};
    const pre = params.get("brief") || "";
    const course = COURSES.find((x) => x.id === params.get("course"));
    const svc = params.get("service");
    main.innerHTML = `${pageHero("شروعِ پروژه", "بریفِ کوتاهی بفرستید؛ معمولاً ظرفِ دو روزِ کاری پاسخ می‌دهیم.")}
      <section class="section section--tight"><div class="wrap contact-grid">
        <div class="card" id="brief"><h2>بریفِ پروژه</h2>
          <form class="form" novalidate data-msg-form>
            <fieldset><legend>چه چیزی لازم دارید؟</legend><div class="pick">${SERVICES.map((s) => `<label><input type="radio" name="service" value="${esc(s.title)}" ${s.id === svc ? "checked" : ""}><span>${esc(s.title)}</span></label>`).join("")}
              <label><input type="radio" name="service" value="کارگاه" ${course ? "checked" : ""}><span>کارگاه</span></label></div></fieldset>
            <div class="row2"><div><label for="f-name">نام *</label><input id="f-name" name="name" required autocomplete="name"></div>
              <div><label for="f-email">ایمیل *</label><input id="f-email" name="email" type="email" required autocomplete="email" dir="auto"></div></div>
            <div class="row2"><div><label for="f-phone">تلفن</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" dir="auto"></div>
              <div><label for="f-time">زمانِ مدِ نظر</label><select id="f-time" name="timeline"><option value="">هنوز مشخص نیست</option><option>کمتر از یک ماه</option><option>یک تا سه ماه</option><option>بیش از سه ماه</option></select></div></div>
            <div><label for="f-text">توضیح دهید *</label><textarea id="f-text" name="brief" required placeholder="هدف، مخاطب، مدت، نمونه‌های الهام‌بخش…">${esc(course ? `پیش‌ثبت‌نام در کارگاهِ «${course.title}»` : pre)}</textarea></div>
            <button class="btn btn--grad" type="submit">ارسالِ بریف ${icon(ARW)}</button>
            <p class="form-status" role="status" aria-live="polite"></p>
          </form></div>
        <aside class="card"><h2>راه‌های ارتباط</h2><ul class="info-list">
          ${c.address ? `<li><span class="tile">${icon("pin")}</span><div><b>نشانی</b><span>${tx(c.address)}</span></div></li>` : ""}
          ${(c.phones || []).length ? `<li><span class="tile">${icon("phone")}</span><div><b>تلفن</b><span>${c.phones.map((p) => `<a class="ltr" href="tel:${esc(p.replace(/[^\d+]/g, ""))}">${tx(p)}</a>`).join("، ")}</span></div></li>` : ""}
          ${c.email ? `<li><span class="tile">${icon("mail")}</span><div><b>ایمیل</b><span><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></span></div></li>` : ""}
          ${c.hours ? `<li><span class="tile">${icon("clock")}</span><div><b>ساعتِ پاسخ‌گویی</b><span>${tx(c.hours)}</span></div></li>` : ""}
        </ul></aside></div></section>`;
  }

  function renderSearch() {
    const q = (params.get("q") || "").trim();
    main.innerHTML = pageHero("جستجو", q ? `نتایج برای «${q}»` : "");
    const body = document.createElement("section");
    body.className = "section section--tight";
    main.append(body);
    const form = `<form action="search.html" method="get" role="search" class="searchbox" style="max-width:520px;margin-bottom:1.5rem">${icon("search")}<label class="sr-only" for="s-q">عبارتِ جستجو</label><input id="s-q" name="q" type="search" value="${esc(q)}" placeholder="جستجو…"></form>`;
    if (!q) { body.innerHTML = `<div class="wrap">${form}<p class="empty">عبارتی برای جستجو وارد کنید.</p></div>`; return; }
    document.title = `جستجو: ${q} — ${BRAND}`;
    const sv = SERVICES.filter((s) => matches(s, ["title", "short", "deliverables", "ai", "human"], q));
    const pj = PROJECTS.filter((p) => matches(p, ["title", "summary", "client", "tools", "challenge", "solution"], q));
    const cs = COURSES.filter((c) => matches(c, ["title", "summary", "level"], q));
    const ps = POSTS.filter((p) => matches(p, ["title", "lead", "body", "tags"], q));
    const total = sv.length + pj.length + cs.length + ps.length;
    const grp = (t, n, html) => (n ? `<div style="margin-bottom:2rem">${secHead("", `${esc(t)} <small style="font-size:.8rem;color:var(--muted)">${fa(n)}</small>`, "", null)}${html}</div>` : "");
    body.innerHTML = `<div class="wrap">${form}<p class="result-count" aria-live="polite">${fa(total)} نتیجه</p>${total ? "" : `<p class="empty">نتیجه‌ای پیدا نشد.</p>`}
      ${grp("خدمات", sv.length, `<div class="svc-row">${sv.map(svcCard).join("")}</div>`)}
      ${grp("نمونه‌کارها", pj.length, `<div class="pgrid">${pj.map(pcard).join("")}</div>`)}
      ${grp("کارگاه‌ها", cs.length, `<div class="cgrid">${cs.map(courseCard).join("")}</div>`)}
      ${grp("تازه‌ها", ps.length, `<div class="ngrid">${ps.map(ncard).join("")}</div>`)}</div>`;
  }

  const PAGES = { home: renderHome, services: renderServices, portfolio: renderPortfolio, project: renderProject, academy: renderAcademy, news: renderNews, post: renderPost, about: renderAbout, contact: renderContact, search: renderSearch,
    notfound: () => { main.innerHTML = notFound("صفحه", "index.html", "صفحهٔ اصلی"); } };
  if (main && PAGES[page]) PAGES[page]();
  renderHeader();
  renderFooter();
  bindForms();
  if (location.hash) { const t = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (t) setTimeout(() => t.scrollIntoView(), 0); }
})();
