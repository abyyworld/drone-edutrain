{
  const $ = id => document.getElementById(id);

  // light and dark: follow the device until the visitor picks one
  const root = document.documentElement, sys = matchMedia('(prefers-color-scheme: dark)');
  const paint = () => {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : sys.matches;
    root.classList.toggle('is-dark', dark);
    $('mavzu').setAttribute('aria-label', dark ? 'Yorug‘ mavzuga o‘tish' : 'Qorong‘i mavzuga o‘tish');
  };
  $('mavzu').addEventListener('click', () => {
    root.dataset.theme = root.classList.contains('is-dark') ? 'light' : 'dark';
    try { localStorage.setItem('mavzu', root.dataset.theme); } catch {}
    paint();
  });
  sys.addEventListener('change', paint);
  paint();

  // the film at the top: silent, and still for people who ask for less motion
  const film = $('film'), pauza = $('pauza');
  const show = () => {
    pauza.classList.toggle('off', film.paused);
    pauza.setAttribute('aria-label', film.paused ? 'Videoni boshlash' : 'Videoni to‘xtatish');
  };
  film.addEventListener('play', show);
  film.addEventListener('pause', show);
  pauza.addEventListener('click', () => film.paused ? film.play().catch(() => {}) : film.pause());
  pauza.hidden = false;
  show();
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) film.play().catch(() => {});

  // phone menu
  const btn = $('menyu'), nav = $('nav');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? 'Yopish' : 'Menyu';
  };
  btn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); btn.focus(); }
  });

  // This is a preview: the form checks the fields but sends nothing, and says so.
  $('form').addEventListener('submit', e => {
    e.preventDefault();
    const missing = [$('ism'), $('telefon')].filter(f => {
      const empty = !f.value.trim();
      f.setAttribute('aria-invalid', empty);
      return empty;
    });
    $('holat').textContent = missing.length
      ? 'Ismingiz va telefon raqamingizni kiriting.'
      : 'Bu namuna sahifa, shuning uchun xabar yuborilmadi. Hozircha +998 95 190 33 55 raqamiga qo‘ng‘iroq qiling.';
    if (missing.length) missing[0].focus();
  });
}
