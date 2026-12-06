// só uns efeitos visuais, não mexe em nenhum dado real

document.addEventListener('DOMContentLoaded', () => {
  animateProgressBars();
  animateCounters();
  setupRevealOnScroll();
  setupTrocaDeTema();
});

function setupTrocaDeTema() {
  const botoes = document.querySelectorAll('#botao-tema, #botao-tema-pc');

  botoes.forEach((botao) => {
    botao.addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
      const estaEscuro = document.documentElement.classList.contains('dark');
      localStorage.setItem('tema', estaEscuro ? 'escuro' : 'claro');
    });
  });
}

function animateProgressBars() {
  const bars = document.querySelectorAll('.barra-progresso');
  bars.forEach((bar, index) => {
    const target = bar.dataset.width || '0';
    setTimeout(() => {
      bar.style.width = target + '%';
    }, 150 + index * 90);
  });
}

function formatCurrencyBRL(value) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

function animateCounters() {
  const counters = document.querySelectorAll('[data-count]');

  counters.forEach((el) => {
    const target = parseFloat(el.dataset.count);
    const type = el.dataset.type || 'integer';
    const duration = 900;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;

      el.textContent =
        type === 'currency'
          ? formatCurrencyBRL(value)
          : Math.round(value).toString();

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }

    requestAnimationFrame(tick);
  });
}

function setupRevealOnScroll() {
  const elements = document.querySelectorAll('.aparecer');

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('visivel'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visivel');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  elements.forEach((el) => observer.observe(el));
}
