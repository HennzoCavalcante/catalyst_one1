
document.addEventListener("DOMContentLoaded", function () {

  let slideAtual = 0;

  const slides = document.querySelectorAll(".slide");
  const bolinhas = document.querySelectorAll(".bolinha");
  const setas = document.querySelectorAll(".seta");

  function mostrarSlide(indice) {

    slides[slideAtual].classList.remove("active");
    bolinhas[slideAtual].classList.remove("ativa");

    slideAtual = (indice + slides.length) % slides.length;

    slides[slideAtual].classList.add("active");
    bolinhas[slideAtual].classList.add("ativa");
  }

  // Setas
  setas.forEach(function (seta) {
    seta.addEventListener("click", function () {
      const direcao = Number(seta.dataset.direcao);
      mostrarSlide(slideAtual + direcao);
    });
  });

  // Bolinhas
  bolinhas.forEach(function (bolinha) {
    bolinha.addEventListener("click", function () {
      const indice = Number(bolinha.dataset.slide);
      mostrarSlide(indice);
    });
  });

  // Troca automática
  setInterval(function () {
    mostrarSlide(slideAtual + 1);
  }, 5000);

});