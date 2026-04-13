// ============================================================
//  script.js — IoT 2026
//  Lógica: Intersection Observer para animação de entrada
// ============================================================

// 1. Selecionamos todos os elementos que queremos animar
//    A classe .reveal é adicionada via JS (não no HTML) para
//    garantir que sem JS o conteúdo fique visível normalmente.
const sections = document.querySelectorAll(
  '.card, .channel, .roadmap__step, .book-card, .media-card, .video-list__item, .link-pill, .tip, .intro__text'
);

// 2. Adicionamos a classe inicial (estado "invisível") em cada elemento
sections.forEach(el => el.classList.add('reveal'));

// 3. Criamos o Observer — ele "vigia" quando cada elemento entra na tela
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Atraso cascata: cada item entra um pouco depois do anterior
        entry.target.style.animationDelay = `${index * 0.08}s`;
        entry.target.classList.add('visible');

        // Para de observar após a animação (otimização)
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.1,      // Dispara quando 10% do elemento está visível
    rootMargin: '0px 0px -40px 0px'  // Margem negativa: anima um pouco antes do fim da tela
  }
);

// 4. Registramos cada elemento no observer
sections.forEach(el => observer.observe(el));

// ============================================================
//  EXPLICAÇÃO DA LÓGICA (para estudo):
//
//  IntersectionObserver é uma API moderna do browser que
//  substitui o antigo método de calcular scroll com
//  window.addEventListener('scroll', ...) + getBoundingClientRect().
//
//  Como funciona:
//  - Criamos um "observador" que monitora elementos no DOM.
//  - Quando um elemento entra na viewport (área visível), a
//    callback recebe um array de "entries" (entradas).
//  - entry.isIntersecting = true significa "está visível".
//  - Adicionamos a classe .visible que dispara o @keyframes
//    fadeInUp definido no CSS.
//  - Chamamos observer.unobserve() para parar de vigiar o
//    elemento após a animação — isso melhora a performance.
//
//  O animationDelay cascata (index * 0.08s) cria o efeito
//  de "itens entrando em sequência" sem precisar de timers
//  manuais (setTimeout).
// ============================================================
