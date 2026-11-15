/* ============================================================
   LE GRAND DOU : comportement du site
   ============================================================ */
(function () {
  "use strict";
  var G = window.GD;
  var root = document.documentElement;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var state = { season: root.getAttribute("data-season"), lang: root.getAttribute("lang") === "en" ? "en" : "fr" };

  /* ---------- Outils ---------- */
  function t(key) { return (G.ui[state.lang] && G.ui[state.lang][key]) || G.ui.fr[key] || ""; }
  function L(v) { if (v == null) return ""; if (typeof v === "string" || Array.isArray(v)) return v; return v[state.lang] || v.fr; }
  function S(v) { return (v && typeof v === "object" && !Array.isArray(v) && (v.winter || v.summer)) ? v[state.season] : v; }
  function img(name, big) { return "assets/img/" + name + (big ? "" : "-sm") + ".webp"; }
  function icon(id) { return '<svg aria-hidden="true"><use href="#i-' + id + '"/></svg>'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function isAndroid() { return /android/i.test(navigator.userAgent); }
  function isIOS() { return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1); }
  function appLink() { return isAndroid() ? G.apps.android : G.apps.ios; }
  function seasonOk(n) { return !n.season || n.season === state.season; }

  /* ---------- Toggles liquid glass ---------- */
  function setSeg(seg, idx) { seg.setAttribute("data-pos", idx); $$("button", seg).forEach(function (b, i) { b.setAttribute("aria-pressed", i === idx ? "true" : "false"); }); }

  /* ---------- Langue ---------- */
  function applyLang() {
    root.setAttribute("lang", state.lang);
    $$("[data-i18n]").forEach(function (el) { var v = t(el.getAttribute("data-i18n")); if (v) el.textContent = v; });
    $$("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });
    setSeg($("#langSeg"), state.lang === "fr" ? 0 : 1);
    document.title = state.lang === "fr" ? "Le Grand Dou · Appartement à Méribel-Mottaret" : "Le Grand Dou · Apartment in Méribel-Mottaret";
  }
  $$("#langSeg button").forEach(function (b) {
    b.addEventListener("click", function () {
      var l = b.getAttribute("data-lang");
      if (l === state.lang) return;
      state.lang = l;
      try { localStorage.setItem("gd-lang", l); } catch (e) {}
      applyLang(); Explorer.render(true);
    });
  });

  /* ---------- Saison ---------- */
  function applySeasonDom(s) {
    state.season = s;
    root.setAttribute("data-season", s);
    setSeg($("#seasonSeg"), s === "winter" ? 0 : 1);
    $$("[data-season-img]").forEach(function (el) { var p = el.getAttribute("data-season-img").split("|"); el.src = img(s === "winter" ? p[0] : p[1]); });
    var at = $("#actTile"); if (at) at.href = "https://www.meribel.net/" + (s === "winter" ? "activites-hiver/" : "activites-ete/");
    var mt = document.querySelector('meta[name="theme-color"]'); if (mt) mt.content = s === "winter" ? "#34241a" : "#0e3a42";
    FX.mode(s);
    Explorer.render(false);
  }

  function switchSeason(s, x, y) {
    if (s === state.season) return;
    try { sessionStorage.setItem("gd-season", s); } catch (e) {}
    if (reduced) { applySeasonDom(s); return; }
    var word = document.createElement("div");
    word.className = "season-word";
    word.textContent = t("season." + s);
    var r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    if (document.startViewTransition) {
      var vt = document.startViewTransition(function () { applySeasonDom(s); });
      vt.ready.then(function () {
        root.animate({ clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + r + "px at " + x + "px " + y + "px)"] },
          { duration: 1300, easing: "cubic-bezier(.7,0,.2,1)", pseudoElement: "::view-transition-new(root)" });
        document.body.appendChild(word);
        Burst(s, x, y);
      }).catch(function () {});
    } else {
      var veil = document.createElement("div");
      veil.className = "season-fallback";
      veil.style.background = s === "winter" ? "#f6efe5" : "#f3faf8";
      veil.style.setProperty("--x", x + "px"); veil.style.setProperty("--y", y + "px");
      document.body.appendChild(veil);
      requestAnimationFrame(function () { veil.style.clipPath = "circle(" + r + "px at " + x + "px " + y + "px)"; });
      setTimeout(function () { applySeasonDom(s); veil.style.transition = "opacity .6s"; veil.style.opacity = "0"; }, 900);
      setTimeout(function () { veil.remove(); }, 1600);
      document.body.appendChild(word); Burst(s, x, y);
    }
    setTimeout(function () { word.remove(); }, 1700);
  }
  $$("#seasonSeg button").forEach(function (b) {
    b.addEventListener("click", function (e) {
      var r = b.getBoundingClientRect();
      switchSeason(b.getAttribute("data-season"), e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2);
    });
  });

  /* Gerbe de particules lors du changement de saison */
  function Burst(s, x, y) {
    var c = document.createElement("canvas"); c.className = "season-burst";
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = innerWidth * dpr; c.height = innerHeight * dpr;
    document.body.appendChild(c);
    var ctx = c.getContext("2d"); ctx.scale(dpr, dpr);
    var P = [], n = innerWidth < 600 ? 70 : 140;
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2, v = 2 + Math.random() * 9;
      P.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2, r: 1.5 + Math.random() * (s === "winter" ? 3.5 : 2.5), life: 1 });
    }
    var t0 = performance.now();
    (function frame(now) {
      var k = (now - t0) / 1500;
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      P.forEach(function (p) {
        p.vx *= .965; p.vy = p.vy * .965 + (s === "winter" ? .06 : -.03);
        p.x += p.vx; p.y += p.vy;
        ctx.globalAlpha = Math.max(0, 1 - k);
        ctx.beginPath();
        if (s === "winter") { ctx.fillStyle = "#ffffff"; ctx.shadowColor = "rgba(255,255,255,.9)"; ctx.shadowBlur = 8; }
        else { ctx.fillStyle = Math.random() > .5 ? "#ffd56a" : "#ffffff"; ctx.shadowColor = "rgba(255,200,80,.9)"; ctx.shadowBlur = 12; }
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      });
      if (k < 1) requestAnimationFrame(frame); else c.remove();
    })(t0);
  }

  /* ---------- Particules du hero (neige l'hiver, poussieres de lumiere l'ete) ---------- */
  var FX = (function () {
    var c = $("#fx"), ctx = c.getContext("2d"), P = [], mode = state.season, running = false, visible = true, w, h, dpr;
    function size() { dpr = Math.min(2, window.devicePixelRatio || 1); w = c.clientWidth; h = c.clientHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function seed() {
      P = []; var n = mode === "winter" ? (w < 600 ? 60 : 130) : (w < 600 ? 26 : 50);
      for (var i = 0; i < n; i++) P.push(make(true));
    }
    function make(any) {
      if (mode === "winter") return { x: Math.random() * w, y: any ? Math.random() * h : -10, r: .8 + Math.random() * 2.6, vy: .35 + Math.random() * 1.1, sw: Math.random() * 6.28, a: .45 + Math.random() * .5 };
      return { x: Math.random() * w, y: any ? Math.random() * h : h + 10, r: .8 + Math.random() * 2.2, vy: -(.15 + Math.random() * .45), sw: Math.random() * 6.28, a: .25 + Math.random() * .55 };
    }
    function step() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < P.length; i++) {
        var p = P[i];
        p.sw += .012; p.y += p.vy; p.x += Math.sin(p.sw) * (mode === "winter" ? .45 : .3);
        if ((mode === "winter" && p.y > h + 10) || (mode !== "winter" && p.y < -10)) P[i] = make(false);
        ctx.beginPath();
        if (mode === "winter") { ctx.fillStyle = "rgba(255,255,255," + p.a + ")"; }
        else { ctx.fillStyle = "rgba(255,226,140," + (p.a * (.6 + .4 * Math.sin(p.sw * 3))) + ")"; }
        ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      requestAnimationFrame(step);
    }
    function start() { if (reduced || running || !visible) return; running = true; requestAnimationFrame(step); }
    function stop() { running = false; }
    size(); seed();
    window.addEventListener("resize", function () { size(); seed(); });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; visible ? start() : stop(); }).observe(c);
    start();
    return { mode: function (m) { if (m === mode) return; mode = m; seed(); } };
  })();

  /* ---------- Parallaxe du hero + titre et bandeau qui bougent au scroll ---------- */
  (function () {
    var bg = $("#heroBg"), title = $("#heroTitle"), mq = $("#marquee"), nav = $("#nav"), ticking = false;
    function update() {
      var y = window.scrollY, vh = window.innerHeight;
      nav.classList.toggle("scrolled", y > 40);
      if (!reduced) {
        if (y < vh * 1.2) {
          bg.style.transform = "translate3d(0," + (y * 0.32) + "px,0) scale(" + (1 + y / vh * 0.06) + ")";
          title.style.transform = "translate3d(" + (-y * 0.22) + "px," + (y * 0.12) + "px,0)";
          title.style.opacity = Math.max(0, 1 - y / (vh * 0.75));
        }
        var r = mq.getBoundingClientRect();
        if (r.bottom > 0 && r.top < vh) mq.style.transform = "translate3d(" + (-(vh - r.top) * 0.35) + "px,0,0)";
      }
      ticking = false;
    }
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  })();

  /* ---------- Apparition au scroll + compteurs ---------- */
  (function () {
    var els = $$("[data-reveal]");
    if (!("IntersectionObserver" in window) || reduced) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("in"); io.unobserve(en.target);
        $$("[data-count]", en.target).forEach(count);
      });
    }, { threshold: .14, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (e) { io.observe(e); });
    function count(el) {
      var to = +el.getAttribute("data-count"), t0 = performance.now();
      (function f(now) { var k = Math.min(1, (now - t0) / 1600); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); })(t0);
    }
  })();

  /* ---------- Menu mobile ---------- */
  (function () {
    var nav = $("#nav"), btn = $("#menuBtn");
    btn.addEventListener("click", function () { var o = nav.classList.toggle("open"); btn.setAttribute("aria-expanded", o ? "true" : "false"); });
    $$("#navLinks a").forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }); });
  })();

  /* ---------- Modales ---------- */
  function openModal(m) { m.classList.add("open"); document.body.style.overflow = "hidden"; var c = $("[data-close]", m); if (c) c.focus(); }
  function closeModal(m) { m.classList.remove("open"); document.body.style.overflow = ""; if (m.id === "videoModal") setTimeout(function () { $("#videoSlot").innerHTML = ""; }, 400); }
  $$(".modal").forEach(function (m) {
    m.addEventListener("click", function (e) { if (e.target === m || e.target.closest("[data-close]")) closeModal(m); });
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") $$(".modal.open").forEach(closeModal); });
  function zoom(name) { var im = $("#photoSlot"); im.src = img(name, true); openModal($("#photoModal")); }
  $$("[data-zoom]").forEach(function (el) { el.addEventListener("click", function () { zoom(el.getAttribute("data-zoom")); }); });

  /* ---------- Video Meribel : encart muet en boucle, puis lecture avec le son ---------- */
  (function () {
    var card = $("#videoCard"), id = G.youtube, loaded = false;
    function mountLoop() {
      if (loaded || reduced) return; loaded = true;
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&mute=1&loop=1&playlist=" + id + "&controls=0&playsinline=1&modestbranding=1&rel=0&disablekb=1&iv_load_policy=3";
      f.allow = "autoplay; encrypted-media; picture-in-picture";
      f.title = "Méribel"; f.tabIndex = -1; f.setAttribute("aria-hidden", "true");
      card.insertBefore(f, $("#playBtn"));
    }
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { mountLoop(); o.disconnect(); } }, { rootMargin: "200px" }).observe(card);
    function play() {
      $("#videoSlot").innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1&playsinline=1" title="Méribel, coeur des 3 Vallées" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
      openModal($("#videoModal"));
    }
    card.addEventListener("click", play);
  })();

  /* ---------- Reels Instagram lus sur place ---------- */
  (function () {
    var track = $("#reels");
    track.innerHTML = G.reels.map(function (id) { return '<div class="reel" data-id="' + id + '"><div class="ph-load">Instagram</div></div>'; }).join("");
    var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target; io.unobserve(el);
        var f = document.createElement("iframe");
        f.src = "https://www.instagram.com/reel/" + el.getAttribute("data-id") + "/embed/";
        f.loading = "lazy"; f.title = "Instagram"; f.setAttribute("scrolling", "no");
        f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        f.addEventListener("load", function () { var p = $(".ph-load", el); if (p) p.remove(); });
        el.appendChild(f);
      });
    }, { root: null, rootMargin: "0px 400px" }) : null;
    $$(".reel", track).forEach(function (r) { io ? io.observe(r) : null; });
    function by(dir) { var r = $(".reel", track); var w = r ? r.getBoundingClientRect().width + 18 : 340; track.scrollBy({ left: dir * w, behavior: "smooth" }); }
    $("#reelPrev").addEventListener("click", function () { stopAuto(); by(-1); });
    $("#reelNext").addEventListener("click", function () { stopAuto(); by(1); });
    /* defilement automatique tant que personne n'interagit */
    var auto = null, visible = false;
    function stopAuto() { if (auto) { clearInterval(auto); auto = null; } track.dataset.manual = "1"; }
    ["pointerdown", "wheel", "touchstart"].forEach(function (ev) { track.addEventListener(ev, stopAuto, { passive: true }); });
    window.addEventListener("blur", function () { if (document.activeElement && document.activeElement.tagName === "IFRAME" && track.contains(document.activeElement)) stopAuto(); });
    if (!reduced && "IntersectionObserver" in window) new IntersectionObserver(function (e) {
      visible = e[0].isIntersecting;
      if (visible && !auto && !track.dataset.manual) auto = setInterval(function () {
        if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 10) track.scrollTo({ left: 0, behavior: "smooth" }); else by(1);
      }, 4500);
      if (!visible && auto) { clearInterval(auto); auto = null; }
    }).observe(track);
  })();

  /* ---------- Carte, itineraire, appli ---------- */
  $("#mapFrame").src = G.mapEmbed;
  $("#routeBtn").href = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(G.dest);
  $("#appBtn").href = appLink();

  /* ============================================================
     EXPLORATEUR : carrousels imbriques
     ============================================================ */
  var Explorer = (function () {
    var stage = $("#stage"), pillsEl = $("#pills"), crumbsEl = $("#crumbs"), detailEl = $("#detail"), dotsEl = $("#dots");
    /* pile des niveaux : { node (parent ou null), photos (bool), index } */
    var stack = [{ node: null, photos: false, index: 0 }];
    var cards = [];

    function itemsOf(level) {
      if (!level.node) return G.explore.filter(seasonOk);
      if (level.photos) {
        var g = S(level.node.gallery) || [];
        return g.map(function (n, i) { return { id: level.node.id + "-p" + i, img: n, photo: true, pill: { fr: String(i + 1), en: String(i + 1) }, title: level.node.title, parent: level.node }; });
      }
      return (level.node.children || []).filter(seasonOk);
    }
    function cur() { return stack[stack.length - 1]; }
    function items() { return itemsOf(cur()); }

    function kind(n) {
      if (n.photo) return "photo";
      if (n.children && n.children.length) return "children";
      if (n.gallery) return "gallery";
      if (n.action === "app") return "app";
      if (n.href) return "link";
      return "none";
    }
    function goIcon(k) { return k === "link" ? "ext" : k === "photo" ? "plus" : k === "gallery" ? "photo" : k === "app" ? "app" : "arrow"; }
    function subLabel(n, k) {
      if (n.meta) return L(n.meta);
      if (k === "children") return n.children.filter(seasonOk).length + (state.lang === "fr" ? " thèmes" : " topics");
      if (k === "gallery") { var g = S(n.gallery) || []; return g.length + " photo" + (g.length > 1 ? "s" : ""); }
      if (k === "link") return /meribel\.net/.test(n.href) ? "meribel.net" : (/maps\.app|google\.com\/maps/.test(n.href) ? (state.lang === "fr" ? "Google Maps" : "Google Maps") : "");
      if (k === "app") return state.lang === "fr" ? "Appli Les 3 Vallées" : "Les 3 Vallées app";
      return "";
    }

    function render(keepIndex) {
      var lvl = cur(), list = items();
      /* si un niveau devient vide (changement de saison), on remonte */
      while (!list.length && stack.length > 1) { stack.pop(); lvl = cur(); list = items(); }
      if (lvl.index >= list.length) lvl.index = list.length - 1;
      if (lvl.index < 0) lvl.index = 0;

      /* fil d'Ariane */
      var html = "";
      if (stack.length > 1) html += '<button class="bubble on-light back" type="button" data-back aria-label="' + esc(t("explore.back")) + '">' + icon("left") + "</button>";
      html += stack.length > 1 ? '<button type="button" data-depth="0">' + esc(t("explore.home")) + "</button>" : '<span class="cur">' + esc(t("explore.home")) + "</span>";
      for (var d = 1; d < stack.length; d++) {
        var nm = L(stack[d].node.pill) + (stack[d].photos ? " · " + (state.lang === "fr" ? "photos" : "photos") : "");
        html += '<span class="sep">/</span>' + (d === stack.length - 1 ? '<span class="cur">' + esc(nm) + "</span>" : '<button type="button" data-depth="' + d + '">' + esc(nm) + "</button>");
      }
      crumbsEl.innerHTML = html;

      /* pilules */
      pillsEl.innerHTML = list.map(function (n, i) {
        return '<button class="pill" type="button" role="tab" data-i="' + i + '">' + esc(L(n.pill)) + "</button>";
      }).join("");

      /* cartes */
      stage.innerHTML = list.map(function (n, i) {
        var k = kind(n), im = S(n.img), contain = n.img === "plan";
        return '<button class="card' + (n.photo ? " photo" : "") + (contain ? " contain" : "") + '" type="button" data-i="' + i + '" aria-label="' + esc(L(n.title || n.pill)) + '">' +
          '<img src="' + img(im, n.photo) + '" alt="" loading="' + (Math.abs(i - lvl.index) < 3 ? "eager" : "lazy") + '" draggable="false">' +
          (n.photo ? '<span class="count glass">' + (i + 1) + " / " + list.length + "</span>" : "") +
          '<span class="cap glass"><span><b>' + esc(n.photo ? L(n.parent.pill) : L(n.pill)) + "</b>" + (subLabel(n, k) ? "<small>" + esc(subLabel(n, k)) + "</small>" : "") + "</span>" +
          '<span class="go">' + icon(goIcon(k)) + "</span></span></button>";
      }).join("");
      cards = $$(".card", stage);
      dotsEl.innerHTML = list.length > 1 ? list.map(function () { return "<i></i>"; }).join("") : "";
      layout(0);
      if (keepIndex !== "silent") stage.setAttribute("aria-label", L(lvl.node ? lvl.node.pill : t("explore.label")));
    }

    function spacing() { var w = cards[0] ? cards[0].offsetWidth : 400; return innerWidth < 700 ? w * .78 : w * .64; }
    /* au-dela de 3 cartes, le carrousel boucle : il y a toujours des cartes des deux cotes */
    function loops() { return items().length >= 4; }
    function offset(i, idx, n) { var o = i - idx; if (loops()) { o = ((o % n) + n) % n; if (o > n / 2) o -= n; } return o; }
    function layout(dragPx) {
      var lvl = cur(), list = items(), sp = spacing(), shift = dragPx / sp, n = list.length;
      cards.forEach(function (c, i) {
        var o = offset(i, lvl.index, n) + shift, a = Math.abs(o);
        var sc = a < 1 ? 1 - a * .2 : Math.max(.5, .8 - (a - 1) * .14);
        var x = o * sp * (a > 1 ? 1 - (a - 1) * .12 : 1);
        c.style.transform = "translate3d(" + x + "px,0,0) scale(" + sc + ")";
        c.style.zIndex = String(100 - Math.round(a * 10));
        c.style.opacity = a > 3.2 ? "0" : String(a > 2.2 ? 1 - (a - 2.2) : 1);
        c.style.pointerEvents = a > 3 ? "none" : "";
        c.style.filter = a >= .5 ? "saturate(.85) brightness(" + (1 - Math.min(a, 2) * .12) + ")" : "none";
        c.classList.toggle("is-center", Math.round(a * 100) === 0);
        c.tabIndex = Math.round(a * 100) === 0 ? 0 : -1;
      });
      $$(".pill", pillsEl).forEach(function (p, i) { p.setAttribute("aria-current", i === lvl.index ? "true" : "false"); p.setAttribute("aria-selected", i === lvl.index ? "true" : "false"); });
      $$("i", dotsEl).forEach(function (d, i) { d.classList.toggle("on", i === lvl.index); });
      $("#prev").disabled = !loops() && lvl.index <= 0; $("#next").disabled = !loops() && lvl.index >= list.length - 1;
      if (!dragPx) { detail(list[lvl.index]); centerPill(); }
    }
    function centerPill() {
      var p = $('.pill[aria-current="true"]', pillsEl);
      if (p && pillsEl.scrollWidth > pillsEl.clientWidth) pillsEl.scrollTo({ left: p.offsetLeft - pillsEl.clientWidth / 2 + p.offsetWidth / 2, behavior: "smooth" });
    }

    function linkBtn(l, primary) {
      var href = l.href, ext = /^https?:/.test(href);
      return '<a class="link-btn' + (primary ? " primary" : "") + '" href="' + esc(href) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + icon(l.icon || "link") + "<span>" + esc(L(l.label)) + "</span></a>";
    }
    function detail(n) {
      if (!n) { detailEl.innerHTML = ""; return; }
      var src = n.photo ? n.parent : n, k = kind(n), h = "";
      h += "<h3>" + esc(L(src.title || src.pill)) + "</h3>";
      if (src.meta) h += '<div class="meta">' + icon("pin") + esc(L(src.meta)) + "</div>";
      if (src.text) h += "<p>" + esc(L(src.text)) + "</p>";
      var list = L(src.list);
      if (list && list.length) h += '<ul class="list">' + list.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
      var links = [];
      if (k === "children") links.push('<button class="link-btn primary" type="button" data-act>' + icon("arrow") + "<span>" + esc(t("explore.open")) + " · " + esc(L(n.pill)) + "</span></button>");
      if (k === "gallery") links.push('<button class="link-btn primary" type="button" data-act>' + icon("photo") + "<span>" + esc(t("explore.photos")) + "</span></button>");
      if (k === "photo") links.push('<button class="link-btn primary" type="button" data-zoomcur>' + icon("plus") + "<span>" + (state.lang === "fr" ? "Agrandir" : "Enlarge") + "</span></button>");
      if (k === "link") links.push(linkBtn({ href: n.href, label: { fr: /maps\.app/.test(n.href) ? "Voir sur Google Maps" : "Ouvrir la page", en: /maps\.app/.test(n.href) ? "View on Google Maps" : "Open the page" }, icon: /maps\.app/.test(n.href) ? "pin" : "ext" }, true));
      if (k === "app") {
        var a = isAndroid(), i = isIOS();
        if (a || !i) links.push(linkBtn({ href: G.apps.android, label: { fr: "Google Play", en: "Google Play" }, icon: "app" }, a));
        if (i || !a) links.push(linkBtn({ href: G.apps.ios, label: { fr: "App Store", en: "App Store" }, icon: "app" }, i));
      }
      (src.links || []).forEach(function (l) { links.push(linkBtn(l, false)); });
      if (n.photo && n.parent.href) links.push(linkBtn({ href: n.parent.href, label: t("explore.link"), icon: "ext" }));
      if (links.length) h += '<div class="links">' + links.join("") + "</div>";
      detailEl.innerHTML = h;
    }

    function go(i) {
      var lvl = cur(), n = items().length;
      lvl.index = loops() ? ((i % n) + n) % n : Math.max(0, Math.min(n - 1, i));
      layout(0);
    }
    function activate(n) {
      var k = kind(n);
      if (k === "children") { stack.push({ node: n, photos: false, index: 0 }); render(); scrollStage(); }
      else if (k === "gallery") { stack.push({ node: n, photos: true, index: 0 }); render(); scrollStage(); }
      else if (k === "photo") zoom(n.img);
      else if (k === "link") window.open(n.href, "_blank", "noopener");
      else if (k === "app") window.open(appLink(), "_blank", "noopener");
    }
    function back(depth) { stack.length = Math.max(1, depth + 1); render(); }
    function scrollStage() { var r = pillsEl.getBoundingClientRect(); if (r.top < 70 || r.top > innerHeight * .5) window.scrollTo({ top: window.scrollY + r.top - 110, behavior: reduced ? "auto" : "smooth" }); }

    /* evenements */
    pillsEl.addEventListener("click", function (e) {
      var b = e.target.closest(".pill"); if (!b) return;
      var i = +b.getAttribute("data-i");
      if (i === cur().index) activate(items()[i]); else go(i);
    });
    crumbsEl.addEventListener("click", function (e) {
      if (e.target.closest("[data-back]")) return back(stack.length - 2);
      var b = e.target.closest("[data-depth]"); if (b) back(+b.getAttribute("data-depth"));
    });
    detailEl.addEventListener("click", function (e) {
      if (e.target.closest("[data-act]")) activate(items()[cur().index]);
      if (e.target.closest("[data-zoomcur]")) zoom(items()[cur().index].img);
    });
    $("#prev").addEventListener("click", function () { go(cur().index - 1); });
    $("#next").addEventListener("click", function () { go(cur().index + 1); });
    stage.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { go(cur().index - 1); focusCenter(); }
      if (e.key === "ArrowRight") { go(cur().index + 1); focusCenter(); }
      if (e.key === "Escape" && stack.length > 1) back(stack.length - 2);
    });
    function focusCenter() { var c = $(".card.is-center", stage); if (c) c.focus({ preventScroll: true }); }

    /* glisser (souris et tactile) */
    var sx = 0, sy = 0, dx = 0, dragging = false, moved = false, pid = null;
    stage.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      sx = e.clientX; sy = e.clientY; dx = 0; dragging = true; moved = false; pid = e.pointerId;
    });
    stage.addEventListener("pointermove", function (e) {
      if (!dragging || e.pointerId !== pid) return;
      dx = e.clientX - sx;
      if (!moved && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(e.clientY - sy)) { moved = true; stage.classList.add("dragging"); try { stage.setPointerCapture(pid); } catch (er) {} }
      if (moved) { var n = items().length, i = cur().index; var res = !loops() && ((i === 0 && dx > 0) || (i === n - 1 && dx < 0)) ? .35 : 1; layout(dx * res); }
    });
    function end(e) {
      if (!dragging) return; dragging = false; stage.classList.remove("dragging");
      if (moved) {
        var steps = Math.round(-dx / spacing());
        if (steps === 0 && Math.abs(dx) > 40) steps = dx < 0 ? 1 : -1;
        go(cur().index + steps);
      } else if (e && e.type === "pointerup") {
        var c = e.target.closest(".card"); if (!c) return;
        var i = +c.getAttribute("data-i");
        if (i === cur().index) activate(items()[i]); else go(i);
      }
    }
    stage.addEventListener("pointerup", end);
    stage.addEventListener("pointercancel", function () { dragging = false; stage.classList.remove("dragging"); layout(0); });
    stage.addEventListener("click", function (e) { if (e.detail === 0) { var c = e.target.closest(".card"); if (c) { var i = +c.getAttribute("data-i"); if (i === cur().index) activate(items()[i]); else go(i); } } });
    window.addEventListener("resize", function () { layout(0); });

    /* lien direct vers un theme (bouton "Voir l'appartement") */
    $$("[data-goto]").forEach(function (a) {
      a.addEventListener("click", function () {
        var id = a.getAttribute("data-goto"); stack = [{ node: null, photos: false, index: 0 }];
        var list = items(); for (var i = 0; i < list.length; i++) if (list[i].id === id) { stack[0].index = i; break; }
        render();
      });
    });

    return { render: function (k) { render(k); } };
  })();

  /* ---------- Demarrage ---------- */
  applyLang();
  setSeg($("#seasonSeg"), state.season === "winter" ? 0 : 1);
  applySeasonDom(state.season);
})();
