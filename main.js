(function () {
  "use strict";

  var BRAND = window.__BRAND__ || { email: "aduana@customsway.eu" };
  var EN = (document.documentElement.lang || "es").indexOf("en") === 0;
  var TXT = EN ? {
    openMenu: "Open menu", closeMenu: "Close menu",
    formError: "Please check the highlighted fields and accept the privacy policy.",
    formOk: "Your email app has opened. If it didn't, write to us at ",
    subject: "Website enquiry"
  } : {
    openMenu: "Abrir menú", closeMenu: "Cerrar menú",
    formError: "Revise los campos marcados y acepte la política de privacidad.",
    formOk: "Se ha abierto su programa de correo. Si no aparece, escríbanos a ",
    subject: "Consulta web"
  };
  document.documentElement.classList.add("js");

  function safe(fn, name) {
    try { fn(); } catch (e) { if (window.console) console.warn("[customsway] " + name + " falló:", e); }
  }

  // ----- Cabecera: sombra al hacer scroll -----
  function initHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // ----- Menú móvil -----
  function initNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("main-nav");
    if (!toggle || !nav) return;
    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      var hd = document.querySelector(".site-header");
      if (hd) hd.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? TXT.closeMenu : TXT.openMenu);
    }
    toggle.addEventListener("click", function () { setOpen(!nav.classList.contains("is-open")); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
  }

  // Escalonado no uniforme: cada elemento llega un poco antes que el anterior (30–60 ms entre ellos)
  var STAGGER = [0, 60, 100, 130, 155, 175];

  // ----- Aparición al hacer scroll (con red de seguridad de 6 s) -----
  function initReveal() {
    var items = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    if (!items.length) return;
    function show(el) { el.classList.add("is-in"); }
    if (!("IntersectionObserver" in window)) { items.forEach(show); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var siblings = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
          el.style.transitionDelay = STAGGER[Math.min(siblings, STAGGER.length - 1)] + "ms";
          show(el);
          io.unobserve(el);
        }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el) { io.observe(el); });
    setTimeout(function () { items.forEach(show); }, 6000);
  }

  // ----- Efecto firma: la ruta del método se dibuja con el scroll -----
  function initRoute() {
    var path = document.querySelector(".route-path");
    var route = document.querySelector(".route");
    if (!path || !route) return;
    var len = 1000;
    path.style.strokeDasharray = len;
    path.style.strokeDashoffset = len;
    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      window.gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: { trigger: route, start: "top 80%", end: "bottom 55%", scrub: 0.6 }
      });
    } else {
      path.style.strokeDashoffset = 0;
    }
  }

  // Interpolación con inercia: el valor persigue al objetivo y se asienta solo (sensación de muelle, sin librería)
  function follower(apply, k) {
    var cur = { x: 0, y: 0 }, tgt = { x: 0, y: 0 }, raf = 0;
    function step() {
      cur.x += (tgt.x - cur.x) * k;
      cur.y += (tgt.y - cur.y) * k;
      apply(cur.x, cur.y);
      if (Math.abs(tgt.x - cur.x) > 0.0005 || Math.abs(tgt.y - cur.y) > 0.0005) raf = window.requestAnimationFrame(step);
      else raf = 0;
    }
    return function (x, y) { tgt.x = x; tgt.y = y; if (!raf) raf = window.requestAnimationFrame(step); };
  }

  var FINE = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var REDUCE = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ----- Profundidad del símbolo CW: cada capa se mueve a distinta distancia (parallax) -----
  function initHeroDepth() {
    var hero = document.querySelector(".hero");
    var mark = document.querySelector(".hero-mark");
    if (!hero || !mark || REDUCE) return;
    var main = mark.querySelector(".mark-main");
    var depth = mark.querySelector(".mark-depth");
    var glow = mark.querySelector(".mark-glow");
    var desktop = window.matchMedia("(min-width: 980px)");
    var scrollY = 0, px = 0, py = 0;
    function render() {
      var off = desktop.matches ? 22 : 12;
      if (main) main.style.transform = "translate3d(" + (px * 18).toFixed(2) + "px," + (py * 18 - scrollY * 40).toFixed(2) + "px,0)";
      if (depth) depth.style.transform = "translate3d(" + (px * -26 + off).toFixed(2) + "px," + (py * -26 + off - scrollY * 20).toFixed(2) + "px,0)";
      if (glow) glow.style.transform = "translate3d(" + (px * -10).toFixed(2) + "px," + (py * -10 + 24 - scrollY * 10).toFixed(2) + "px,0) scale(.96)";
    }
    var follow = follower(function (x, y) { px = x; py = y; render(); }, 0.08);
    if (FINE) {
      hero.addEventListener("pointermove", function (e) {
        var r = hero.getBoundingClientRect();
        follow((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
      });
      hero.addEventListener("pointerleave", function () { follow(0, 0); });
    }
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return; ticking = true;
      window.requestAnimationFrame(function () {
        scrollY = Math.min(window.scrollY / (hero.offsetHeight || 1), 1);
        render();
        ticking = false;
      });
    }, { passive: true });
  }

  // ----- Tarjetas: inclinación 3D con inercia y brillo que sigue al ratón (solo con ratón) -----
  function initTilt() {
    if (!FINE || REDUCE) return;
    Array.prototype.forEach.call(document.querySelectorAll("[data-tilt]"), function (card) {
      var follow = follower(function (x, y) {
        var lift = Math.min(1, Math.abs(x) + Math.abs(y)) * 4;
        card.style.transform = "translateY(" + (-lift).toFixed(2) + "px) rotateX(" + (-y * 8).toFixed(2) + "deg) rotateY(" + (x * 10).toFixed(2) + "deg)";
      }, 0.14);
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
        card.style.setProperty("--my", (y * 100).toFixed(1) + "%");
        follow(x - 0.5, y - 0.5);
      });
      card.addEventListener("pointerleave", function () { follow(0, 0); });
    });
  }

  // ----- Marcas de agua del símbolo con parallax -----
  function initWatermarks() {
    if (!window.gsap || !window.ScrollTrigger) return;
    Array.prototype.forEach.call(document.querySelectorAll(".watermark"), function (el) {
      window.gsap.fromTo(el, { y: 60, rotate: -4 }, { y: -60, rotate: 2, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
    });
  }

  // ----- Formulario: valida y abre el correo con el mensaje preparado -----
  function initForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;
    var note = document.getElementById("form-note");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      ["cf-name", "cf-email", "cf-msg"].forEach(function (id) {
        var el = document.getElementById(id);
        var valid = el.value.trim().length > 1 && (id !== "cf-email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()));
        el.closest(".field").classList.toggle("has-error", !valid);
        if (!valid) ok = false;
      });
      var privacy = document.getElementById("cf-ok");
      privacy.closest(".check").classList.toggle("has-error", !privacy.checked);
      if (!privacy.checked) ok = false;
      if (!ok) {
        note.textContent = TXT.formError;
        note.className = "form-note is-error";
        return;
      }
      var name = document.getElementById("cf-name").value.trim();
      var email = document.getElementById("cf-email").value.trim();
      var topic = document.getElementById("cf-topic").value;
      var msg = document.getElementById("cf-msg").value.trim();
      var subject = TXT.subject + " · " + topic + " · " + name;
      var body = msg + "\n\n—\n" + name + "\n" + email;
      window.location.href = "mailto:" + BRAND.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      note.textContent = TXT.formOk + BRAND.email + ".";
      note.className = "form-note is-ok";
    });
  }

  function initYear() {
    var y = document.getElementById("year");
    if (y) y.textContent = String(new Date().getFullYear());
  }

  function boot() {
    safe(initHeader, "header");
    safe(initNav, "nav");
    safe(initReveal, "reveal");
    safe(initRoute, "route");
    safe(initHeroDepth, "heroDepth");
    safe(initTilt, "tilt");
    safe(initWatermarks, "watermarks");
    safe(initForm, "form");
    safe(initYear, "year");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
