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

// Carrousel des modules : défilement natif (doigt, molette, clavier) + boutons
const track = document.querySelector('.carousel__track');
if (track) {
  const cards = [...track.children];
  const [prev, next] = document.querySelectorAll('.carousel__btn');
  const status = document.querySelector('.carousel__status');
  const smooth = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  const step = () => cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 24);

  const update = () => {
    const max = track.scrollWidth - track.clientWidth - 2;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max;
    const first = Math.min(cards.length, Math.round(track.scrollLeft / step()) + 1);
    const visible = Math.max(1, Math.floor((track.clientWidth + 24) / step()));
    const last = Math.min(cards.length, first + visible - 1);
    status.textContent = first === last ? `Module ${first} sur ${cards.length}` : `Modules ${first} à ${last} sur ${cards.length}`;
  };

  [prev, next].forEach((btn) => btn.addEventListener('click', () => {
    track.scrollBy({ left: Number(btn.dataset.dir) * step(), behavior: smooth });
  }));
  let raf;
  track.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
  window.addEventListener('resize', update);
  update();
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
