// 🌀 PRELOADER
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add("fade-out");
      setTimeout(() => preloader.style.display = "none", 800);
    }, 1800);
  }
});

// 🌙 Alternar Dark Mode
const toggle = document.getElementById("darkModeToggle");

function aplicarTemaDarkMode() {
  const modoEscuroAtivo = localStorage.getItem("dark-mode") === "true";
  if (modoEscuroAtivo) {
    document.body.classList.add("dark-mode");
    if (toggle) toggle.textContent = "☀️";
  } else {
    document.body.classList.remove("dark-mode");
    if (toggle) toggle.textContent = "🌙";
  }
}

if (toggle) {
  aplicarTemaDarkMode();
  toggle.addEventListener("click", () => {
    const ativar = !document.body.classList.contains("dark-mode");
    localStorage.setItem("dark-mode", ativar);
    aplicarTemaDarkMode();
  });
}

// ✨ Animação de rolagem
function revelarAoRolar() {
  const elementos = document.querySelectorAll('.revelar');
  elementos.forEach(el => {
    const topo = el.getBoundingClientRect().top;
    const alturaTela = window.innerHeight * 0.85;
    if (topo < alturaTela) el.classList.add('visivel');
  });
}
window.addEventListener('scroll', revelarAoRolar);
window.addEventListener('load', revelarAoRolar);

// 📬 Formulário funcional
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-contato");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Mensagem enviada com sucesso! Obrigada pelo contato 😊");
      form.reset();
    });
  }
});
