/* Lumina subpage language routing: manual preference > visitor country (IP) > browser language.
   Each <html> provides data-zh / data-en alternate URLs for the current page. */
(function () {
  try {
    var root = document.documentElement;
    var cur = /^en/i.test(root.lang || "") ? "en" : "zh";
    var alt = root.getAttribute(cur === "en" ? "data-zh" : "data-en");
    if (!alt) return;
    var q = new URLSearchParams(location.search);
    if (q.get("lang") === "zh" || q.get("lang") === "en") localStorage.setItem("lumina_lang", q.get("lang"));
    if (q.get("from") === "geo") { try { history.replaceState(null, "", location.pathname.replace(/index\.html$/, "") + location.hash); } catch (e) {} return; }
    var manual = localStorage.getItem("lumina_lang");
    if (manual && manual !== cur) { location.replace(alt + location.hash); return; }
    if (manual === cur) return;
    if (location.protocol !== "https:" && location.protocol !== "http:") return;
    var done = false;
    function decide(goAlt) { if (done) return; done = true; if (goAlt) location.replace(alt + "?from=geo" + location.hash); }
    function fallbackAlt() { var zh = /^zh/i.test(navigator.language || ""); return cur === "zh" ? !zh : zh; }
    var timer = setTimeout(function () { decide(fallbackAlt()); }, 2500);
    fetch("https://api.country.is/", { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        clearTimeout(timer);
        if (d && d.country) {
          var country = String(d.country).toUpperCase();
          decide(cur === "zh" ? country !== "CN" : country === "CN");
        } else {
          decide(fallbackAlt());
        }
      })
      .catch(function () { clearTimeout(timer); decide(fallbackAlt()); });
  } catch (e) {}
})();
