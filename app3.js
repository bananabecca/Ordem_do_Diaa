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

const modal = document
    .querySelector('dialog');

function openModal() {
    modal.showModal();
}

function closeModal() {
    modal.close();
}