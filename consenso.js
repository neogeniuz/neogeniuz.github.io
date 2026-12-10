/* Banner cookie + Microsoft Clarity (statistiche). Clarity parte solo dopo "Accetta". */
(function () {
  var ID = "zqwq8u5woi", CHIAVE = "ng_consenso_statistiche";

  function caricaClarity() {
    if (window.clarity) return;
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, "clarity", "script", ID);
    window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
  }

  function mostraBanner() {
    if (document.getElementById("ng-cookie")) return;
    var css = document.createElement("style");
    css.textContent =
      "#ng-cookie{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:620px;margin:0 auto;" +
      "background:#fff;color:#15111a;border:4px solid #15111a;border-radius:18px;box-shadow:6px 6px 0 #15111a;" +
      "padding:16px 18px;font:500 15px/1.45 Nunito,system-ui,sans-serif}" +
      "#ng-cookie p{margin:0 0 12px}#ng-cookie a{color:#15111a;font-weight:800}" +
      "#ng-cookie .b{display:flex;gap:10px;flex-wrap:wrap}" +
      "#ng-cookie button{font:900 15px Nunito,system-ui,sans-serif;padding:9px 18px;border:3px solid #15111a;" +
      "border-radius:999px;cursor:pointer;background:#fff;color:#15111a}" +
      "#ng-cookie button.si{background:#ffd23f}";
    document.head.appendChild(css);
    var d = document.createElement("div");
    d.id = "ng-cookie";
    d.setAttribute("role", "dialog");
    d.setAttribute("aria-label", "Preferenze cookie");
    d.innerHTML =
      "<p>Usiamo Microsoft Clarity per capire come viene usato il sito (pagine viste, clic, scorrimento). " +
      "Lo attiviamo solo se accetti. <a href=\"privacy.html#cookie\">Privacy e cookie</a></p>" +
      "<div class=\"b\"><button class=\"si\" type=\"button\">Accetta</button>" +
      "<button class=\"no\" type=\"button\">Rifiuta</button></div>";
    document.body.appendChild(d);
    d.querySelector(".si").onclick = function () { scegli("si"); };
    d.querySelector(".no").onclick = function () { scegli("no"); };
  }

  function scegli(v) {
    try { localStorage.setItem(CHIAVE, v); } catch (e) {}
    var d = document.getElementById("ng-cookie");
    if (d) d.remove();
    if (v === "si") caricaClarity();
    else if (window.clarity) window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
  }

  // link "Preferenze cookie" nel footer: <a href="#" data-preferenze-cookie>
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("[data-preferenze-cookie]");
    if (a) { ev.preventDefault(); mostraBanner(); }
  });

  var scelta = null;
  try { scelta = localStorage.getItem(CHIAVE); } catch (e) {}
  if (scelta === "si") caricaClarity();
  else if (scelta !== "no") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mostraBanner);
    else mostraBanner();
  }
})();
