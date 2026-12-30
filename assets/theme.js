/* Theme: follows the system setting until the visitor picks light or dark
 * with the header button. The choice is saved in localStorage. Loaded in
 * <head> so the saved theme is applied before the page paints. */
(function () {
  "use strict";
  var KEY = "akk-theme";
  var root = document.documentElement;
  var mq = window.matchMedia("(prefers-color-scheme: dark)");
  var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>';
  var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';

  function stored() {
    try {
      var v = localStorage.getItem(KEY);
      return v === "light" || v === "dark" ? v : null;
    } catch (e) { return null; }
  }

  function effective() {
    var set = root.getAttribute("data-theme");
    if (set === "dark" || set === "light") return set;
    return mq.matches ? "dark" : "light";
  }

  var saved = stored();
  if (saved) root.setAttribute("data-theme", saved);

  function updateMeta() {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "theme-color");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", effective() === "dark" ? "#0d0f16" : "#f5f5f9");
  }

  function syncButton() {
    var btn = document.querySelector(".theme-toggle");
    if (!btn) return;
    var dark = effective() === "dark";
    btn.innerHTML = dark ? SUN : MOON;
    var label = dark ? "Switch to light theme" : "Switch to dark theme";
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
    btn.setAttribute("aria-pressed", dark ? "true" : "false");
  }

  function update() { updateMeta(); syncButton(); }

  function toggle() {
    var next = effective() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem(KEY, next); } catch (e) { /* storage blocked */ }
    update();
  }

  function init() {
    var nav = document.querySelector("header.site nav.site");
    if (nav && !nav.querySelector(".theme-toggle")) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "theme-toggle";
      btn.addEventListener("click", toggle);
      nav.appendChild(btn);
    }
    update();
  }

  updateMeta();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  var onChange = function () { if (!stored()) update(); };
  if (mq.addEventListener) mq.addEventListener("change", onChange);
  else if (mq.addListener) mq.addListener(onChange);
})();
