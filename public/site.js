(() => {
document.documentElement.lang = 'en';
function initMobileMenu() {
  const header = document.querySelector('.site-header');
  const nav = header?.querySelector('nav');
  if (!header || !nav) throw new Error('Mobile menu requires a site header and navigation.');

  const menu = document.createElement('div');
  menu.className = 'mobile-menu';
  menu.id = 'mobile-menu';

  const heading = document.createElement('div');
  heading.className = 'mobile-menu-heading';
  const title = document.createElement('span');
  title.dataset.en = 'Marathi Biodata';
  title.textContent = 'Marathi Biodata';
  const close = document.createElement('button');
  close.className = 'mobile-menu-close';
  close.type = 'button';
  close.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Close menu' : 'मेनू बंद करा');
  close.textContent = '×';
  heading.append(title, close);

  const toggle = document.createElement('button');
  toggle.className = 'mobile-menu-toggle';
  toggle.type = 'button';
  toggle.setAttribute('aria-controls', menu.id);
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Open menu' : 'मेनू उघडा');
  for (let i = 0; i < 3; i += 1) {
    toggle.append(document.createElement('span'));
  }

  header.insertBefore(toggle, nav);
  header.insertBefore(menu, nav);
  menu.append(heading, nav);

  const mobileViewport = matchMedia('(max-width: 860px)');
  let isOpen = false;
  const syncAccessibleState = () => menu.setAttribute('aria-hidden', String(mobileViewport.matches && !isOpen));
  const closeMenu = (restoreFocus = true) => {
    if (!isOpen) return;
    isOpen = false;
    menu.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('mobile-menu-open');
    syncAccessibleState();
    toggle.setAttribute('aria-label', 'Open menu');
    close.setAttribute('aria-label', 'Close menu');
    if (restoreFocus) toggle.focus();
  };
  const openMenu = () => {
    isOpen = true;
    menu.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('mobile-menu-open');
    syncAccessibleState();
    toggle.setAttribute('aria-label', 'Close menu');
    close.setAttribute('aria-label', 'Close menu');
    close.focus();
  };

  syncAccessibleState();
  toggle.addEventListener('click', () => isOpen ? closeMenu() : openMenu());
  close.addEventListener('click', () => closeMenu());
  menu.addEventListener('click', (event) => {
    if (event.target === menu) closeMenu();
  });
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu(false);
  });
  menu.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeMenu();
      return;
    }
    if (event.key !== 'Tab' || !isOpen) return;
    const focusable = [...menu.querySelectorAll('a[href], button:not(:disabled)')];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  mobileViewport.addEventListener('change', () => {
    closeMenu(false);
    syncAccessibleState();
  });
}

initMobileMenu();
})();