{
  const byId = id => document.getElementById(id);

  // ten pupil drones in the kit picture
  byId('ten').innerHTML = '<img src="img/dron-kichik.webp" alt="" width="240" height="120">'.repeat(10);

  // phone menu
  const btn = byId('menyu'), nav = byId('nav');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? 'Yopish' : 'Menyu';
  };
  btn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // This is a preview: the form checks the fields but sends nothing, and says so.
  byId('form').addEventListener('submit', e => {
    e.preventDefault();
    const missing = [byId('ism'), byId('telefon')].filter(f => {
      const empty = !f.value.trim();
      f.setAttribute('aria-invalid', empty);
      return empty;
    });
    byId('holat').textContent = missing.length
      ? 'Ismingiz va telefon raqamingizni kiriting.'
      : 'Bu namuna sahifa, shuning uchun xabar yuborilmadi. Hozircha +998 95 190 33 55 raqamiga qo‘ng‘iroq qiling.';
    if (missing.length) missing[0].focus();
  });
}
