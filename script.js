document.documentElement.classList.add('js');

// Menu mobile
const toggle = document.querySelector('.top__toggle');
const menu = document.getElementById('menu');
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Fermer' : 'Menu';
  });
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a') && menu.classList.contains('is-open')) toggle.click();
  });
}

// Le schéma de liens se dessine une seule fois, quand il devient visible
const web = document.querySelector('.web');
if (web) {
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        web.classList.add('is-drawn');
        io.disconnect();
      }
    }, { threshold: 0.35 });
    io.observe(web);
  } else {
    web.classList.add('is-drawn');
  }
}

// Apparition de chaque section au défilement (une seule fois)
const sections = document.querySelectorAll('main > section:not(.banner)');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        reveal.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  sections.forEach((s) => { s.classList.add('reveal'); reveal.observe(s); });
}
