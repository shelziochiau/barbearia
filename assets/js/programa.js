// Programa pedido no enunciado: boas-vindas, relógio e cálculo de viagem.
window.addEventListener("load", () => {
  const resposta = prompt("Qual é o seu nome?");
  const nome = resposta && resposta.trim() ? resposta.trim() : "Visitante";
  const dias = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
  const meses = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
  const boasVindas = document.getElementById("boasvindas");

  function mostrarRelogio() {
    const data = new Date();
    const doisDigitos = (valor) => String(valor).padStart(2, "0");
    boasVindas.textContent = `Bem-vindo, ${nome}! Hoje é ${dias[data.getDay()]}, ${data.getDate()} de ${meses[data.getMonth()]} de ${data.getFullYear()} — ${doisDigitos(data.getHours())}:${doisDigitos(data.getMinutes())}:${doisDigitos(data.getSeconds())}`;
  }

  mostrarRelogio();
  setInterval(mostrarRelogio, 1000);

  const form = document.getElementById("travel-form");
  const pacoteSelect = document.getElementById("pacote");
  const viajantesInput = document.getElementById("viajantes");
  const factura = document.getElementById("factura");
  const erro = document.getElementById("erro-calculo");

  const formatarMT = (valor) => valor.toLocaleString("pt-MZ", {
    style: "currency",
    currency: "MZN",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    erro.textContent = "";
    const preco = Number(pacoteSelect.value);
    const n = Number(viajantesInput.value);

    if (!Number.isInteger(n) || n < 1) {
      factura.hidden = true;
      erro.textContent = "Introduz um número inteiro de viajantes igual ou superior a 1.";
      viajantesInput.focus();
      return;
    }

    const subtotal = preco * n;
    const seguro = subtotal * 0.0045;
    const desconto = n > 50 ? subtotal * 0.05 : 0;
    const total = subtotal - desconto + seguro;
    const pacoteNome = preco === 500 ? "Prata" : preco === 1000 ? "Ouro" : "Diamante";

    document.getElementById("invoice-package").textContent = `Pacote ${pacoteNome} — ${formatarMT(preco)} por viajante`;
    document.getElementById("invoice-travellers").textContent = String(n);
    document.getElementById("invoice-subtotal").textContent = formatarMT(subtotal);
    document.getElementById("invoice-insurance").textContent = formatarMT(seguro);
    document.getElementById("invoice-discount").textContent = `− ${formatarMT(desconto)}`;
    document.getElementById("invoice-total").textContent = formatarMT(total);
    factura.hidden = false;
    factura.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  form.addEventListener("reset", () => {
    factura.hidden = true;
    erro.textContent = "";
  });
});
