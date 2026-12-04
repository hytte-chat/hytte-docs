// Fetch live GitHub star count and latest release tag for the docs home page.
(function () {
  "use strict";
  var CACHE_KEY = "hytte-gh-meta";
  function apply(meta) {
    if (typeof meta.stars === "number") {
      var label = meta.stars.toLocaleString();
      document.querySelectorAll(".hytte-star-count").forEach(function (el) {
        el.textContent = label;
        el.hidden = false;
      });
    }
    if (meta.tag) {
      document.querySelectorAll(".hytte-release-tag").forEach(function (el) {
        el.textContent = meta.tag;
        el.hidden = false;
      });
    }
  }
  function load() {
    if (!document.querySelector(".hytte-star-count, .hytte-release-tag")) return;
    try {
      var cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null");
      if (cached && Date.now() - cached.ts < 600000) { apply(cached); return; }
    } catch (_) {}
    Promise.all([
      fetch("https://api.github.com/repos/hytte-chat/hytte").then(function (r) { return r.ok ? r.json() : null; }),
      fetch("https://api.github.com/repos/hytte-chat/hytte/releases/latest").then(function (r) {
        if (r.ok) return r.json();
        return fetch("https://api.github.com/repos/hytte-chat/hytte/releases?per_page=1")
          .then(function (r2) { return r2.ok ? r2.json() : null; })
          .then(function (list) { return Array.isArray(list) && list[0] ? list[0] : null; });
      }),
    ]).then(function (res) {
      var meta = {
        ts: Date.now(),
        stars: res[0] && typeof res[0].stargazers_count === "number" ? res[0].stargazers_count : null,
        tag: res[1] && res[1].tag_name ? res[1].tag_name : "",
      };
      if (meta.stars !== null || meta.tag) {
        try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(meta)); } catch (_) {}
        apply(meta);
      }
    }).catch(function () {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", load);
  else load();
})();
