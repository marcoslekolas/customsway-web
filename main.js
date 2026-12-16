(function () {
  "use strict";

  var BRAND = window.__BRAND__ || { email: "aduana@customsway.eu" };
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
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    }
    toggle.addEventListener("click", function () { setOpen(!nav.classList.contains("is-open")); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
  }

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
          el.style.transitionDelay = Math.min(siblings, 5) * 70 + "ms";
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

  // ----- Parallax suave de las bandas del hero -----
  function initHeroBands() {
    if (!window.gsap || !window.ScrollTrigger) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var dist = reduce ? 20 : 60;
    window.gsap.to(".band-a", { x: -dist, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    window.gsap.to(".band-b, .band-c", { x: dist, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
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
        note.textContent = "Revise los campos marcados y acepte la política de privacidad.";
        note.className = "form-note is-error";
        return;
      }
      var name = document.getElementById("cf-name").value.trim();
      var email = document.getElementById("cf-email").value.trim();
      var topic = document.getElementById("cf-topic").value;
      var msg = document.getElementById("cf-msg").value.trim();
      var subject = "Consulta web · " + topic + " · " + name;
      var body = msg + "\n\n—\n" + name + "\n" + email;
      window.location.href = "mailto:" + BRAND.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      note.textContent = "Se ha abierto su programa de correo. Si no aparece, escríbanos a " + BRAND.email + ".";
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
    safe(initHeroBands, "heroBands");
    safe(initForm, "form");
    safe(initYear, "year");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
