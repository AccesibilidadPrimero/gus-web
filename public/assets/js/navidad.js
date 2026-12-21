// Tarjeta de Navidad 2026: el sobre del correo se abre y de dentro sale la tarjeta.
// Sin JavaScript o con "reducir movimiento" se ve la tarjeta directamente.
(function () {
  var root = document.documentElement;
  var mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  if ((mq && mq.matches) || !Element.prototype.animate) return;
  root.classList.add("js");

  var running = [], timers = [];
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function anim(el, frames, opts) {
    var a = el.animate(frames, Object.assign({ fill: "forwards" }, opts));
    running.push(a);
    return a;
  }
  var EASE_OUT = "cubic-bezier(.2,.8,.2,1)";
  var EASE_IN = "cubic-bezier(.6,0,.8,.4)";
  var EASE_IO = "cubic-bezier(.65,0,.35,1)";

  function play() {
    running.forEach(function (a) { a.cancel(); });
    timers.forEach(clearTimeout);
    running = []; timers = [];
    root.classList.remove("done");

    var card = document.querySelector(".card");
    var body = document.querySelector(".env-body");
    var flap = document.querySelector(".env-flap");
    var seal = document.querySelector(".env-seal");
    var sealL = seal.querySelector(".s-l"), sealR = seal.querySelector(".s-r");
    var paws = document.querySelectorAll(".env-paws img");
    var gif = document.querySelector(".card__anim img");
    var envParts = document.querySelectorAll(".env-body, .env-decor, .env-flap");
    flap.classList.remove("is-back");

    // Medidas con la tarjeta en su sitio final
    card.style.transform = "none";
    card.style.clipPath = "none";
    var c = card.getBoundingClientRect();
    var e = body.getBoundingClientRect();
    var cardW = c.width, cardH = c.height;
    var s = (e.width * 0.84) / cardW;               // tamaño dentro del sobre
    var dx = (e.left + e.width / 2) - (c.left + c.width / 2);
    var y0 = (e.top + e.height * 0.16) - c.top;     // escondida dentro del sobre
    var rise = Math.min(e.height * 0.98, e.top + e.height * 0.16 - 12); // sube sin salirse por arriba
    var y1 = y0 - rise;
    var clip0 = Math.max(0, cardH - (e.height * 0.84) / s);          // recorte por debajo del sobre
    var clip1 = Math.max(0, cardH - (e.height * 0.84 + rise) / s);
    card.style.transform = "";
    card.style.clipPath = "";

    var T0 = "translate(" + dx + "px," + y0 + "px) scale(" + s + ")";
    var T1 = "translate(" + dx + "px," + y1 + "px) scale(" + s + ")";
    var C0 = "inset(0 0 " + clip0 + "px 0 round 18px)";
    var C1 = "inset(0 0 " + clip1 + "px 0 round 18px)";
    var CF = "inset(0 0 0 0 round 18px)";

    // 0 · El sobre aparece
    var ENTER = [{ transform: "translateY(36px) scale(.96)" }, { transform: "translateY(0) scale(1)" }];
    envParts.forEach(function (el) { anim(el, ENTER, { duration: 500, easing: EASE_OUT }); });
    anim(seal, ENTER, { duration: 500, easing: EASE_OUT });
    anim(card, [{ transform: T0, clipPath: C0 }, { transform: T0, clipPath: C0 }], { duration: 1, fill: "both" });
    root.classList.add("ready");

    // 1 · El lacre da un salto y se parte
    anim(seal, [{ transform: "scale(1)" }, { transform: "scale(1.18)" }, { transform: "scale(1)" }], { delay: 550, duration: 280, easing: "ease-out" });
    anim(sealL, [{ transform: "none", opacity: 1 }, { transform: "translate(-38%,140%) rotate(-38deg)", opacity: 0 }], { delay: 830, duration: 650, easing: EASE_IN });
    anim(sealR, [{ transform: "none", opacity: 1 }, { transform: "translate(38%,150%) rotate(34deg)", opacity: 0 }], { delay: 830, duration: 650, easing: EASE_IN });
    paws.forEach(function (p, i) {
      var ang = -150 + i * (120 / (paws.length - 1));
      var r = 70 + (i % 2) * 30;
      var x = Math.cos(ang * Math.PI / 180) * r, y = Math.sin(ang * Math.PI / 180) * r;
      anim(p, [
        { opacity: 0, transform: "translate(0,0) scale(.4) rotate(0deg)" },
        { opacity: 1, offset: .25 },
        { opacity: 0, transform: "translate(" + x + "px," + y + "px) scale(1) rotate(" + (ang + 90) + "deg)" }
      ], { delay: 830, duration: 800, easing: EASE_OUT });
    });

    // 2 · La solapa se abre en 3D
    anim(flap, [
      { transform: "perspective(900px) rotateX(0deg)" },
      { transform: "perspective(900px) rotateX(180deg)" }
    ], { delay: 1000, duration: 750, easing: EASE_IO });
    later(function () { flap.classList.add("is-back"); }, 1000 + 375);

    // 3 · La tarjeta sale del sobre
    anim(card, [{ transform: T0, clipPath: C0 }, { transform: T1, clipPath: C1 }], { delay: 1700, duration: 900, easing: EASE_OUT });

    // 4 · El sobre se aparta hacia abajo y la tarjeta se coloca
    envParts.forEach(function (el) {
      anim(el, [
        { transform: "translateY(0)", opacity: 1 },
        { transform: "translateY(" + (e.height * 1.6) + "px)", opacity: 1, offset: .75 },
        { transform: "translateY(" + (e.height * 2.1) + "px)", opacity: 0 }
      ], { delay: 2650, duration: 800, easing: EASE_IN });
    });
    anim(card, [{ transform: T1, clipPath: C1 }, { transform: T1, clipPath: CF }], { delay: 2650, duration: 600, easing: EASE_IN });
    anim(card, [{ transform: T1, clipPath: CF }, { transform: "translate(0,0) scale(1)", clipPath: CF }], { delay: 3150, duration: 850, easing: EASE_OUT });

    // 5 · Empieza la animación de Gus y Ernie
    later(function () {
      if (gif) {
        var tag = "#" + Date.now();
        gif.src = gif.getAttribute("src").split("#")[0] + tag;
        var pic = gif.parentNode;
        if (pic && pic.tagName === "PICTURE") pic.querySelectorAll("source").forEach(function (so) {
          if (so.media.indexOf("reduce") === -1) so.srcset = so.getAttribute("srcset").split("#")[0] + tag;
        });
      }
      root.classList.add("done");
    }, 4000);
  }

  // Si algo falla, se quita la animación y la tarjeta se ve tal cual
  function safePlay() {
    try { play(); }
    catch (err) {
      running.forEach(function (a) { a.cancel(); });
      timers.forEach(clearTimeout);
      root.classList.remove("js", "ready", "done");
    }
  }

  function init() {
    var btn = document.querySelector(".replay");
    if (btn) btn.addEventListener("click", function () { window.scrollTo(0, 0); safePlay(); });
    // Medir cuando ya están las fuentes, para que la tarjeta tenga su alto real
    var ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    var timeout = new Promise(function (r) { setTimeout(r, 1200); });
    Promise.race([ready, timeout]).then(safePlay, safePlay);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
