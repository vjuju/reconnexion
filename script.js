// Menu mobile
const toggle = document.querySelector('.top__toggle');
const menu = document.getElementById('menu');

toggle.addEventListener('click', () => {
  const open = menu.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Fermer' : 'Menu';
});

menu.addEventListener('click', (e) => {
  if (e.target.closest('a') && menu.classList.contains('is-open')) toggle.click();
});
