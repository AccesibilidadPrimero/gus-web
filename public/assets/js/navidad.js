// Tarjeta de Navidad 2026: el sobre se abre solo y deja ver la tarjeta.
// Sin JavaScript o con "reducir movimiento" se ve la tarjeta directamente.
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;
  root.classList.add("js");

  function start() {
    var anim = document.querySelector(".card__anim img");
    var steps = [
      [500, "is-open"],
      [1150, "is-rising"],
      [2050, "is-done"]
    ];
    steps.forEach(function (s) {
      setTimeout(function () {
        root.classList.add(s[1]);
        // La animación empieza cuando la tarjeta aparece
        if (s[1] === "is-done" && anim) anim.src = anim.getAttribute("src").split("#")[0] + "#play";
      }, s[0]);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
