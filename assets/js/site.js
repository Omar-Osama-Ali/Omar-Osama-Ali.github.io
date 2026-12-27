/* Omar Osama | site behavior: header, menu, intro, reveals. No dependencies. */
(function () {
  var d = document, root = d.documentElement, reduce = false, hasIO = "IntersectionObserver" in window;
  try { reduce = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  function $(s, c) { return (c || d).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); }

  /* year */
  $$("[data-year]").forEach(function (n) { n.textContent = new Date().getFullYear(); });

  /* header state on scroll */
  var header = $(".site-header");
  function onScroll() { if (header) header.classList.toggle("is-scrolled", (window.pageYOffset || 0) > 8); }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* mobile menu: scroll lock, Escape, focus loop */
  var toggle = $(".nav-toggle"), nav = $("#site-nav");
  if (toggle && nav) {
    var set = function (open) {
      nav.classList.toggle("is-open", open);
      root.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "Close" : "Menu";
    };
    toggle.addEventListener("click", function () { set(!nav.classList.contains("is-open")); });
    d.addEventListener("keydown", function (e) {
      if (!nav.classList.contains("is-open")) return;
      if (e.key === "Escape") { set(false); toggle.focus(); return; }
      if (e.key === "Tab") {
        var f = $$("a[href]", nav); f.unshift(toggle);
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { set(false); }); });
    var mq = matchMedia("(min-width: 60.01rem)");
    var onMq = function (m) { if (m.matches) set(false); };
    if (mq.addEventListener) mq.addEventListener("change", onMq); else if (mq.addListener) mq.addListener(onMq);
  }

  /* reveals (never hide content when motion is reduced, JS or IO is missing) */
  function startReveals() {
    if (reduce || !hasIO) return;
    root.classList.add("reveal-ready");
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    $$("[data-reveal],.fx").forEach(function (el) { io.observe(el); });
    setTimeout(function () { root.classList.add("reveal-all"); }, 6000);
  }

  /* intro */
  var intro = $("#intro");
  if (intro && root.classList.contains("intro-pending")) {
    var targets = $$("header,main,footer,.skip"), skip = $("#intro-skip"), ended = false, timer;
    targets.forEach(function (t) { t.setAttribute("inert", ""); });
    root.classList.add("intro-lock");
    if (skip) skip.focus({ preventScroll: true });
    var done = function () {
      intro.classList.add("is-done");
      root.classList.remove("intro-pending", "intro-landing", "intro-lock");
      targets.forEach(function (t) { t.removeAttribute("inert"); });
      startReveals();
    };
    var end = function (fast) {
      if (ended) return; ended = true; clearTimeout(timer);
      try { sessionStorage.setItem("oo-intro", "1"); } catch (e) {}
      var wrap = $(".intro-logo-wrap", intro), tgt = $(".site-header .brand img");
      intro.classList.add("is-leaving"); if (fast) intro.classList.add("is-fast");
      root.classList.add("intro-landing");
      if (!fast && wrap && tgt) {
        var a = wrap.getBoundingClientRect(), b = tgt.getBoundingClientRect();
        if (a.width && b.width) {
          wrap.style.transform = "translate(" + ((b.left + b.width / 2) - (a.left + a.width / 2)) + "px," + ((b.top + b.height / 2) - (a.top + a.height / 2)) + "px) scale(" + (b.width / a.width) + ")";
        }
      }
      setTimeout(done, fast ? 280 : 900);
    };
    if (skip) skip.addEventListener("click", function () { end(true); });
    d.addEventListener("keydown", function (e) { if (e.key === "Escape") end(true); });
    timer = setTimeout(function () { end(false); }, Math.max(300, 3000 - (window.performance ? performance.now() : 0)));
  } else {
    startReveals();
  }

  /* about: words brighten with scroll position (no scroll hijacking) */
  var st = $("[data-words]");
  if (st) {
    var ws = $$(".sw", st);
    if (reduce) ws.forEach(function (w) { w.classList.add("on"); });
    else {
      var tick = false, upd = function () {
        tick = false;
        var r = st.getBoundingClientRect(), vh = innerHeight;
        var p = Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (r.height + vh * 0.3)));
        var n = Math.round(p * ws.length);
        ws.forEach(function (w, i) { w.classList.toggle("on", i < n); });
      };
      addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
      addEventListener("resize", upd); upd();
    }
  }

  /* selected work: preview follows hover or focus (desktop) */
  var items = $$(".work-list li"), prev = $$(".work-preview img");
  if (items.length && prev.length) {
    var act = function (i) {
      items.forEach(function (li, k) { li.classList.toggle("is-active", k === i); });
      prev.forEach(function (im, k) { im.classList.toggle("is-active", k === i); });
    };
    items.forEach(function (li, i) {
      li.addEventListener("mouseenter", function () { act(i); });
      li.addEventListener("focusin", function () { act(i); });
    });
    act(0);
  }

  /* approach: sticky stage follows the current step */
  var steps = $$(".step"), stage = $(".stage");
  if (steps.length && stage && hasIO) {
    var bn = $(".big-n", stage), bw = $(".big-w", stage), cur = null;
    var sio = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting || en.target === cur) return;
        cur = en.target;
        steps.forEach(function (s) { s.classList.toggle("is-current", s === cur); });
        stage.classList.add("is-swap");
        setTimeout(function () { bn.textContent = cur.getAttribute("data-n"); bw.textContent = cur.getAttribute("data-w"); stage.classList.remove("is-swap"); }, reduce ? 0 : 160);
      });
    }, { rootMargin: "-40% 0px -40% 0px" });
    steps.forEach(function (s) { sio.observe(s); });
  }

  /* hero: gentle pointer parallax on fine-pointer devices only */
  var icon = $(".hero-icon");
  if (icon && !reduce && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    var raf = 0;
    addEventListener("mousemove", function (e) {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        icon.style.transform = "translate3d(" + ((e.clientX / innerWidth - 0.5) * 16).toFixed(1) + "px," + ((e.clientY / innerHeight - 0.5) * 10).toFixed(1) + "px,0)";
      });
    }, { passive: true });
  }
})();
