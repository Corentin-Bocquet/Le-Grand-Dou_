/* ============================================================
   LE GRAND DOU : comportement du site
   ============================================================ */
(function () {
  "use strict";
  var G = window.GD, root = document.documentElement;
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.from((c || document).querySelectorAll(s)); };
  var state = { season: root.getAttribute("data-season"), lang: root.lang === "en" ? "en" : "fr" };
  var onLang = [], onSeason = [];

  /* ---------- Outils ---------- */
  function t(k) { return (G.ui[state.lang] || G.ui.fr)[k] || ""; }
  function L(v) { return v == null ? "" : typeof v === "string" || Array.isArray(v) ? v : v[state.lang] || v.fr; }
  function S(v) { return v && typeof v === "object" && !Array.isArray(v) ? v[state.season] || v.winter : v; }
  function img(n, big) { return "assets/img/" + n + (big ? "" : "-sm") + ".webp"; }
  function icon(id, pre) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><use href="#' + (pre || "i-") + id + '"/></svg>'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function ok(n) { return !n.season || n.season === state.season; }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} return null; }
  function seen(el, fn, margin) { if (!("IntersectionObserver" in window)) return fn(); var o = new IntersectionObserver(function (e) { if (e.some(function (x) { return x.isIntersecting; })) { o.disconnect(); fn(); } }, { rootMargin: margin || "300px" }); o.observe(el); }
  var android = /android/i.test(navigator.userAgent);
  var ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  function setSeg(el, i) { el.setAttribute("data-pos", i); $$("button", el).forEach(function (b, k) { b.setAttribute("aria-pressed", String(k === i)); }); }
  var toastT;
  function toast(m) { var e = $("#toast"); e.textContent = m; e.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(function () { e.classList.remove("on"); }, 2200); }
  function copy(txt, msg) {
    function old() { var a = document.createElement("textarea"); a.value = txt; a.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); toast(msg); } catch (e) {} a.remove(); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(function () { toast(msg); }, old); else old();
  }
  function goTo(el) { el.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" }); }

  /* ---------- Modales : focus, clavier, fond fige ---------- */
  var opener = null;
  function openModal(m, focus) { if (!$(".modal.open")) opener = document.activeElement; m.classList.add("open"); document.body.classList.add("locked"); setTimeout(function () { (focus || $("[data-close]", m)).focus(); }, 40); }
  function closeModal() { var m = $(".modal.open"); if (!m) return; m.classList.remove("open"); document.body.classList.remove("locked"); if (m.id === "videoModal") $("#videoSlot").innerHTML = ""; if (opener && opener.isConnected) opener.focus({ preventScroll: true }); opener = null; }
  $$(".modal").forEach(function (m) { m.addEventListener("click", function (e) { if (e.target === m || e.target.closest("[data-close]")) closeModal(); }); });
  document.addEventListener("keydown", function (e) {
    var m = $(".modal.open"); if (!m) return;
    if (e.key === "Escape") { e.preventDefault(); closeModal(); }
    if (e.key === "Tab") { var f = $$("button, input, iframe, a[href]", m).filter(function (x) { return x.offsetParent !== null; }); if (!f.length) return; var a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  });

  /* ---------- Galerie plein ecran ---------- */
  var LB = (function () {
    var m = $("#lightbox"), im = $("figure img", m), cap = $("figcaption", m), th = $(".thumbs", m), list = [], i = 0, title = "", x0 = null;
    function show(k) {
      i = (k + list.length) % list.length; im.src = img(list[i], true); im.alt = title; cap.textContent = title + (list.length > 1 ? " · " + (i + 1) + " / " + list.length : "");
      $$("button", th).forEach(function (b, n) { b.setAttribute("aria-current", String(n === i)); if (n === i) th.scrollTo({ left: b.offsetLeft - th.clientWidth / 2 + 34, behavior: "smooth" }); });
      if (list.length > 1) new Image().src = img(list[(i + 1) % list.length], true);
    }
    $(".prev", m).addEventListener("click", function () { show(i - 1); }); $(".next", m).addEventListener("click", function () { show(i + 1); });
    th.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) show(+b.dataset.i); });
    document.addEventListener("keydown", function (e) { if (!m.classList.contains("open") || list.length < 2) return; if (e.key === "ArrowLeft") show(i - 1); if (e.key === "ArrowRight") show(i + 1); });
    m.addEventListener("pointerdown", function (e) { x0 = e.target.closest(".thumbs") ? null : e.clientX; });
    m.addEventListener("pointerup", function (e) { if (x0 === null) return; var d = e.clientX - x0; x0 = null; if (Math.abs(d) > 45 && list.length > 1) show(i + (d < 0 ? 1 : -1)); });
    im.draggable = false;
    return { open: function (l, k, ttl) {
      list = l; title = ttl; var many = l.length > 1; $(".prev", m).hidden = $(".next", m).hidden = th.hidden = !many;
      $(".prev", m).style.display = $(".next", m).style.display = many ? "" : "none";
      th.innerHTML = many ? l.map(function (n, j) { return '<button type="button" data-i="' + j + '" aria-label="Photo ' + (j + 1) + '"><img src="' + img(n) + '" alt=""></button>'; }).join("") : "";
      openModal(m); show(k || 0);
    } };
  })();
  function roomNode(id) { return G.explore[0].children.find(function (n) { return n.id === id; }); }
  $$("[data-zoom]").forEach(function (b) { b.addEventListener("click", function () { var n = roomNode(b.dataset.zoom); LB.open(S(n.gallery), 0, L(n.title)); }); });

  /* ============================================================
     SAISON ET LANGUE
     ============================================================ */
  function applyLang() {
    root.lang = state.lang;
    $$("[data-i18n]").forEach(function (e) { e.textContent = t(e.dataset.i18n); });
    $$("[data-i18n-aria]").forEach(function (e) { e.setAttribute("aria-label", t(e.dataset.i18nAria)); });
    $("#q").placeholder = t("search.ph"); $("#city").placeholder = t("trip.ph");
    setSeg($("#langSeg"), state.lang === "fr" ? 0 : 1);
    document.title = state.lang === "fr" ? "Le Grand Dou · Appartement à Méribel-Mottaret" : "Le Grand Dou · Apartment in Méribel-Mottaret";
    onLang.forEach(function (f) { f(); });
  }
  $("#langSeg").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b || b.dataset.lang === state.lang) return; state.lang = b.dataset.lang; store("gd-lang", state.lang); applyLang(); });

  function applySeason(s) {
    state.season = s; root.setAttribute("data-season", s); setSeg($("#seasonSeg"), s === "winter" ? 0 : 1);
    $$("[data-season-img]").forEach(function (e) { e.src = img(e.dataset.seasonImg.split("|")[s === "winter" ? 0 : 1], true); });
    $('meta[name="theme-color"]').content = s === "winter" ? "#34241a" : "#0e3a42";
    $("#actTile").href = "https://www.meribel.net/" + (s === "winter" ? "activites-hiver/" : "activites-ete/");
    $("#slopesTile").href = s === "winter" ? "https://www.les3vallees.com/fr/live/ouverture-des-pistes-et-remontees" : "https://www.meribel.net/station-ete/remontees-mecaniques-ete/";
    onSeason.forEach(function (f) { f(); });
  }
  var switching = false;
  function switchSeason(s, x, y) {
    if (s === state.season || switching) return;
    try { sessionStorage.setItem("gd-season", s); } catch (e) {}
    if (still) return applySeason(s);
    switching = true;
    var r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    function show() { var w = document.createElement("div"); w.className = "season-word"; w.textContent = t("season." + s); w.setAttribute("aria-hidden", "true"); document.body.appendChild(w); setTimeout(function () { w.remove(); }, 1500); burst(s, x, y); }
    function end() { switching = false; }
    if (document.startViewTransition) {
      var v = document.startViewTransition(function () { applySeason(s); });
      v.ready.then(function () { show(); root.animate({ clipPath: ["circle(0 at " + x + "px " + y + "px)", "circle(" + r + "px at " + x + "px " + y + "px)"] }, { duration: 1050, easing: "cubic-bezier(.65,0,.2,1)", pseudoElement: "::view-transition-new(root)" }); }, function () {});
      v.finished.then(end, end);
    } else { show(); setTimeout(function () { applySeason(s); end(); }, 380); }
  }
  $("#seasonSeg").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; var r = b.getBoundingClientRect(); switchSeason(b.dataset.season, r.left + r.width / 2, r.top + r.height / 2); });
  function burst(s, x, y) {
    var c = document.createElement("canvas"), d = Math.min(2, devicePixelRatio || 1), P = [], t0 = performance.now(), last = t0; c.className = "burst"; c.width = innerWidth * d; c.height = innerHeight * d; document.body.appendChild(c);
    var g = c.getContext("2d"); g.scale(d, d);
    for (var i = 0; i < (innerWidth < 700 ? 70 : 130); i++) { var a = Math.random() * 6.283, v = 2 + Math.random() * 12; P.push([x, y, Math.cos(a) * v, Math.sin(a) * v, 1.5 + Math.random() * 3.5]); }
    g.fillStyle = s === "winter" ? "#fff" : "#ffd36b";
    (function f(now) { var k = (now - t0) / 1400, dt = Math.min(3, (now - last) / 16.7); last = now; g.clearRect(0, 0, innerWidth, innerHeight); g.globalAlpha = Math.max(0, 1 - k); P.forEach(function (p) { p[2] *= Math.pow(.97, dt); p[3] = p[3] * Math.pow(.97, dt) + (s === "winter" ? .07 : -.02) * dt; p[0] += p[2] * dt; p[1] += p[3] * dt; g.beginPath(); g.arc(p[0], p[1], p[4], 0, 6.283); g.fill(); }); if (k < 1) requestAnimationFrame(f); else c.remove(); })(t0);
  }

  /* ---------- Neige et poussieres de lumiere ---------- */
  (function () {
    if (still) return;
    var c = $("#fx"), g = c.getContext("2d"), P = [], w = 0, h = 0, on = false, vis = false, last = 0;
    function mk(any) { var win = state.season === "winter", z = Math.random(); return { x: Math.random() * w, y: any ? Math.random() * h : win ? -8 : h + 8, r: win ? .8 + z * 2.6 : .7 + z * 1.7, v: win ? .35 + z * 1.1 : -.12 - z * .35, s: Math.random() * 6.28, a: win ? .35 + z * .55 : .3 + z * .5 }; }
    function seed() { P = []; var n = state.season === "winter" ? w / 11 : w / 30; for (var i = 0; i < clamp(n, 24, 130); i++) P.push(mk(true)); }
    function size() { var d = Math.min(2, devicePixelRatio || 1), W = c.clientWidth, H = c.clientHeight; if (W === w && Math.abs(H - h) < 120 && w) return; w = W; h = H; c.width = w * d; c.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); seed(); }
    function tick(now) { if (!on) return; var dt = Math.min(3, (now - last) / 16.7); last = now; g.clearRect(0, 0, w, h); var win = state.season === "winter"; g.fillStyle = win ? "#fff" : "#ffe08a"; for (var i = 0; i < P.length; i++) { var p = P[i]; p.s += .012 * dt; p.y += p.v * dt; p.x += Math.sin(p.s) * .4 * dt; if (p.y > h + 10 || p.y < -10) P[i] = mk(false); g.globalAlpha = win ? p.a : p.a * (.6 + .4 * Math.sin(p.s * 3)); g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.283); g.fill(); } requestAnimationFrame(tick); }
    function play() { var go = vis && !document.hidden; if (go && !on) { on = true; last = performance.now(); requestAnimationFrame(tick); } on = go; }
    size(); addEventListener("resize", size); onSeason.push(seed);
    new IntersectionObserver(function (e) { vis = e[0].isIntersecting; play(); }).observe(c); document.addEventListener("visibilitychange", play);
  })();

  /* ---------- Defilement : titre qui descend derriere les sapins, barre, sections ---------- */
  (function () {
    var sc = $$(".scene"), ti = $("#heroTitle"), nav = $("#nav"), bar = $("#progress"), wait = false, links = $$('.nav-links a, .dock a'), secs = ["sejour", "explorer", "direct", "preparer", "infos"].map(function (i) { return document.getElementById(i); });
    function up() {
      wait = false; var y = scrollY, H = innerHeight; nav.classList.toggle("scrolled", y > 30);
      bar.style.transform = "scaleX(" + clamp(y / Math.max(1, root.scrollHeight - H), 0, 1) + ")";
      if (!still && y < H * 1.1) { sc.forEach(function (s) { s.style.transform = "translate3d(0," + y * .16 + "px,0) scale(" + (1 + y / H * .07) + ")"; }); ti.style.transform = "translate3d(" + y * .05 + "px," + y * .62 + "px,0)"; }
      var id = ""; secs.forEach(function (s) { if (s.getBoundingClientRect().top < H * .45) id = s.id; });
      links.forEach(function (a) { var on = a.getAttribute("href") === "#" + id; a.classList.toggle("on", on); if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
    }
    function q() { if (!wait) { wait = true; requestAnimationFrame(up); } }
    addEventListener("scroll", q, { passive: true }); addEventListener("resize", q); up();
  })();
  (function () {
    var els = $$("[data-reveal]"); if (still || !("IntersectionObserver" in window)) return els.forEach(function (e) { e.classList.add("in"); });
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (!x.isIntersecting) return; io.unobserve(x.target); x.target.classList.add("in"); }); }, { threshold: .08, rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (e) { io.observe(e); });
  })();

  /* ============================================================
     PLAN INTERACTIF
     ============================================================ */
  (function () {
    var box = $("#plan"), im = $("#tourImg"), cur = "sejour";
    /* plan schematique a l'horizontale : x = longueur du logement, y = largeur (etiree pour la lisibilite) */
    function draw() {
      var sm = innerWidth < 861, K = sm ? 1.6 : 1.3, fs = sm ? 36 : 27;
      function R(r) { return { x: r[1], y: (315 - r[0] - r[2]) * K, w: r[3], h: r[2] * K }; }
      function rect(r, cls) { var b = R(r); return '<rect class="' + cls + '" x="' + b.x + '" y="' + b.y + '" width="' + b.w + '" height="' + b.h + '" rx="7"/>'; }
      var h = '<svg class="plan" viewBox="-6 -6 1092 ' + (487 * K + 12) + '" role="group" aria-label="' + esc(t("plan.title")) + '">' + rect([0, 0, 315, 928], "wall") + rect([-172, 943, 487, 133], "wall");
      h += '<g transform="scale(1 ' + K + ')"><path class="thin" vector-effect="non-scaling-stroke" d="M190 0V315M252 168V315M252 168H556M395 168V315M470 168V315M556 0V50M556 120V315"/></g>';
      G.rooms.forEach(function (r) {
        var n = roomNode(r.id), b = R(r.r), on = r.id === cur, cx = b.x + b.w / 2, cy = b.y + b.h / 2, name = L(n.pill), turn = b.h > b.w * 1.5, room = turn ? b.h : b.w, words = name.length * fs * .56 > room - 12 ? name.split(" ") : [name], tall = turn ? b.w : b.h, lines = words.concat(!sm && r.m && tall > (words.length + 1) * 30 ? [r.m] : []);
        h += '<g class="room' + (on ? " on" : "") + '" data-id="' + r.id + '" tabindex="0" role="button" aria-pressed="' + on + '" aria-label="' + esc(name + (r.m ? ", " + r.m : "")) + '">' + rect(r.r, "") + "<g" + (turn ? ' transform="rotate(-90 ' + cx + " " + cy + ')"' : "") + ">";
        lines.forEach(function (w, i) { h += '<text style="font-size:' + (w === r.m ? fs * .8 : fs) + 'px" x="' + cx + '" y="' + (cy + fs * .36 + (i - (lines.length - 1) / 2) * fs * 1.1) + '"' + (w === r.m ? ' class="m"' : "") + ">" + esc(w) + "</text>"; }); h += "</g></g>";
      });
      box.innerHTML = h + "</svg>";
      var n = roomNode(cur), g = S(n.gallery); $("#tourName").textContent = L(n.title); $("#tourText").textContent = L(n.text); $("#tourCount").textContent = t("plan.photos") + " (" + g.length + ")";
      var src = img(S(n.img), true); if (im.getAttribute("src") !== src) { im.style.opacity = 0; var p = new Image(); p.onload = p.onerror = function () { im.src = src; im.style.opacity = 1; }; p.src = src; } im.alt = L(n.title);
    }
    function pick(e) { var g = e.target.closest(".room"); if (!g) return; cur = g.dataset.id; draw(); return true; }
    box.addEventListener("click", pick); box.addEventListener("keydown", function (e) { if (e.key !== "Enter" && e.key !== " ") return; if (pick(e)) { e.preventDefault(); $('.room[data-id="' + cur + '"]', box).focus(); } });
    $("#tourPhoto").addEventListener("click", function () { var n = roomNode(cur); LB.open(S(n.gallery), 0, L(n.title)); });
    onLang.push(draw); onSeason.push(draw); var lastW = innerWidth; addEventListener("resize", function () { if ((lastW < 861) !== (innerWidth < 861)) draw(); lastW = innerWidth; });
  })();

  /* ============================================================
     EXPLORATEUR : carrousels imbriques, adresses partageables (#/venir/train)
     ============================================================ */
  var X = (function () {
    var stage = $("#stage"), pills = $("#pills"), crumbs = $("#crumbs"), det = $("#detail");
    var stack = [{ node: null, i: 0 }], cards = [], touched = false;
    function cur() { return stack[stack.length - 1]; }
    function itemsOf(l) { if (!l.node) return G.explore.filter(ok); if (l.photos) return S(l.node.gallery).map(function (p, i) { return { id: String(i + 1), img: p, photo: true, parent: l.node, pill: String(i + 1) }; }); return l.node.children.filter(ok); }
    function items() { return itemsOf(cur()); }
    function kind(n) { return n.photo ? "photo" : n.children ? "children" : n.gallery ? "gallery" : n.action || (n.href ? "link" : "info"); }
    var GO = { photo: "plus", children: "arrow", gallery: "photo", app: "app", link: "ext", info: "down" };
    function sub(n, k) { if (n.meta) return L(n.meta); if (k === "children") { var c = n.children.filter(ok).length; return c + (state.lang === "fr" ? " rubriques" : " topics"); } if (k === "gallery") { var g = S(n.gallery).length; return g + (g > 1 ? " photos" : " photo"); } if (k === "link") return /meribel\.net/.test(n.href) ? "meribel.net" : /les3vallees/.test(n.href) ? "les3vallees.com" : ""; return ""; }
    function loop(n) { return n >= 5; }

    /* --- adresse --- */
    function path() { var p = stack.slice(1).map(function (l) { return l.photos ? null : l.node.id; }).filter(Boolean), last = cur(); if (last.photos) p.push(last.node.id, "photos"); else { var n = items()[last.i]; if (n) p.push(n.id); } return "#/" + p.join("/"); }
    function url(push) { if (!touched) return; try { history[push ? "pushState" : "replaceState"](null, "", path()); } catch (e) {} }
    function parse(h) {
      var p = decodeURIComponent(h.replace(/^#\/?/, "")).split("/").filter(Boolean), st = [{ node: null, i: 0 }], all = G.explore;
      for (var k = 0; k < p.length; k++) {
        if (p[k] === "photos" && st.length) { var l = st[st.length - 1], n = itemsOf(l)[l.i]; if (n && n.gallery) st.push({ node: n, photos: true, i: 0 }); break; }
        var node = all.find(function (x) { return x.id === p[k]; }); if (!node) break;
        if (!ok(node)) applySeasonQuiet(node.season);
        var lv = st[st.length - 1]; lv.i = Math.max(0, itemsOf(lv).indexOf(node));
        if (k < p.length - 1 && p[k + 1] !== "photos" && node.children) { st.push({ node: node, i: 0 }); all = node.children; }
      }
      return st;
    }
    function applySeasonQuiet(s) { try { sessionStorage.setItem("gd-season", s); } catch (e) {} if (s !== state.season) applySeason(s); }

    /* --- rendu --- */
    function render(anim) {
      var l = cur(), list = items(); while (!list.length && stack.length > 1) { stack.pop(); l = cur(); list = items(); } l.i = clamp(l.i, 0, list.length - 1);
      var h = ""; if (stack.length > 1) { h = '<button class="bubble on-light sm" type="button" data-d="' + (stack.length - 2) + '" aria-label="' + esc(t("explore.back")) + '">' + icon("left") + '</button><button type="button" data-d="0">' + esc(t("explore.home")) + "</button>"; for (var d = 1; d < stack.length; d++) { var nm = esc(L(stack[d].node.pill)); h += '<span class="sep" aria-hidden="true">/</span>' + (d === stack.length - 1 ? '<span class="cur" aria-current="page">' + nm + "</span>" : '<button type="button" data-d="' + d + '">' + nm + "</button>"); } } crumbs.innerHTML = h;
      pills.innerHTML = list.map(function (n, i) { return '<button class="pill" type="button" data-i="' + i + '">' + esc(L(n.pill)) + "</button>"; }).join("");
      stage.innerHTML = list.map(function (n, i) { var k = kind(n), im = S(n.img), s = sub(n, k); return '<button class="card' + (n.photo ? " photo" : "") + (im === "plan" ? " contain" : "") + '" type="button" data-i="' + i + '" aria-label="' + esc(n.photo ? "Photo " + n.pill : L(n.title) + (s ? ", " + s : "")) + '"><img src="' + img(im) + '" srcset="' + img(im) + " 800w, " + img(im, true) + ' 1400w" sizes="(max-width:860px) 72vw, 432px" alt="" draggable="false" decoding="async"><span class="cap glass"><span><b>' + esc(L(n.pill)) + "</b>" + (s ? "<small>" + esc(s) + "</small>" : "") + '</span><span class="go">' + icon(GO[k]) + "</span></span></button>"; }).join("");
      cards = $$(".card", stage); stage.setAttribute("aria-label", l.node ? L(l.node.title) : t("explore.home"));
      if (anim && !still) { stage.classList.add("instant"); cards.forEach(function (c) { c.style.transform = "translate3d(0,0,0) scale(.72)"; c.style.opacity = 0; }); void stage.offsetWidth; stage.classList.remove("instant"); }
      layout(0);
    }
    function gap() { var w = cards[0] ? cards[0].offsetWidth : 400; return innerWidth < 860 ? w * .83 : w * .69; }
    function layout(dx) {
      var l = cur(), n = cards.length, g = gap(), sh = dx / g;
      cards.forEach(function (c, i) {
        var o = i - l.i; if (loop(n)) { o = ((o % n) + n) % n; if (o + sh > n / 2) o -= n; } o += sh; var a = Math.abs(o), sc = a < 1 ? 1 - a * .18 : Math.max(.4, .82 - (a - 1) * .14), far = a > 2.9;
        var was = +c.dataset.o || 0; c.dataset.o = o; var jump = !dx && Math.abs(was - o) > n / 2; if (jump) c.style.transition = "none";
        c.style.transform = "translate3d(" + Math.sign(o) * (Math.min(a, 1) * g + Math.max(0, a - 1) * g * .8) + "px,0,0) scale(" + sc + ")"; c.style.zIndex = 50 - Math.round(a * 10); c.style.opacity = far ? 0 : clamp(3.3 - a, 0, 1); c.style.visibility = far ? "hidden" : ""; c.style.setProperty("--dim", Math.min(.42, a * .2));
        if (jump) { void c.offsetWidth; c.style.transition = ""; }
        var mid = a < .02; c.classList.toggle("center", mid); c.tabIndex = mid ? 0 : -1; if (mid) c.removeAttribute("aria-hidden"); else c.setAttribute("aria-hidden", "true");
      });
      if (dx) return;
      $$(".pill", pills).forEach(function (p, i) { p.setAttribute("aria-pressed", String(i === l.i)); if (i === l.i && pills.scrollWidth > pills.clientWidth) pills.scrollTo({ left: p.offsetLeft - pills.offsetLeft - pills.clientWidth / 2 + p.offsetWidth / 2, behavior: "smooth" }); });
      $("#prev").disabled = !loop(n) && l.i <= 0; $("#next").disabled = !loop(n) && l.i >= n - 1; detail();
    }

    /* --- fiche --- */
    function isOpen(h) { var p = paris(), d = p.y + "-" + p.m + "-" + p.d; if (d < h.from || d > h.to) return null; var now = p.h + p.min / 60; return h.slots.some(function (s) { return now >= s[0] && now < s[1]; }); }
    function btn(l, prim) { var ext = /^http/.test(l.href); return '<a class="link-btn' + (prim ? " primary" : "") + '" href="' + esc(l.href) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + icon(l.icon || "ext") + "<span>" + esc(L(l.label)) + "</span></a>"; }
    function act(ic, label) { return '<button class="link-btn primary" type="button" data-act>' + icon(ic) + "<span>" + esc(label) + "</span></button>"; }
    function detail() {
      var n = items()[cur().i]; if (!n) return; var s = n.photo ? n.parent : n, k = kind(n), fr = state.lang === "fr", h = "", b = "";
      if (n.hours) { var o = isOpen(n.hours); if (o !== null) b = '<span class="badge ' + (o ? "open" : "shut") + '">' + (o ? (fr ? "Ouvert maintenant" : "Open now") : (fr ? "Fermé maintenant" : "Closed now")) + "</span>"; }
      h = '<div><h3 class="h-sub">' + esc(L(s.title)) + b + "</h3>" + (s.meta ? '<p class="meta">' + icon("pin") + esc(L(s.meta)) + "</p>" : "") + (s.text ? "<p>" + esc(L(s.text)) + "</p>" : "") + "</div>";
      var a = []; if (k === "children") a.push(act("arrow", fr ? "Entrer" : "Step inside")); if (k === "gallery") a.push(act("photo", t("plan.photos"))); if (k === "photo") a.push(act("plus", fr ? "Plein écran" : "Full screen"));
      if (k === "link") a.push(btn({ href: n.href, icon: /maps/.test(n.href) ? "pin" : "ext", label: /maps/.test(n.href) ? (fr ? "Itinéraire" : "Directions") : /meribel\.net/.test(n.href) ? (fr ? "Voir sur meribel.net" : "See on meribel.net") : (fr ? "Ouvrir la page" : "Open the page") }, true));
      if (k === "app") { if (!android) a.push(btn({ href: G.apps.ios, icon: "app", label: "App Store" }, true)); if (!ios) a.push(btn({ href: G.apps.android, icon: "app", label: "Google Play" }, true)); }
      if (!n.photo) (n.links || []).forEach(function (x) { a.push(btn(x)); });
      a.push('<button class="link-btn" type="button" data-share>' + icon("share") + "<span>" + esc(t("explore.share")) + "</span></button>");
      h += '<div class="links">' + a.join("") + "</div>"; var li = L(s.list), guide = stack[1] && stack[1].node.id === "notices";
      if (li && li.length) h += '<ul class="list">' + li.map(function (x, i) { return "<li>" + (guide ? '<span class="n">' + (i + 1) + "</span>" : icon("check")) + "<span>" + esc(x) + "</span></li>"; }).join("") + "</ul>";
      det.innerHTML = h;
    }

    /* --- actions --- */
    function go(i) { var n = cards.length, l = cur(); l.i = loop(n) ? ((i % n) + n) % n : clamp(i, 0, n - 1); layout(0); touched = true; url(false); }
    function enter(n, photos) { touched = true; stack.push({ node: n, photos: photos, i: 0 }); render(true); url(true); }
    function activate(n) { var k = kind(n); if (k === "children") enter(n); else if (k === "gallery") enter(n, true); else if (k === "photo") LB.open(S(n.parent.gallery), +n.id - 1, L(n.parent.title)); else if (k === "link") open(n.href, "_blank", "noopener"); else { var r = det.getBoundingClientRect(); if (r.bottom > innerHeight - 90) scrollBy({ top: r.bottom - innerHeight + 110, behavior: still ? "auto" : "smooth" }); det.classList.remove("flash"); void det.offsetWidth; det.classList.add("flash"); } }
    function up(d) { stack.length = d + 1; touched = true; render(true); url(true); }
    function hit(i) { if (i === cur().i) activate(items()[i]); else go(i); }
    pills.addEventListener("click", function (e) { var b = e.target.closest(".pill"); if (b) hit(+b.dataset.i); });
    crumbs.addEventListener("click", function (e) { var b = e.target.closest("[data-d]"); if (b) { up(+b.dataset.d); var f = $(".bubble", crumbs) || $(".card.center", stage); if (f) f.focus({ preventScroll: true }); } });
    det.addEventListener("click", function (e) { if (e.target.closest("[data-act]")) activate(items()[cur().i]); if (e.target.closest("[data-share]")) { var u = location.href.split("#")[0] + path(), n = items()[cur().i], ti = "Le Grand Dou · " + L((n.parent || n).title); if (navigator.share && matchMedia("(pointer: coarse)").matches) navigator.share({ title: ti, url: u }).catch(function () {}); else copy(u, t("explore.copied")); } });
    $("#prev").addEventListener("click", function () { go(cur().i - 1); }); $("#next").addEventListener("click", function () { go(cur().i + 1); });
    stage.addEventListener("keydown", function (e) { var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (d) { e.preventDefault(); go(cur().i + d); var c = $(".card.center", stage); if (c) c.focus({ preventScroll: true }); } if (e.key === "Escape" && stack.length > 1) up(stack.length - 2); });
    /* glisser */
    var sx = 0, sy = 0, dx = 0, st = 0, drag = false, moved = false, id = null;
    stage.addEventListener("pointerdown", function (e) { if (e.button) return; drag = true; moved = false; dx = 0; sx = e.clientX; sy = e.clientY; st = e.timeStamp; id = e.pointerId; });
    stage.addEventListener("pointermove", function (e) { if (!drag || e.pointerId !== id) return; var d = e.clientX - sx; if (!moved && Math.abs(d) > 7 && Math.abs(d) > Math.abs(e.clientY - sy)) { moved = true; stage.classList.add("dragging"); try { stage.setPointerCapture(id); } catch (x) {} } if (moved) { var n = cards.length, i = cur().i, end = !loop(n) && ((i === 0 && d > 0) || (i === n - 1 && d < 0)); dx = end ? d * .3 : d; layout(dx || .01); } });
    function stop(e) { if (!drag || e.pointerId !== id) return; drag = false; stage.classList.remove("dragging"); if (!moved) return; var v = dx / Math.max(1, e.timeStamp - st), s = Math.round(-dx / gap()); if (!s && (Math.abs(dx) > 50 || Math.abs(v) > .35)) s = dx < 0 ? 1 : -1; go(cur().i + s); }
    stage.addEventListener("pointerup", stop); stage.addEventListener("pointercancel", stop);
    stage.addEventListener("click", function (e) { if (moved) { moved = false; return; } var c = e.target.closest(".card"); if (c) hit(+c.dataset.i); });
    /* pave tactile horizontal */
    var acc = 0, lock = 0; stage.addEventListener("wheel", function (e) { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); var n = Date.now(); if (n < lock) return; acc += e.deltaX; if (Math.abs(acc) > 50) { go(cur().i + Math.sign(acc)); acc = 0; lock = n + 380; } }, { passive: false });
    addEventListener("resize", function () { layout(0); });
    /* retour du navigateur */
    addEventListener("popstate", function () { if (/^#\//.test(location.hash)) { stack = parse(location.hash); render(true); } else if (!location.hash && stack.length > 1) { stack = [{ node: null, i: 0 }]; render(true); } });
    function openPath(p, quiet) { stack = parse("#/" + p); render(true); touched = true; url(true); if (!quiet) setTimeout(function () { goTo(crumbs.innerHTML ? crumbs : pills); }, 60); }
    $("#surprise").addEventListener("click", function () {
      var act = G.explore.find(function (n) { return n.id === "activites"; }), list = act.children.filter(ok), inside = cur().node === act; if (!inside) { stack = [{ node: null, i: G.explore.indexOf(act) }, { node: act, i: 0 }]; render(true); touched = true; url(true); }
      var target = Math.floor(Math.random() * list.length); if (target === cur().i) target = (target + 1) % list.length; if (still) return go(target);
      var steps = 6 + Math.floor(Math.random() * 4), from = target - steps, k = 0; (function spin() { go(from + k); if (k++ < steps) setTimeout(spin, 110 + k * k * 4); })();
    });
    onLang.push(function () { render(false); }); onSeason.push(function () { render(false); });
    return { start: function () { if (/^#\//.test(location.hash)) { stack = parse(location.hash); render(false); setTimeout(function () { goTo(crumbs.innerHTML ? crumbs : pills); }, 250); } }, open: openPath };
  })();

  /* ============================================================
     RECHERCHE
     ============================================================ */
  (function () {
    var m = $("#search"), q = $("#q"), out = $("#results"), idx = [], sel = 0, hits = [];
    var SYN = { pharmacie: "medicament ordonnance medicine drugstore", medecin: "docteur sante blessure doctor hurt", urgences: "secours accident samu pompier help", wifi: "wifi internet code reseau television tv", sherpa: "courses supermarche epicerie groceries", farto: "fromage traiteur cheese deli", navettes: "bus meribus navette shuttle", laverie: "linge laver machine laundry", poste: "argent retrait distributeur atm cash colis", voiture: "parking garer route neige chaines car", soirees: "raclette fondue pierrade crepes", raclette: "fondue pierrade crepes", location: "ski", "location-ski": "louer skis chaussures rental", horaires: "remontees telesiege ouverture fermeture lifts", pratique: "regles reglement animaux fumer depart arrivee rules pets", forfaits: "skipass ticket pass", linge: "serviettes draps shampoing towels", "office-tourisme": "information brochure", famille: "enfants kids bebe", patinoire: "glace skate" };
    function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe"); }
    function build() {
      idx = []; (function w(list, p, trail) { list.forEach(function (n) { var path = p.concat(n.id), name = L(n.title); idx.push({ name: name, where: trail || (n.children ? t("explore.label") : ""), img: S(n.img), path: path.join("/"), a: norm(name + " " + L(n.pill)), b: norm([L(n.text), [].concat(L(n.list)).join(" "), L(n.meta), SYN[n.id] || "", (n.links || []).map(function (l) { return L(l.label); }).join(" ")].join(" ")), off: !ok(n) }); if (n.children) w(n.children, path, L(n.pill)); }); })(G.explore, [], "");
      [["#direct", "live.title", "meteo temps neige soleil webcam weather", "domaine"], ["#preparer", "prep.title", "valise checklist compte rebours date itineraire packing", "tr-route"], ["#infos", "info.title", "carte plan adresse map", "pl-mottaret-ete"], ["#videos", "video.title", "film video reel", "village-nuit"]].forEach(function (r) { idx.push({ name: t(r[1]), where: "", img: r[3] === "village-nuit" ? "pl-rambler" : r[3], hash: r[0], a: norm(t(r[1])), b: r[2] }); });
    }
    function run() {
      var v = norm(q.value.trim()); sel = 0;
      if (!v) { hits = []; out.innerHTML = '<p class="find-hint">' + esc(t("search.hint")) + '</p><div class="pills">' + (state.lang === "fr" ? ["Pharmacie", "Navette", "Raclette", "Forfaits", "Taxi", "Wi-Fi", "Plan des pistes", "Parking"] : ["Pharmacy", "Shuttle", "Raclette", "Lift passes", "Taxi", "Wi-Fi", "Piste map", "Parking"]).map(function (x) { return '<button class="pill" type="button">' + x + "</button>"; }).join("") + "</div>"; return; }
      var w = v.split(/\s+/); hits = idx.map(function (r) { var s = 0; for (var i = 0; i < w.length; i++) { var k = w[i], p = r.a.indexOf(k) === 0 ? 12 : new RegExp("(^|[^a-z0-9])" + k.replace(/[^a-z0-9-]/g, ".")).test(r.a) ? 9 : r.a.indexOf(k) > -1 ? 5 : new RegExp("(^|[^a-z0-9])" + k.replace(/[^a-z0-9-]/g, ".")).test(r.b) ? 3 : 0; if (!p) return null; s += p; } return { r: r, s: s - (r.off ? 2 : 0) }; }).filter(Boolean).sort(function (a, b) { return b.s - a.s; }).slice(0, 12);
      out.innerHTML = hits.length ? hits.map(function (h, i) { return '<button class="hit' + (i ? "" : " sel") + '" type="button" data-i="' + i + '"><img src="' + img(h.r.img) + '" alt="" loading="lazy"><span><b>' + esc(h.r.name) + "</b>" + (h.r.where ? "<small>" + esc(h.r.where) + "</small>" : "") + "</span></button>"; }).join("") : '<p class="find-hint">' + esc(t("search.none")) + "</p>";
    }
    function pick(i) { var r = hits[i] && hits[i].r; if (!r) return; opener = null; closeModal(); if (r.hash) goTo($(r.hash)); else X.open(r.path); }
    function show() { build(); q.value = ""; run(); openModal(m, q); }
    $$("[data-search]").forEach(function (b) { b.addEventListener("click", show); });
    q.addEventListener("input", run);
    q.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); pick(sel); } if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (!hits.length) return; sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + hits.length) % hits.length; $$(".hit", out).forEach(function (h, i) { h.classList.toggle("sel", i === sel); if (i === sel) h.scrollIntoView({ block: "nearest" }); }); } });
    out.addEventListener("click", function (e) { var h = e.target.closest(".hit"), p = e.target.closest(".pill"); if (h) pick(+h.dataset.i); if (p) { q.value = p.textContent; run(); q.focus(); } });
    document.addEventListener("keydown", function (e) { if ($(".modal.open") || /input|textarea|select/i.test(document.activeElement.tagName)) return; if (e.key === "/" || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) { e.preventDefault(); show(); } });
  })();

  /* ============================================================
     HIVER / ETE : curseur de comparaison
     ============================================================ */
  (function () {
    var d = $("#duo"), r = $("input", d); function set() { d.style.setProperty("--p", r.value + "%"); }
    r.addEventListener("input", function () { d.classList.remove("ease"); d.dataset.used = 1; set(); });
    if (!still && "IntersectionObserver" in window) { var o = new IntersectionObserver(function (e) { if (!e[0].isIntersecting) return; o.disconnect(); d.classList.add("ease"); [[78, 300], [26, 1250], [50, 2200]].forEach(function (s) { setTimeout(function () { if (!d.dataset.used) { r.value = s[0]; set(); } }, s[1]); }); }, { threshold: .55 }); o.observe(d); }
  })();

  /* ============================================================
     EN DIRECT : heure de Paris et meteo (Open-Meteo)
     ============================================================ */
  function paris(d) { var o = {}; new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(d || new Date()).forEach(function (p) { o[p.type] = p.value; }); return { y: o.year, m: o.month, d: o.day, h: +o.hour, min: +o.minute }; }
  (function () {
    var box = $("#weather"), chip = $("#liveChip"), data = null, failed = false, loc = function () { return state.lang === "fr" ? "fr-FR" : "en-GB"; };
    var W = [[[0], "sun", "Grand soleil", "Clear sky"], [[1, 2], "part", "Éclaircies", "Sunny spells"], [[3], "cloud", "Couvert", "Overcast"], [[45, 48], "fog", "Brouillard", "Fog"], [[51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82], "rain", "Pluie", "Rain"], [[71, 73, 75, 77, 85, 86], "snow", "Neige", "Snow"], [[95, 96, 99], "storm", "Orage", "Thunderstorm"]];
    function wmo(c, night) { var r = W.find(function (x) { return x[0].indexOf(c) > -1; }) || W[2], f = state.lang === "fr"; if (night && r[1] === "sun") return ["moon", f ? "Ciel dégagé" : "Clear sky"]; return [r[1], f ? r[2] : r[3]]; }
    function deg(v) { return Math.round(v).toString().replace("-", "−") + "°"; }
    function idea(c) { var k = wmo(c)[0], w = state.season === "winter"; return k === "rain" || k === "storm" ? (w ? ["activites/parc-olympique"] : ["adresses/cinema"]) : k === "snow" ? [w ? "activites/raquettes" : "adresses/cinema"] : k === "fog" || k === "cloud" ? [w ? "activites/ski-de-fond" : "activites/vtt"] : [w ? "activites/ski" : "activites/randonnee"]; }
    function find(p) { var l = G.explore, n; p.split("/").forEach(function (i) { n = l.find(function (x) { return x.id === i; }); l = n.children || []; }); return n; }
    function clock() { $("#clock").textContent = new Intl.DateTimeFormat(loc(), { timeZone: "Europe/Paris", weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }).format(new Date()); $("#slopesText").textContent = t(state.season === "winter" ? "live.slopes.d" : "live.slopes.ds"); }
    function draw() {
      clock(); if (!data) { box.innerHTML = '<p class="w-msg">' + esc(t(failed ? "w.off" : "w.loading")) + (failed ? '<br><a href="https://www.les3vallees.com/fr/live/meteo" target="_blank" rel="noopener">' + esc(t("w.offlink")) + "</a>" : "") + "</p>"; return; }
      var c = data.current, D = data.daily, w = wmo(c.weather_code, !c.is_day), p = idea(c.weather_code)[0], f = [[t("w.feels"), deg(c.apparent_temperature)], [t("w.wind"), Math.round(c.wind_speed_10m) + " km/h"]];
      if (c.snow_depth > .01) f.push([t("w.snow"), Math.round(c.snow_depth * 100) + " cm"]); f.push([t("w.sun"), D.sunrise[0].slice(11) + " - " + D.sunset[0].slice(11)]);
      box.innerHTML = '<div class="w-now">' + icon(w[0], "w-") + "<strong>" + deg(c.temperature_2m) + "</strong><span>" + esc(w[1]) + '</span><dl class="w-facts">' + f.map(function (x) { return "<div><dt>" + esc(x[0]) + "</dt><dd>" + esc(x[1]) + "</dd></div>"; }).join("") + "</dl></div>" +
        '<ul class="w-days">' + D.time.map(function (d, i) { var x = wmo(D.weather_code[i]), s = D.snowfall_sum[i]; return "<li><b>" + esc(i ? new Intl.DateTimeFormat(loc(), { weekday: "short", timeZone: "UTC" }).format(new Date(d + "T12:00Z")) : state.lang === "fr" ? "auj." : "today") + "</b>" + icon(x[0], "w-") + '<span title="' + esc(x[1]) + '">' + deg(D.temperature_2m_max[i]) + "</span><small>" + deg(D.temperature_2m_min[i]) + "</small><small>" + (s >= 1 ? "+" + Math.round(s) + " cm" : "&nbsp;") + "</small></li>"; }).join("") + "</ul>" +
        '<div class="w-foot"><button class="link-btn" type="button" data-p="' + p + '">' + icon("compass") + "<span>" + esc(t("w.idea")) + " : " + esc(L(find(p).pill)) + '</span></button><a href="https://open-meteo.com/" target="_blank" rel="noopener">' + esc(t("w.credit")) + "</a></div>";
      chip.innerHTML = icon(w[0], "w-") + "<span><b>" + deg(c.temperature_2m) + " · " + esc(w[1]) + "</b><small>" + (state.lang === "fr" ? "En ce moment à Mottaret" : "Right now in Mottaret") + "</small></span>";
    }
    box.addEventListener("click", function (e) { var b = e.target.closest("[data-p]"); if (b) X.open(b.dataset.p); });
    var old = null, again = 0;
    function load() {
      try { var k = JSON.parse(store("gd-meteo")); if (k && Date.now() - k.at < 12e5) { data = k.d; return draw(); } if (k && Date.now() - k.at < 216e5) old = k.d; } catch (e) {}
      var ctl = "AbortController" in window ? new AbortController() : null, to = setTimeout(function () { if (ctl) ctl.abort(); }, 9000);
      fetch("https://api.open-meteo.com/v1/forecast?latitude=45.375&longitude=6.581&elevation=1750&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m,is_day,snow_depth&daily=weather_code,temperature_2m_max,temperature_2m_min,snowfall_sum,sunrise,sunset&timezone=Europe%2FParis&forecast_days=5", ctl ? { signal: ctl.signal } : {}).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) { if (!d.current || !d.daily) throw 0; data = d; store("gd-meteo", JSON.stringify({ at: Date.now(), d: d })); }).catch(function () { if (again++ < 2) { setTimeout(load, again * 5000); if (old) data = old; return; } failed = true; data = data || old; }).then(function () { clearTimeout(to); draw(); });
    }
    onLang.push(draw); onSeason.push(draw); setInterval(clock, 20000); load();
  })();

  /* ============================================================
     VIDEOS
     ============================================================ */
  (function () {
    var c = $("#videoCard"), base = "https://www.youtube-nocookie.com/embed/" + G.youtube;
    if (!still) seen(c, function () { var f = document.createElement("iframe"); f.src = base + "?autoplay=1&mute=1&loop=1&playlist=" + G.youtube + "&controls=0&playsinline=1&rel=0&disablekb=1&enablejsapi=1&origin=" + encodeURIComponent(location.origin); f.allow = "autoplay; encrypted-media"; f.title = "Méribel"; f.tabIndex = -1; f.setAttribute("aria-hidden", "true"); f.referrerPolicy = "strict-origin-when-cross-origin"; 
      /* la video n'apparait que lorsqu'elle joue vraiment, une fois les titres YouTube effaces */
      var tries = 0, ping; f.onload = function () { ping = setInterval(function () { if (tries++ > 20 || f.classList.contains("on")) return clearInterval(ping); f.contentWindow.postMessage('{"event":"listening","id":1}', "*"); }, 500); };
      addEventListener("message", function (e) { if (e.source !== f.contentWindow) return; var d; try { d = typeof e.data === "string" ? JSON.parse(e.data) : e.data; } catch (x) { return; } var st = d && d.info && typeof d.info === "object" ? d.info.playerState : d && d.event === "onStateChange" ? d.info : null; if (st === 1 && !f.dataset.p) { f.dataset.p = 1; setTimeout(function () { f.classList.add("on"); }, 3200); } });
      c.insertBefore(f, $("#playBtn")); }, "0px");
    c.addEventListener("click", function () { $("#videoSlot").innerHTML = '<iframe src="' + base + '?autoplay=1&playsinline=1&rel=0" title="Méribel, cœur des 3 Vallées" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>'; openModal($("#videoModal")); });
  })();
  (function () {
    var tr = $("#reels"), covers = ["act-hors-piste", "chalets-neige", "pl-esf", "sapins-neige", "act-snowboard", "lac-tueda-ete-2", "act-ski-rando"], auto = null, user = false;
    tr.innerHTML = G.reels.map(function (id, i) { return '<div class="reel" data-id="' + id + '"><button type="button"><img src="' + img(covers[i % covers.length]) + '" alt="" loading="lazy"><span class="bubble glass">' + icon("play") + '</span><span class="who">Instagram · ' + (i + 1) + " / " + G.reels.length + "</span></button></div>"; }).join("");
    tr.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; stop(); var r = b.parentNode, f = document.createElement("iframe"); f.src = "https://www.instagram.com/reel/" + r.dataset.id + "/embed/"; f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true; f.title = "Instagram"; f.setAttribute("scrolling", "no"); var a = document.createElement("a"); a.href = "https://www.instagram.com/reel/" + r.dataset.id + "/"; a.target = "_blank"; a.rel = "noopener"; a.innerHTML = icon("ext") + "<span>" + esc(t("reels.open")) + "</span>"; b.replaceWith(f, a); });
    function by(d) { tr.scrollBy({ left: d * ($(".reel", tr).offsetWidth + 16), behavior: still ? "auto" : "smooth" }); }
    function stop() { user = true; clearInterval(auto); auto = null; }
    $("#reelPrev").addEventListener("click", function () { stop(); by(-1); }); $("#reelNext").addEventListener("click", function () { stop(); by(1); });
    ["pointerdown", "wheel", "focusin"].forEach(function (v) { tr.addEventListener(v, stop, { passive: true }); });
    if (!still && "IntersectionObserver" in window) new IntersectionObserver(function (e) { clearInterval(auto); auto = null; if (e[0].isIntersecting && !user) auto = setInterval(function () { if (tr.scrollLeft + tr.clientWidth > tr.scrollWidth - 20) tr.scrollTo({ left: 0, behavior: "smooth" }); else by(1); }, 3800); }, { threshold: .4 }).observe(tr);
    onLang.push(function () { $$("button", tr).forEach(function (b, i) { b.setAttribute("aria-label", t("reels.play") + " " + (i + 1)); }); });
  })();

  /* ============================================================
     PREPARER : trajet, compte a rebours, valise, quantites
     ============================================================ */
  (function () {
    var city = $("#city"), seg = $("#dirSeg"), dir = "to", out = $("#tripLinks"), H = encodeURIComponent(G.dest), B = encodeURIComponent("Méribel, France"); city.value = store("gd-city") || "";
    function draw() {
      var c = encodeURIComponent(city.value.trim()), to = dir === "to", gm = function (m) { return "https://www.google.com/maps/dir/?api=1" + (to ? "&destination=" + H + (c ? "&origin=" + c : "") : "&origin=" + H + (c ? "&destination=" + c : "")) + "&travelmode=" + m; }, bla = "https://www.blablacar.fr/search?" + (to ? (c ? "fn=" + c + "&" : "") + "tn=" + B : "fn=" + B + (c ? "&tn=" + c : "")) + "&seats=1";
      out.innerHTML = [["car", "trip.car", gm("driving")], ["train", "trip.transit", gm("transit")], ["users", "trip.share", bla]].map(function (x) { return '<a href="' + esc(x[2]) + '" target="_blank" rel="noopener">' + icon(x[0]) + "<span>" + esc(t(x[1])) + "</span></a>"; }).join("") + '<a href="#/venir/taxi" data-taxi>' + icon("phone") + "<span>" + esc(t("trip.taxi")) + "</span></a>";
    }
    city.addEventListener("input", function () { store("gd-city", city.value); draw(); }); $("#trip").addEventListener("submit", function (e) { e.preventDefault(); city.blur(); });
    seg.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { dir = b.dataset.dir; setSeg(seg, dir === "to" ? 0 : 1); draw(); } });
    out.addEventListener("click", function (e) { if (e.target.closest("[data-taxi]")) { e.preventDefault(); X.open("venir/taxi"); } }); setSeg(seg, 0); onLang.push(draw);
  })();
  (function () {
    var a = $("#dIn"), z = $("#dOut"), out = $("#days"), ics = $("#ics"), DAY = 864e5, utc = function (s) { return Date.parse(s + "T00:00Z"); }, iso = function (n) { return new Date(n).toISOString().slice(0, 10); };
    a.value = store("gd-in") || ""; z.value = store("gd-out") || "";
    function draw() {
      var p = paris(), now = utc(p.y + "-" + p.m + "-" + p.d), i = a.value && utc(a.value), o = z.value && utc(z.value), fr = state.lang === "fr", n = i ? Math.round((i - now) / DAY) : 0, h = ""; z.min = i ? iso(i + DAY) : "";
      if (i) { if (n > 1) h = "<b>" + n + "</b> " + (fr ? "jours avant votre arrivée" : "days until you arrive"); else if (n === 1) h = fr ? "C'est <b>demain</b> !" : "It's <b>tomorrow</b>!"; else if (n === 0) h = fr ? "C'est <b>aujourd'hui</b>, bonne route !" : "It's <b>today</b>, safe travels!"; else if (o && o >= now) { var l = Math.round((o - now) / DAY); h = l ? (fr ? "Encore <b>" + l + "</b> " + (l > 1 ? "nuits" : "nuit") + " à profiter" : "<b>" + l + "</b> " + (l > 1 ? "nights" : "night") + " left to enjoy") : fr ? "Dernier jour : bon retour !" : "Last day: safe journey home!"; } else h = fr ? "À bientôt pour un prochain séjour" : "See you for another stay"; }
      out.innerHTML = h; ics.hidden = !(i && o && o > i);
    }
    a.addEventListener("change", function () { if (a.value && (!z.value || utc(z.value) <= utc(a.value))) { z.value = iso(utc(a.value) + 7 * DAY); store("gd-out", z.value); } store("gd-in", a.value || null); draw(); }); z.addEventListener("change", function () { store("gd-out", z.value || null); draw(); });
    ics.addEventListener("click", function () {
      var f = function (s) { return s.replace(/-/g, ""); }, b = new Blob([["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Le Grand Dou//FR", "BEGIN:VEVENT", "UID:" + f(a.value) + "@legranddou", "DTSTAMP:" + new Date().toISOString().replace(/[-:]|\.\d+/g, ""), "DTSTART;VALUE=DATE:" + f(a.value), "DTEND;VALUE=DATE:" + f(iso(utc(z.value) + DAY)), "SUMMARY:" + (state.lang === "fr" ? "Séjour au Grand Dou" : "Stay at Le Grand Dou"), "LOCATION:" + G.dest.replace(/,/g, "\\,"), "URL:" + location.href.split("#")[0], "END:VEVENT", "END:VCALENDAR"].join("\r\n")], { type: "text/calendar" }), l = document.createElement("a");
      l.href = URL.createObjectURL(b); l.download = "le-grand-dou.ics"; document.body.appendChild(l); l.click(); l.remove(); setTimeout(function () { URL.revokeObjectURL(l.href); }, 2000);
    }); onLang.push(draw);
  })();
  (function () {
    var ul = $("#pack"), done = {}; try { done = JSON.parse(store("gd-pack")) || {}; } catch (e) {}
    function all() { return ["common", state.season].reduce(function (r, k) { return r.concat(G.pack[k].map(function (x, i) { return [k + i, x]; })); }, []); }
    function ring() { var l = all(), n = l.filter(function (x) { return done[x[0]]; }).length; $("#packRing").style.setProperty("--v", n / l.length * 100 + "%"); $("#packRing b").textContent = n + "/" + l.length; }
    function draw() { ul.innerHTML = all().map(function (x) { return '<li><label><input type="checkbox" value="' + x[0] + '"' + (done[x[0]] ? " checked" : "") + "><i>" + icon("check") + "</i><span>" + esc(L(x[1])) + "</span></label></li>"; }).join(""); ring(); }
    ul.addEventListener("change", function (e) { if (e.target.checked) done[e.target.value] = 1; else delete done[e.target.value]; store("gd-pack", JSON.stringify(done)); ring(); }); $("#packReset").addEventListener("click", function () { done = {}; store("gd-pack", null); draw(); }); onLang.push(draw); onSeason.push(draw);
  })();
  (function () {
    var p = $("#menuPills"), n = 4, k = 0;
    function qty(v, u) { var x = v * n; if (u === "g" && x >= 1000) return [(x / 1000).toLocaleString(state.lang === "fr" ? "fr-FR" : "en-GB", { maximumFractionDigits: 1 }), "kg"]; if (u === "cl" && x >= 100) return [(x / 100).toLocaleString(state.lang === "fr" ? "fr-FR" : "en-GB", { maximumFractionDigits: 1 }), "L"]; return [x, u]; }
    function draw() { p.innerHTML = G.menus.map(function (m, i) { return '<button class="pill" type="button" data-i="' + i + '" aria-pressed="' + (i === k) + '">' + esc(L(m.n)) + "</button>"; }).join(""); $("#people").textContent = n; $("#less").disabled = n <= 1; $("#more").disabled = n >= 10; $("#menuList").innerHTML = G.menus[k].items.map(function (x) { var q = qty(x[0], x[1]); return "<div><dt>" + esc(L(x[2])) + "</dt><dd>" + q[0] + (q[1] ? "<small>" + q[1] + "</small>" : "") + "</dd></div>"; }).join(""); }
    p.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { k = +b.dataset.i; draw(); $$("button", p)[k].focus({ preventScroll: true }); } }); $("#less").addEventListener("click", function () { n = Math.max(1, n - 1); draw(); }); $("#more").addEventListener("click", function () { n = Math.min(10, n + 1); draw(); }); onLang.push(draw);
  })();

  /* ============================================================
     CARTE (Leaflet, charge a l'approche)
     ============================================================ */
  (function () {
    var box = $("#map"), cats = $("#cats"), cat = "all", map = null, M = [], IC = { eat: "users", shop: "bag", ski: "lift", care: "plus", info: "pin" };
    $("#routeBtn").href = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(G.dest); $("#appBtn").href = android ? G.apps.android : ios ? G.apps.ios : "https://www.meribel.net/informations-pratiques/navettes-meribus/"; $("#copyBtn").addEventListener("click", function () { copy(G.dest + ", France", t("info.copied")); });
    function pills() { cats.innerHTML = Object.keys(G.cats).map(function (k) { return '<button class="pill" type="button" data-k="' + k + '" aria-pressed="' + (k === cat) + '">' + esc(L(G.cats[k])) + "</button>"; }).join(""); }
    function filter() { M.forEach(function (m) { var e = m.mk.getElement(); if (e) { var off = cat !== "all" && m.p.cat !== cat; e.classList.toggle("off", off); e.tabIndex = off ? -1 : 0; } }); if (map) { map.closePopup(); var v = G.places.filter(function (p) { return cat === "all" || p.cat === cat; }).map(function (p) { return p.at; }); map.flyToBounds(window.L.latLngBounds(v.concat([G.home])), { padding: [56, 56], maxZoom: 18, duration: still ? 0 : .7 }); } }
    cats.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { cat = b.dataset.k; pills(); filter(); $('[data-k="' + cat + '"]', cats).focus({ preventScroll: true }); } });
    function pop(p) { return "<b>" + esc(L(p.n)) + '</b><button class="link-btn" type="button" data-go="' + p.go + '">' + icon("arrow") + "<span>" + (state.lang === "fr" ? "Voir la fiche" : "See details") + "</span></button>"; }
    function init() {
      var LF = window.L; if (!LF || map) return; map = LF.map(box, { scrollWheelZoom: false, zoomControl: false, attributionControl: true }); map.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>'); LF.control.zoom({ position: "topright" }).addTo(map);
      LF.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(map);
      map.fitBounds(LF.latLngBounds(G.places.map(function (p) { return p.at; }).concat([G.home])), { padding: [56, 56] });
      M = G.places.map(function (p) { var mk = LF.marker(p.at, { title: L(p.n), alt: L(p.n), icon: LF.divIcon({ className: "pin", html: icon(IC[p.cat]), iconSize: null }) }).addTo(map); mk.bindPopup(function () { return pop(p); }); return { p: p, mk: mk }; });
      LF.marker(G.home, { title: "Le Grand Dou", alt: "Le Grand Dou", zIndexOffset: 999, icon: LF.divIcon({ className: "pin home", html: $(".mark").outerHTML, iconSize: null }) }).addTo(map).bindPopup(function () { return "<b>Le Grand Dou</b>" + esc(t("ridge.home")); });
      function spread() {
        var P = M.map(function (m) { var p = map.latLngToLayerPoint(m.p.at); return { x: p.x, y: p.y, ox: p.x, oy: p.y, e: m.mk.getElement() }; });
        for (var k = 0; k < 60; k++) for (var i = 0; i < P.length; i++) for (var j = 0; j < i; j++) { var dx = P[i].x - P[j].x || .1, dy = P[i].y - P[j].y || .1, d = Math.hypot(dx, dy); if (d < 44) { var f = (44 - d) / d / 2; P[i].x += dx * f; P[i].y += dy * f; P[j].x -= dx * f; P[j].y -= dy * f; } }
        P.forEach(function (p) { p.e.style.setProperty("--dx", Math.round(p.x - p.ox) + "px"); p.e.style.setProperty("--dy", Math.round(p.y - p.oy) + "px"); });
      }
      map.on("zoomend", spread); spread();
      box.addEventListener("click", function (e) { var b = e.target.closest("[data-go]"); if (b) X.open(b.dataset.go); });
      if (matchMedia("(pointer: coarse)").matches) { map.dragging.disable(); var g = document.createElement("button"); g.type = "button"; g.className = "map-guard"; g.innerHTML = '<span class="chip glass-dark">' + esc(t("info.tap")) + "</span>"; g.addEventListener("click", function () { map.dragging.enable(); g.remove(); }); box.appendChild(g); onLang.push(function () { if (g.isConnected) g.firstChild.textContent = t("info.tap"); }); }
    }
    seen(box, function () { var c = document.createElement("link"); c.rel = "stylesheet"; c.href = "assets/vendor/leaflet.css"; document.head.insertBefore(c, $('link[href$="style.css"]')); var s = document.createElement("script"); s.src = "assets/vendor/leaflet.js"; c.onload = function () { s.onload = init; document.body.appendChild(s); }; }, "600px");
    onLang.push(pills);
  })();

  /* ---------- Poteau de randonnee ---------- */
  $(".post").addEventListener("click", function (e) { var b = e.target.closest("[data-open]"); if (b) X.open(b.dataset.open === "lac" ? (state.season === "winter" ? "activites/ski-de-fond" : "activites/randonnee") : b.dataset.open); });

  /* ---------- Demarrage ---------- */
  applySeason(state.season); applyLang(); X.start();
  if ("serviceWorker" in navigator && /^https:/.test(location.protocol)) addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
})();
