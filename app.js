document.getElementById('cocageladaButton').addEventListener('click', function() {
  document.getElementById('mobileMenu').classList.add('show');
});

document.getElementById('closeButton').addEventListener('click', function() {
  document.getElementById('mobileMenu').classList.remove('show');
});

function scrollCarouselLeft() {
  const carousel = document.getElementById('carousel');
  carousel.scrollBy({
    left: -300,
    behavior: 'smooth'
  });
}

function scrollCarouselRight() {
  const carousel = document.getElementById('carousel');
  carousel.scrollBy({
    left: 300,
    behavior: 'smooth'
  });
}
function funcao1() {
  alert("Você foi hackeado, parabéns!");

  const downloadSection = document.getElementById("Download");
  downloadSection.style.backgroundColor = "#45045e";

  const button = document.querySelector(".button");
  button.textContent = "Agora já foi!";
}

