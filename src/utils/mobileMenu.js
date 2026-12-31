export function initMobileMenu() {
  const header = document.querySelector('.site-header');
  const nav = header?.querySelector('nav');
  const language = header?.querySelector('.lang-switch');
  if (!header || !nav || !language) throw new Error('Mobile menu requires a site header, navigation, and language switch.');

  const menu = document.createElement('div');
  menu.className = 'mobile-menu';
  menu.id = 'mobile-menu';

  const heading = document.createElement('div');
  heading.className = 'mobile-menu-heading';
  const title = document.createElement('span');
  title.dataset.en = 'Marathi Biodata';
  title.dataset.mr = 'मराठी बायोडाटा';
  title.textContent = document.documentElement.lang === 'en' ? 'Marathi Biodata' : 'मराठी बायोडाटा';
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

  header.insertBefore(toggle, language);
  header.insertBefore(menu, nav);
  menu.append(heading, language, nav);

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
    toggle.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Open menu' : 'मेनू उघडा');
    close.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Close menu' : 'मेनू बंद करा');
    if (restoreFocus) toggle.focus();
  };
  const openMenu = () => {
    isOpen = true;
    menu.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('mobile-menu-open');
    syncAccessibleState();
    toggle.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Close menu' : 'मेनू बंद करा');
    close.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Close menu' : 'मेनू बंद करा');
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
  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.addEventListener('click', () => {
      requestAnimationFrame(() => {
        toggle.setAttribute('aria-label', document.documentElement.lang === 'en'
          ? (isOpen ? 'Close menu' : 'Open menu')
          : (isOpen ? 'मेनू बंद करा' : 'मेनू उघडा'));
        close.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Close menu' : 'मेनू बंद करा');
      });
    });
  });
}
