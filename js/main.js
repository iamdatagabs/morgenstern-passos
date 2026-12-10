document.getElementById("year").textContent = new Date().getFullYear();


const root = document.body;
const status = document.getElementById("accessibility-status");
let fontLevel = 0;

function announce(message) {
  if (status) status.textContent = message;
}

document.getElementById("font-increase")?.addEventListener("click", () => {
  fontLevel = Math.min(fontLevel + 1, 2);
  root.classList.toggle("text-large", fontLevel === 1);
  root.classList.toggle("text-larger", fontLevel === 2);
  announce(fontLevel === 1 ? "Texto ampliado." : "Texto ampliado ao máximo.");
});

document.getElementById("font-decrease")?.addEventListener("click", () => {
  fontLevel = Math.max(fontLevel - 1, 0);
  root.classList.toggle("text-large", fontLevel === 1);
  root.classList.toggle("text-larger", fontLevel === 2);
  announce(fontLevel === 0 ? "Tamanho original restaurado." : "Texto reduzido.");
});

document.getElementById("contrast-toggle")?.addEventListener("click", (event) => {
  const enabled = root.classList.toggle("high-contrast");
  event.currentTarget.setAttribute("aria-pressed", String(enabled));
  announce(enabled ? "Alto contraste ativado." : "Alto contraste desativado.");
});

document.getElementById("accessibility-reset")?.addEventListener("click", () => {
  fontLevel = 0;
  root.classList.remove("text-large", "text-larger", "high-contrast");
  document.getElementById("contrast-toggle")?.setAttribute("aria-pressed", "false");
  announce("Configurações de acessibilidade restauradas.");
});
