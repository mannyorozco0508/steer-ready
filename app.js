(function () {
  "use strict";
  // Mobile menu
  var menuBtn = document.querySelector(".menu-btn");
  var links = document.getElementById("nav-links");
  if (menuBtn && links) {
    menuBtn.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) { links.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
    });
  }

  // Bilingual preview
  var screens = {
    q:     { en: "q-en",   es: "q-es",     label: "practice question",  altEn: "Steer Ready practice question in English",           altEs: "La misma pregunta de práctica de Steer Ready en español" },
    expl:  { en: "expl",   es: "expl-es",  label: "answer explanation", altEn: "Steer Ready answer explanation in English",          altEs: "La explicación de la respuesta de Steer Ready en español" },
    flash: { en: "flash",  es: "flash-es", label: "road signs flashcard", altEn: "Steer Ready road signs flashcard in English",      altEs: "Tarjeta de señales de tránsito de Steer Ready en español" },
    home:  { en: "home",   es: "home-es",  label: "home screen",        altEn: "Steer Ready home screen in English",                 altEs: "Pantalla de inicio de Steer Ready en español" }
  };
  var stage = document.getElementById("bi-stage");
  var imgEn = document.getElementById("bi-img-en");
  var imgEs = document.getElementById("bi-img-es");
  var screenLabel = document.getElementById("bi-screen-label");
  function setPressed(group, btn) {
    group.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
  }
  var langBtns = Array.prototype.slice.call(document.querySelectorAll("[data-lang]"));
  langBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      stage.setAttribute("data-lang", b.getAttribute("data-lang"));
      setPressed(langBtns, b);
    });
  });
  var screenBtns = Array.prototype.slice.call(document.querySelectorAll("[data-screen]"));
  function setImg(img, name, alt) {
    img.src = "assets/" + name + ".webp";
    img.srcset = "assets/" + name + "-sm.webp 390w, assets/" + name + ".webp 600w";
    img.alt = alt;
  }
  screenBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      var s = screens[b.getAttribute("data-screen")];
      if (!s) return;
      setImg(imgEn, s.en, s.altEn);
      setImg(imgEs, s.es, s.altEs);
      screenLabel.textContent = "Showing: " + s.label;
      setPressed(screenBtns, b);
    });
  });
  // Preload bilingual images after load so switching is instant
  window.addEventListener("load", function () {
    Object.keys(screens).forEach(function (k) {
      ["en", "es"].forEach(function (l) { var i = new Image(); i.src = "assets/" + screens[k][l] + ".webp"; });
    });
  });

  // State format selector (formats as used in the app)
  var states = {
    AZ: { name: "Arizona", q: 30, pass: 24 },
    WA: { name: "Washington", q: 40, pass: 32 },
    CA: { name: "California", q: 46, pass: 38 },
    TX: { name: "Texas", q: 30, pass: 21 },
    FL: { name: "Florida", q: 50, pass: 40 },
    NY: { name: "New York", q: 20, pass: 14 }
  };
  var tabs = Array.prototype.slice.call(document.querySelectorAll("#state-tabs [data-state]"));
  function showState(code) {
    var s = states[code];
    if (!s) return;
    var pct = Math.round((s.pass / s.q) * 100);
    document.getElementById("state-name").textContent = s.name;
    document.getElementById("state-q").textContent = s.q;
    document.getElementById("state-pass").textContent = s.pass;
    document.getElementById("state-pct").textContent = pct + "%";
    document.getElementById("state-bar").style.width = pct + "%";
    document.getElementById("state-line").textContent = s.pass + " of " + s.q;
    document.getElementById("state-max").textContent = s.q;
    tabs.forEach(function (t) { t.setAttribute("aria-selected", t.getAttribute("data-state") === code ? "true" : "false"); });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { showState(t.getAttribute("data-state")); });
    t.addEventListener("keydown", function (e) {
      var n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : -1;
      if (n < 0 && e.key !== "ArrowLeft") return;
      n = (n + tabs.length) % tabs.length;
      tabs[n].focus(); showState(tabs[n].getAttribute("data-state")); e.preventDefault();
    });
  });
})();
