(() => {
  'use strict';
  const views = [...document.querySelectorAll('.view')];
  const menu = document.getElementById('menu');
  const nav = document.getElementById('sidebar');
  const links = [...nav.querySelectorAll('.nav-link')];
  document.documentElement.classList.add('js');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
  }
  function route(focus = false) {
    const key = location.hash.substring(1) || 'home';
    if (key === 'main') {
      if (focus) document.getElementById('main').focus();
      return;
    }
    const item = document.getElementById(key);
    const page = item?.closest('.view') ?? views[0];
    for (const view of views) view.hidden = view !== page;
    for (const link of links) {
      if (link.hash === '#' + page.id) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    setMenu(false);
    if (item && item !== page && page.contains(item)) item.scrollIntoView();
    else window.scrollTo(0, 0);
    if (focus) page.focus({ preventScroll: true });
  }
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => {
    if (e.target.closest('a')?.hash === location.hash) {
      setMenu(false);
      document.querySelector('.view:not([hidden])')?.focus();
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });
  window.addEventListener('hashchange', () => route(true));
  route();
})();
