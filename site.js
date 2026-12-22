{
  const $ = id => document.getElementById(id);

  // the 11 drones in one kit: ten for pupils, one for the trainer
  const mark = '<img src="img/dron-kichik.webp" width="240" height="120" alt="">';
  $('fleet').innerHTML = `<div>${mark.repeat(10)}</div>${mark}`;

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

  // ---- the flight floor: 5 x 3 tiles, row 0 is the far side ----
  const COLS = 5, ROWS = 3, MAX = 8;
  const MOVES = { forward: [0, -1], back: [0, 1], left: [-1, 0], right: [1, 0] };
  const PADS = [[3, 0], [0, 1], [4, 2], [2, 0], [1, 2]];
  const wait = ms => new Promise(r => setTimeout(r, ms));
  let start = [1, 2], at = [...start], level = 0, busy = false, won = false;
  let prog = ['forward', 'forward', 'right', 'right'];

  const put = (el, [c, r], z, tail = '') => {
    el.style.transform = `translate3d(calc(${c} * var(--t)), calc(${r} * var(--t)), ${z}px) ${tail}`;
  };
  const place = () => {
    put($('soya'), [at[0] + .5, at[1] + .5], 3);
    put($('dron'), [at[0] + .5, at[1] + .8], 4, 'rotateX(-62deg)');
  };
  const tilt = $('dron').querySelector('.tilt');
  const say = text => { $('xabarcha').textContent = text; };

  const draw = () => {
    put($('pad'), PADS[level], 2);
    $('bloklar').innerHTML =
      '<li class="hat">when <svg aria-label="flag" role="img"><use href="#bayroq"/></svg> clicked</li><li>take off</li>' +
      prog.map((m, i) => `<li class="own">${m}<button type="button" class="x" data-i="${i}" aria-label="${i + 1}-blokni o‘chirish: ${m}">×</button></li>`).join('') +
      '<li>land</li>';
    $('python').textContent = ['drone.take_off()', ...prog.map(m => `drone.${m}()`), 'drone.land()'].join('\n');
    lock();
  };
  const lock = () => {
    document.querySelectorAll('.editor .x, #tozala, #uchir').forEach(b => { b.disabled = busy; });
    document.querySelectorAll('[data-add]').forEach(b => { b.disabled = busy || won; });
    $('uchir').querySelector('span').textContent = won ? 'Keyingi topshiriq' : 'Uchirish';
    $('tozala').hidden = won;
    $('uchir').style.gridColumn = won ? '1 / -1' : '';
  };
  const light = i => {
    const items = [...$('bloklar').children];
    items.forEach((li, n) => li.classList.toggle('now', n === i));
    const li = items[i], box = $('bloklar').parentElement;
    if (li) box.scrollTop = li.offsetTop - box.offsetTop - box.clientHeight / 2;
  };

  const fly = async () => {
    busy = true; lock();
    const seen = $('stage').getBoundingClientRect();
    if (seen.top < 60 || seen.bottom > innerHeight) $('stage').scrollIntoView({ block: 'start' });
    if (at.join() !== start.join()) { at = [...start]; place(); await wait(800); }
    say('Dron uchmoqda.');
    light(1); $('stage').classList.add('up'); await wait(750);
    let out = false;
    for (const [i, m] of prog.entries()) {
      const [dx, dy] = MOVES[m], next = [at[0] + dx, at[1] + dy];
      light(i + 2);
      if (next[0] < 0 || next[0] >= COLS || next[1] < 0 || next[1] >= ROWS) { out = true; break; }
      at = next; place();
      tilt.style.transform = `rotate(${dx * 9}deg) translateY(${dy * 3}%)`;
      await wait(560); tilt.style.transform = ''; await wait(260);
    }
    light(out ? -1 : prog.length + 2);
    $('stage').classList.remove('up'); await wait(700);
    light(-1);
    const pad = PADS[level], far = Math.abs(pad[0] - at[0]) + Math.abs(pad[1] - at[1]);
    won = !out && far === 0;
    say(won ? 'Dron maydonchaga qo‘ndi! Xuddi shu dasturni Python’da ham ko‘ring.'
      : out ? 'Bu tomonda maydon tugadi, dron to‘xtadi. Dasturni o‘zgartiring.'
      : `Maydonchagacha yana ${far} katak bor. Dasturni o‘zgartiring.`);
    busy = false; lock();
  };
  const nextLevel = () => {
    start = [...at]; level = (level + 1) % PADS.length; prog = []; won = false;
    draw(); say('Yangi topshiriq: bloklarni qo‘shing va dronni maydonchaga qo‘ndiring.');
  };

  $('uchir').addEventListener('click', () => {
    if (busy) return;
    if (won) return nextLevel();
    if (!prog.length) return say('Avval blok qo‘shing, masalan forward.');
    fly();
  });
  $('tozala').addEventListener('click', () => { prog = []; draw(); say('Dastur bo‘sh. Blok qo‘shing.'); });
  document.querySelector('.add').addEventListener('click', e => {
    const m = e.target.dataset.add;
    if (!m) return;
    if (prog.length >= MAX) return say(`Dasturga ko‘pi bilan ${MAX} ta blok sig‘adi.`);
    prog.push(m); draw();
    say(`${m} qo‘shildi.`);
    const box = $('bloklar').parentElement; box.scrollTop = box.scrollHeight;
  });
  $('bloklar').addEventListener('click', e => {
    const i = e.target.dataset.i;
    if (i === undefined || busy) return;
    const m = prog[i];
    prog.splice(i, 1); won = false; draw(); say(`${m} o‘chirildi.`);
    (document.querySelectorAll('.editor .x')[Math.min(i, prog.length - 1)] || $('uchir')).focus();
  });
  const lang = py => {
    $('python').hidden = !py; $('bloklar').hidden = py;
    $('t-python').setAttribute('aria-pressed', py); $('t-scratch').setAttribute('aria-pressed', !py);
  };
  $('t-python').addEventListener('click', () => lang(true));
  $('t-scratch').addEventListener('click', () => lang(false));
  draw(); place();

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
