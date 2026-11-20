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
