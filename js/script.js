function aumentarFonte() {
  document.body.style.fontSize = "22px";
}

function diminuirFonte() {
  document.body.style.fontSize = "16px";
}

function lerTexto() {
  const texto = document.body.innerText;
  const fala = new SpeechSynthesisUtterance(texto);
  fala.lang = "pt-BR";
  speechSynthesis.speak(fala);
}

function clickToggle () {
  const btn = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.nav-mobile');
  btn.addEventListener('click', () => {
    menu.classList.toggle('active');
    btn.classList.toggle('active1');
  })
}

clickToggle();
