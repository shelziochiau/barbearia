/*
  Claiton Barber Studio — scripts do site (sem dependências externas)
  1) Menu hambúguer em ecrãs pequenos
  2) Formulário de contacto (demonstração: sem servidor, apenas feedback visual)
*/

(function () {
  "use strict";

  function initMenu() {
    var toggle = document.querySelector(".menu-toggle");
    var nav = document.getElementById("main-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  function initContactForm() {
    var form = document.getElementById("contact-form");
    var feedback = document.getElementById("form-feedback");
    if (!form || !feedback) return;

    var notaDemonstracao =
      "Este formulário é demonstrativo e não envia dados para um servidor.";

    // Limpar os campos repõe a nota inicial
    form.addEventListener("reset", function () {
      feedback.classList.remove("success");
      feedback.textContent = notaDemonstracao;
    });

    // Enviar: valida (campos required), limpa o formulário e mostra confirmação
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var campoNome = document.getElementById("nome");
      var nome = campoNome ? campoNome.value.trim() : "";

      form.reset(); // dispara o evento reset e repõe a nota

      feedback.textContent = nome
        ? "Obrigado, " + nome + "! A tua mensagem foi enviada com sucesso."
        : "A tua mensagem foi enviada com sucesso.";
      feedback.classList.add("success");
    });
  }

  function init() {
    initMenu();
    initContactForm();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
