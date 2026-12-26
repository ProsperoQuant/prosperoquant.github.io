(() => {
  const params = new URLSearchParams(location.search);
  const wanted = (params.get('lang') || navigator.language || 'en').toLowerCase().split('-')[0];
  const sections = [...document.querySelectorAll('section[data-lang]')];
  const view = sections.find(s => s.lang === wanted) || sections[0];
  const lang = view.lang;
  document.documentElement.lang = lang;
  document.title = view.dataset.title;
  sections.forEach(s => { s.hidden = s !== view; });
  document.querySelector('.zc-switch').setAttribute('aria-label',view.dataset.languages);
  for (const a of document.querySelectorAll('.zc-switch a')) {
    if (a.lang === lang) a.setAttribute('aria-current','page');
    if (location.hash === '#contact') a.hash = 'contact';
  }
  const panel=view.querySelector('.zc-form');
  if (panel) {
    panel.id = 'contact';
    if (location.hash === '#contact') panel.scrollIntoView();
  }
})();
