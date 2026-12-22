/* somosnilo.com — página principal */
(function () {
  "use strict";

  /* ── Menú móvil ── */
  var toggle = document.getElementById("nav-toggle");
  var links = document.getElementById("nav-links");
  function setMenu(open) {
    links.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  }
  toggle.addEventListener("click", function () { setMenu(!links.classList.contains("is-open")); });
  links.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && links.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
  });

  /* ── Autorizaciones ──
     El botón "Descargar autorización" está oculto y aparece solo cuando
     existe su PDF en /documentos/ (ver README.md). */
  document.querySelectorAll("[data-pdf]").forEach(function (a) {
    fetch(a.getAttribute("data-pdf"), { method: "HEAD", cache: "no-cache" }).then(function (r) {
      if (r.ok && /pdf/i.test(r.headers.get("content-type") || "")) a.hidden = false;
    }).catch(function () { /* sigue oculto */ });
  });

  /* ── Ventanas legales: enlaces [data-legal-open] y URL directa (#terminos, #cookies) ── */
  var IDS = ["terminos", "cookies"];
  function modalDe(id) { return IDS.indexOf(id) > -1 ? document.getElementById(id) : null; }
  function sync() {
    if (document.querySelector("dialog.legal-modal[open]")) return;
    document.documentElement.classList.remove("legal-modal-open");
    if (modalDe(location.hash.slice(1))) history.replaceState(null, "", location.pathname + location.search);
  }
  function abrir(id) {
    var m = modalDe(id);
    if (!m || typeof m.showModal !== "function") return false;
    document.querySelectorAll("dialog.legal-modal[open]").forEach(function (d) { if (d !== m) d.close(); });
    if (!m.open) m.showModal();
    m.querySelector(".legal-modal__body").scrollTop = 0;
    document.documentElement.classList.add("legal-modal-open");
    history.replaceState(null, "", "#" + id);
    return true;
  }
  IDS.forEach(function (id) {
    var m = modalDe(id);
    m.addEventListener("close", sync);
    m.addEventListener("click", function (e) {
      if (e.target === m || e.target.closest("[data-legal-close]")) { m.close(); sync(); }
    });
  });
  document.querySelectorAll("[data-legal-open]").forEach(function (a) {
    a.addEventListener("click", function (e) { if (abrir(a.getAttribute("data-legal-open"))) e.preventDefault(); });
  });
  function desdeUrl() { abrir(location.hash.slice(1)); }
  desdeUrl();
  window.addEventListener("hashchange", desdeUrl);
})();
