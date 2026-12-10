document.getElementById("year").textContent = new Date().getFullYear();

const root = document.body;
const status = document.getElementById("accessibility-status");
const increaseButton = document.getElementById("font-increase");
const decreaseButton = document.getElementById("font-decrease");
const contrastButton = document.getElementById("contrast-toggle");
const resetButton = document.getElementById("accessibility-reset");

let fontLevel = 0;

// Capture the original computed font size before applying any user setting.
// Scaling each element (rather than only body) also scales text styled in px.
const fontSizes = new Map();
document.querySelectorAll("body, body *").forEach((element) => {
  if (element instanceof HTMLElement) {
    fontSizes.set(element, Number.parseFloat(getComputedStyle(element).fontSize));
  }
});

function announce(message) {
  if (status) status.textContent = message;
}

function applyFontLevel() {
  const scale = [1, 1.15, 1.3][fontLevel];
  fontSizes.forEach((originalSize, element) => {
    element.style.fontSize = `${originalSize * scale}px`;
  });

  if (decreaseButton) decreaseButton.disabled = fontLevel === 0;
  if (increaseButton) increaseButton.disabled = fontLevel === 2;
}

increaseButton?.addEventListener("click", () => {
  fontLevel = Math.min(fontLevel + 1, 2);
  applyFontLevel();
  announce(fontLevel === 1 ? "Texto ampliado em 15%." : "Texto ampliado em 30%.");
});

decreaseButton?.addEventListener("click", () => {
  fontLevel = Math.max(fontLevel - 1, 0);
  applyFontLevel();
  announce(fontLevel === 0 ? "Tamanho original restaurado." : "Texto reduzido em um nível.");
});

contrastButton?.addEventListener("click", (event) => {
  const enabled = root.classList.toggle("high-contrast");
  event.currentTarget.setAttribute("aria-pressed", String(enabled));
  announce(enabled ? "Alto contraste ativado." : "Alto contraste desativado.");
});

resetButton?.addEventListener("click", () => {
  fontLevel = 0;
  fontSizes.forEach((_, element) => element.style.removeProperty("font-size"));
  root.classList.remove("high-contrast");
  contrastButton?.setAttribute("aria-pressed", "false");
  applyFontLevel();
  announce("Configurações de acessibilidade restauradas.");
});

applyFontLevel();
