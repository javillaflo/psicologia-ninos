/* 🎠 script.js - Carrusel y efectos suaves */

// ----- Carrusel automático -----
let currentImage = 0;
const images = document.querySelectorAll('.carousel img');
const totalImages = images.length;

function showNextImage() {
  images[currentImage].classList.remove('active');
  currentImage = (currentImage + 1) % totalImages;
  images[currentImage].classList.add('active');
}

setInterval(showNextImage, 4000); // cambia cada 4 segundos

// ----- Desplazamiento suave al hacer clic en enlaces -----
document.querySelectorAll('a[href^="#"]').forEach(enlace => {
  enlace.addEventListener('click', function (e) {
    e.preventDefault();
    const destino = document.querySelector(this.getAttribute('href'));
    if (destino) {
      destino.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
