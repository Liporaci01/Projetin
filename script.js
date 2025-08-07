// Efeito Parallax customizado para dispositivos que não suportam background-attachment: fixed
window.addEventListener('scroll', function() {
  const parallaxEls = document.querySelectorAll('.parallax');
  parallaxEls.forEach(el => {
    const speed = 0.5;
    const offset = window.pageYOffset;
    el.style.backgroundPositionY = (offset * speed) + 'px';
  });
});

document.addEventListener('DOMContentLoaded', function() {
  const astroImg = document.querySelector('.parallax-header .img-astro');
  if (astroImg) {
    astroImg.addEventListener('click', function() {
      // Remover texto anterior, se existir
      const oldText = document.querySelector('.texto-pulo');
      if (oldText) oldText.remove();
      // Adicionar classe de pulo
      astroImg.classList.remove('pular');
      void astroImg.offsetWidth; // reflow para reiniciar animação
      astroImg.classList.add('pular');
      // Criar texto flutuante
      const texto = document.createElement('div');
      texto.className = 'texto-pulo';
      texto.textContent = 'Para o infinito e além! 🚀';
      astroImg.parentElement.insertBefore(texto, astroImg);
      setTimeout(() => {
        astroImg.classList.remove('pular');
        texto.remove();
      }, 800);
    });
  }
});
