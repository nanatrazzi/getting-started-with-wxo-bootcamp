const menu = document.querySelector('.bootcamp-menu');
const sidebar = document.getElementById('bootcamp-sidebar');

if (menu && sidebar) {
  function setMenuOpen(open) {
    sidebar.classList.toggle('is-open', open);
    menu.setAttribute('aria-expanded', String(open));
  }

  menu.addEventListener('click', () => {
    setMenuOpen(menu.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      menu.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (!sidebar.contains(event.target) && !menu.contains(event.target)) {
      setMenuOpen(false);
    }
  });

  window.matchMedia('(max-width: 768px)').addEventListener('change', () => setMenuOpen(false));
}
