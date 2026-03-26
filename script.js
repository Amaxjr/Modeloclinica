/* ============================================================
   BARBEARIA ELITE — script.js
   
   Funcionalidades:
   1. Navbar muda de aparência ao rolar a página
   2. Animação de entrada nos elementos ao aparecer na tela
   3. Fechamento do menu mobile ao clicar em um link (futuro uso)
   ============================================================ */

/* -------------------- 1. NAVBAR COM SCROLL -------------------- */
/*
  Adiciona a classe "navbar--scrolled" na navbar quando
  o usuário rola mais de 50px para baixo.
  O CSS usa essa classe para escurecer o fundo.
*/

const navbar = document.querySelector('.navbar');

function handleNavbarScroll() {
  if (window.scrollY > 50) {
    navbar.classList.add('navbar--scrolled');
  } else {
    navbar.classList.remove('navbar--scrolled');
  }
}

// Escuta o evento de scroll
window.addEventListener('scroll', handleNavbarScroll);

// Roda uma vez ao carregar (caso a página já esteja rolada)
handleNavbarScroll();


/* -------------------- 2. ANIMAÇÃO DE ENTRADA (FADE IN) -------------------- */
/*
  Usa IntersectionObserver para observar elementos com a classe "fade-in".
  Quando um elemento entra na viewport, adiciona a classe "visible"
  que dispara a animação via CSS.
  
  Como usar: adicione a classe "fade-in" em qualquer elemento no HTML
  para que ele apareça com animação ao ser visualizado.
*/

// Adiciona a classe "fade-in" automaticamente nos elementos que queremos animar
const animatedElements = document.querySelectorAll(
  '.card, .depoimento, .sobre__texto, .sobre__visual, .stat'
);

animatedElements.forEach(el => {
  el.classList.add('fade-in');
});

// Injeta o CSS da animação dinamicamente (evita dependência de arquivo extra)
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  .fade-in {
    opacity: 0;
    transform: translateY(24px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  .fade-in.visible {
    opacity: 1;
    transform: translateY(0);
  }
`;
document.head.appendChild(styleSheet);

// Cria o observer
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Pequeno delay escalonado para elementos em grupo (efeito cascata)
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 80);

        // Para de observar após animar (mais performático)
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.1,     // Dispara quando 10% do elemento está visível
    rootMargin: '0px 0px -40px 0px' // Um pouco antes de sair da viewport
  }
);

// Observa cada elemento
animatedElements.forEach(el => observer.observe(el));


/* -------------------- 3. SCROLL SUAVE PARA ÂNCORAS -------------------- */
/*
  Garante scroll suave ao clicar nos links de navegação (#servicos, #sobre, etc.)
  em navegadores que não suportam scroll-behavior nativo no CSS.
*/

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    const targetEl = document.querySelector(targetId);

    if (targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


/* -------------------- 4. ANO DINÂMICO NO FOOTER (BÔNUS) -------------------- */
/*
  Atualiza o ano no rodapé automaticamente.
  Para usar, adicione o id "footer-year" em um elemento no HTML.
  Exemplo: <span id="footer-year"></span>
*/

const yearEl = document.getElementById('footer-year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
