(function () {
  "use strict";
  var NUM = "258827473434"; /* WhatsApp da Echpro (código do país + número) */
  function link(t) { return "https://wa.me/" + NUM + "?text=" + encodeURIComponent(t); }
  function $(id) { return document.getElementById(id); }

  document.querySelectorAll("a.wa").forEach(function (a) {
    a.href = link("Olá, Echpro! Gostaria de pedir um orçamento.");
    a.target = "_blank";
    a.rel = "noopener";
  });
  $("y").textContent = new Date().getFullYear();

  /* Menu mobile */
  var header = document.querySelector("header"), mb = $("mb");
  function toggle(open) {
    header.classList.toggle("open", open);
    mb.setAttribute("aria-expanded", open);
    mb.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  }
  mb.addEventListener("click", function () { toggle(!header.classList.contains("open")); });
  document.querySelectorAll("#menu a").forEach(function (a) {
    a.addEventListener("click", function () { toggle(false); });
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") toggle(false); });

  /* Formulário → WhatsApp */
  $("go").addEventListener("click", function () {
    var n = $("n").value.trim(), w = $("w").value.trim(), e = $("e").value.trim(), m = $("msg");
    if (!n || w.replace(/\D/g, "").length < 9) {
      m.textContent = "Indique o seu nome e um número de WhatsApp válido (9 dígitos).";
      return;
    }
    m.textContent = "";
    var t = "Olá, Echpro! Sou " + n + (e ? " da empresa " + e : "") +
      ". Pretendo: " + $("s").value + ". O meu WhatsApp: " + w + ".";
    window.open(link(t), "_blank", "noopener");
  });
})();
