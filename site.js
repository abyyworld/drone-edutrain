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

  // the lesson film: starts silent, and stays still for people who ask for less motion
  const film = $('film'), pauza = $('pauza');
  const show = () => {
    pauza.classList.toggle('off', film.paused);
    pauza.setAttribute('aria-label', film.paused ? 'Videoni boshlash' : 'Videoni to‘xtatish');
  };
  film.addEventListener('play', show);
  film.addEventListener('pause', show);
  pauza.hidden = false;
  show();
  // it plays only while it is on screen, until the visitor pauses it
  let stopped = matchMedia('(prefers-reduced-motion: reduce)').matches;
  pauza.addEventListener('click', () => {
    stopped = !film.paused;
    if (stopped) film.pause(); else film.play().catch(() => {});
  });
  // music is off until the visitor turns it on: browsers block sound on their own
  const ovoz = $('ovoz');
  const sound = () => {
    ovoz.classList.toggle('off', film.muted);
    ovoz.setAttribute('aria-label', film.muted ? 'Musiqani yoqish' : 'Musiqani o‘chirish');
  };
  ovoz.hidden = false;
  ovoz.addEventListener('click', () => {
    film.muted = !film.muted;
    if (!film.muted && film.paused) { stopped = false; film.play().catch(() => {}); }
  });
  film.addEventListener('volumechange', sound);
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !stopped) film.play().catch(() => {});
    else if (!e.isIntersecting) film.pause();
  }, { threshold: .3 }).observe(film);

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

  // header turns solid after the first screen starts to move; the phone bar comes up after it
  const top = $('top'), dock = $('dock'), aloqa = $('aloqa');
  const onScroll = () => {
    top.classList.toggle('solid', scrollY > 24 || nav.classList.contains('open'));
    const r = aloqa.getBoundingClientRect();
    dock.classList.toggle('up', scrollY > innerHeight * .8 && !(r.top < innerHeight * .7 && r.bottom > 0));
  };
  addEventListener('scroll', onScroll, { passive: true });
  btn.addEventListener('click', onScroll);
  nav.addEventListener('click', onScroll);
  onScroll();

  // the light on a button follows the pointer
  addEventListener('pointermove', e => {
    const b = e.target.closest?.('.main, .mirror, a.glass');
    if (!b) return;
    const r = b.getBoundingClientRect();
    b.style.setProperty('--x', e.clientX - r.left + 'px');
    b.style.setProperty('--y', e.clientY - r.top + 'px');
  }, { passive: true });

  // one pack is 11 drones: 10 pupils and 1 trainer
  const soni = $('soni'), fleet = $('fleet');
  const drone = cls => `<svg class="${cls}" viewBox="0 0 24 18"><circle cx="5" cy="4.5" r="3.2"/><circle cx="19" cy="4.5" r="3.2"/><circle cx="5" cy="13.5" r="3.2"/><circle cx="19" cy="13.5" r="3.2"/><path d="M8 7l8 4M16 7l-8 4"/></svg>`;
  const count = () => {
    const n = +soni.value, packs = Math.ceil(n / 10);
    $('soni-ko').textContent = n;
    soni.setAttribute('aria-valuetext', `${n} o‘quvchi, ${packs} ta paket`);
    $('paket').textContent = `${packs} ta paket`;
    $('tafsil').textContent = `${packs * 11} ta dron: ${packs * 10} tasi o‘quvchilarga, ${packs} tasi trenerlarga`;
    fleet.classList.toggle('many', packs > 6);
    fleet.innerHTML = Array.from({ length: packs }, (_, p) =>
      `<div>${Array.from({ length: 10 }, (_, i) => drone(p * 10 + i < n ? 'on' : '')).join('')}${drone('on t')}</div>`).join('');
    return `${n} o‘quvchi uchun ${packs} ta paket (${packs * 11} ta dron) bo‘yicha narx va taklif kerak.`;
  };
  soni.addEventListener('input', count);
  count();
  let filled = '';
  $('sorash').addEventListener('click', () => {
    const x = $('xabar');
    if (!x.value.trim() || x.value === filled) x.value = filled = count();
  });

  // The form writes the message and opens it in Telegram or email. The visitor presses send there.
  $('form').addEventListener('submit', e => {
    e.preventDefault();
    const missing = [$('ism'), $('telefon')].filter(f => {
      const empty = !f.value.trim();
      f.setAttribute('aria-invalid', empty);
      return empty;
    });
    if (missing.length) {
      $('holat').textContent = 'Ismingiz va telefon raqamingizni kiriting.';
      missing[0].focus();
      return;
    }
    const text = ['Assalomu alaykum! Dron darslari bo‘yicha yozyapman.',
      'Ism: ' + $('ism').value.trim(), 'Telefon: ' + $('telefon').value.trim(),
      $('muassasa').value.trim() && 'Muassasa: ' + $('muassasa').value.trim(),
      $('xabar').value.trim()].filter(Boolean).join('\n');
    const q = encodeURIComponent(text), mail = e.submitter?.value === 'email';
    if (mail) location.href = `mailto:sales@drone-edutrain.uz?subject=${encodeURIComponent('Dron darslari: narx va taklif')}&body=${q}`;
    else open(`https://t.me/MirzobekMalikov?text=${q}`, '_blank', 'noopener');
    $('holat').textContent = (mail ? 'Email' : 'Telegram') + ' ochildi. Xabar tayyor, u yerda yuborish tugmasini bosing. Ochilmasa, +998 95 190 33 55 raqamiga qo‘ng‘iroq qiling.';
  });
}
