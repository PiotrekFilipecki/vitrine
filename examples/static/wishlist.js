import { DAY, WEEK, SNEAKER, releaseAt, STOPS, opacityAt, readEntries } from './wishlist-time.js';

const KEY = 'vitrine.store.wishlist.v1';
// Fictional sample launches put one item on sale, one almost ready and one still frosted after a week.
const SAMPLE = new Map([
  [SNEAKER, 9],
  ['over-ear-headphones', 5],
  ['eau-de-parfum', 16],
]);
const date = (time) =>
  new Date(time).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const button = (text) => {
  const el = document.createElement('button');
  el.type = 'button';
  el.textContent = text;
  return el;
};

function photograph(product, src, frost) {
  const box = document.createElement('span');
  box.className = 'wish-photo';
  const img = new Image(product.width, product.height);
  img.alt = '';
  img.src = src;
  box.append(img);
  const layers = frost
    ? STOPS.map((days) => {
        const pane = document.createElement('vitrine-shader');
        // The fallback uses the same relative blur strengths as presets/glass.json.
        pane.style.setProperty('--pending-blur', { 1: 3, 7: 9, 30: 18 }[days] + 'px');
        pane.setAttribute('effect', 'glass');
        pane.setAttribute('preset', 'preorder-' + days);
        pane.setAttribute('reveal', 'none');
        pane.setAttribute('aria-hidden', 'true');
        pane.append(img.cloneNode());
        box.append(pane);
        return pane;
      })
    : [];
  return {
    box,
    paint(days) {
      layers.forEach((pane, i) => {
        pane.style.opacity = String(opacityAt(days, i));
      });
    },
  };
}

function makeDialog() {
  const dialog = document.createElement('dialog');
  dialog.className = 'wishlist';
  dialog.setAttribute('aria-labelledby', 'wish-heading');
  // Literal template only. Catalogue and storage values never enter markup.
  dialog.innerHTML = `
    <div class="wish-top"><h2 id="wish-heading">Wishlist</h2><form method="dialog"><button autofocus>Close</button></form></div>
    <div class="wish-intro"><p role="status"></p><button type="button" data-switch></button></div>
    <div class="wish-clock">
      <label for="wish-day">Preview date <strong></strong></label>
      <input id="wish-day" type="range" step="1">
      <div class="wish-actions"><button type="button" data-today>Today</button><button type="button" data-week>Return in a week</button><button type="button" data-launch>Release day</button></div>
    </div>
    <ul class="wish-list"></ul>`;
  return dialog;
}

// Both fixture demos use this controller. The Next layout disposes it on navigation.
export function mountWishlist(catalog, base, staticSite, effects) {
  const products = new Map(catalog.products.map((p) => [p.handle, p]));
  const dialog = makeDialog();
  document.body.append(dialog);
  const find = (sel) => dialog.querySelector(sel);
  const list = find('ul');
  const range = find('input');
  const status = find('[role=status]');
  const toggle = find('[data-switch]');
  const opener = document.querySelector('[data-wishlist]');
  const buttons = () => document.querySelectorAll('[data-save]');
  let saved = new Map();
  let temporary = false;
  let sample = false;
  let frame = 0;

  function read() {
    if (temporary) return;
    try {
      saved = readEntries(JSON.parse(localStorage.getItem(KEY) ?? '[]'), products, Date.now());
    } catch (error) {
      if (error instanceof SyntaxError) saved.clear();
      else temporary = true;
    }
  }

  function sync() {
    opener.disabled = false;
    opener.textContent = 'Wishlist (' + saved.size + ')';
    for (const el of buttons()) {
      el.disabled = false;
      const active = saved.has(el.dataset.save);
      el.dataset.saved = String(active);
      el.textContent = active ? 'Remove from wishlist' : 'Save to wishlist';
      el.setAttribute('aria-label', el.textContent + ' · ' + products.get(el.dataset.save).title);
    }
    syncRelease(saved.get(SNEAKER)?.saved ?? Date.now());
  }

  function syncRelease(savedAt) {
    const release = releaseAt(savedAt);
    const released = release <= Date.now();
    for (const el of document.querySelectorAll('[data-release-label]')) {
      el.textContent = released
        ? 'Available now'
        : el.dataset.releaseLabel === 'short'
          ? 'Pre-order · ' + date(release)
          : 'Pre-order · ships ' + date(release);
    }
    for (const el of document.querySelectorAll('[data-release-date]')) {
      el.replaceChildren(
        released ? 'Available' : 'Ships',
        document.createElement('br'),
        released ? 'now' : date(release)
      );
    }
    for (const el of document.querySelectorAll(
      '[data-release], .preorder__card vitrine-shader, .card:has([data-release-label]) vitrine-shader'
    )) {
      const bind = 'date:' + new Date(release).toISOString();
      if (el.getAttribute('bind') !== bind) el.setAttribute('bind', bind);
    }
    const buy = document.querySelector('[data-preorder-buy]');
    if (buy) buy.firstChild.textContent = released ? 'Add to cart ' : 'Pre-order ';
  }

  function write() {
    try {
      if (!temporary) localStorage.setItem(KEY, JSON.stringify([...saved.values()]));
    } catch {
      temporary = true;
    }
    sync();
  }

  function change(handle) {
    read();
    const now = Date.now();
    if (saved.has(handle)) saved.delete(handle);
    else saved.set(handle, { handle, saved: now, seen: now });
    write();
  }

  function clearControls() {
    range.oninput = null;
    for (const el of dialog.querySelectorAll('.wish-actions button')) el.onclick = null;
  }

  function stop() {
    cancelAnimationFrame(frame);
    dialog.removeAttribute('data-playing');
  }

  function makeCard({ handle, saved: added, seen }, today) {
    const p = products.get(handle);
    const release = sample
      ? releaseAt(today, SAMPLE.get(handle))
      : handle === SNEAKER
        ? releaseAt(added)
        : null;
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = new URL('products/' + handle + (staticSite ? '.html' : ''), base);
    const src = new URL(
      (staticSite ? '../fixtures/products/w640/' : 'fixtures/products/') + p.id + '.webp',
      base
    );
    const photo = photograph(p, src, release !== null && effects);
    const meta = document.createElement('span');
    meta.className = 'card__meta';
    const name = document.createElement('b');
    name.textContent = p.title;
    meta.append(name, '€ ' + p.price);
    const note = document.createElement('span');
    note.className = 'card__note';
    link.append(photo.box, meta, note);
    item.append(link);
    if (!sample) {
      const remove = button('Remove');
      remove.setAttribute('aria-label', 'Remove ' + p.title);
      remove.onclick = () => {
        change(handle);
        sample = !saved.size;
        show();
        (list.querySelector('button') ?? find('form button')).focus();
      };
      item.append(remove);
    }
    const shipDate = release ? date(release) : '';
    if (!release) note.textContent = 'Available now';
    return {
      item,
      handle,
      release,
      seen,
      paint(time) {
        if (!release) return;
        const days = (release - time) / DAY;
        photo.paint(days);
        const left = Math.floor(release / DAY) - Math.floor(time / DAY);
        const description =
          days <= 0
            ? 'Available now'
            : left === 0
              ? 'Ships today'
              : 'Ships ' + shipDate + ' · ' + left + (left === 1 ? ' day left' : ' days left');
        if (note.textContent !== description) note.textContent = description;
      },
    };
  }

  function show(visit = false) {
    stop();
    const today = Date.now();
    const entries = sample
      ? [...SAMPLE.keys()].map((handle) => ({ handle, saved: today, seen: today }))
      : [...saved.values()];
    const cards = entries.map((entry) => makeCard(entry, today));
    list.replaceChildren(...cards.map((c) => c.item));
    const launches = cards.map((c) => c.release).filter((t) => t !== null);
    const clock = find('.wish-clock');
    clock.hidden = !launches.length;
    toggle.hidden = !saved.size;
    toggle.textContent = sample ? 'My wishlist (' + saved.size + ')' : 'Try three releases';
    status.textContent = sample
      ? saved.size
        ? 'Sample wishlist. Your saved items stay as they are.'
        : 'Your wishlist is empty. Try these three sample releases.'
      : temporary
        ? 'Storage is unavailable. Saved for this page only.'
        : 'Saved on this device.';
    if (!launches.length) return clearControls();
    const returning =
      visit &&
      cards.some(
        (c) =>
          c.release &&
          c.seen < c.release &&
          (Math.floor(today / DAY) > Math.floor(c.seen / DAY) || today >= c.release)
      );
    timeline(cards, launches, today, returning);
    if (visit && !sample) {
      // Only a real visit advances the baseline. Scrubbing and sample visits never do.
      for (const card of cards) if (card.release) saved.get(card.handle).seen = today;
      write();
      if (returning)
        status.textContent =
          'Last seen on ' + date(cards.find((c) => c.release).seen) + '. The glass is clearer today.';
    }
  }

  function timeline(cards, launches, today, returning) {
    // Slider stops represent UTC calendar dates. Today keeps the real time, all other
    // dates land at the shop's launch hour, so Release day always clears the glass.
    const origin = releaseAt(today, 0);
    const timeAt = (offset) => (offset === 0 ? today : origin + offset * DAY);
    const latest = Math.max(...launches);
    const end = Math.max(0, (latest - origin) / DAY);
    const launchDay = (latest - origin) / DAY;
    range.min = String((Math.min(...launches) - origin) / DAY - STOPS.at(-1));
    range.max = String(end);
    let offset = 0;
    let renderedTime = today;
    const week = find('[data-week]');
    const launch = find('[data-launch]');
    launch.textContent = launches.length > 1 ? 'Last release' : 'Release day';
    const stamp = find('strong');

    function label(value) {
      offset = value;
      range.value = String(value);
      const text = date(timeAt(value)) + (value === 0 ? ' · Today' : '');
      stamp.textContent = text;
      range.setAttribute('aria-valuetext', text);
      week.textContent = value + WEEK / DAY > end ? 'Back a week' : 'Return in a week';
    }

    function seek(value, animate = false, onReturn = false, target = timeAt(value)) {
      stop();
      const from = renderedTime;
      label(value);
      const draw = (progress) => {
        for (const card of cards) {
          const prior = onReturn ? card.seen : from;
          const at = prior + (target - prior) * progress;
          if (card.release) renderedTime = at;
          card.paint(at);
        }
      };
      if (!animate || reduced() || !effects) {
        draw(1);
        return;
      }
      draw(0);
      dialog.dataset.playing = onReturn ? 'return' : 'preview';
      let startTime;
      function tick(time) {
        startTime ??= time;
        // Two Q1 glass opening beats give the previous and current views time to register.
        const t = Math.min(1, (time - startTime) / (2 * 520));
        if (t < 1 && !reduced()) {
          draw(t * t * (3 - 2 * t));
          frame = requestAnimationFrame(tick);
        } else {
          draw(1);
          dialog.removeAttribute('data-playing');
        }
      }
      frame = requestAnimationFrame(tick);
    }
    range.oninput = () => seek(Number(range.value));
    find('[data-today]').onclick = () => seek(0);
    launch.onclick = () => seek(launchDay, true, false, latest);
    week.onclick = () => seek(offset + ((offset + WEEK / DAY > end ? -1 : 1) * WEEK) / DAY, true);
    seek(0, returning, returning);
  }

  function open() {
    read();
    sync();
    sample = !saved.size;
    dialog.showModal();
    dialog.scrollTop = 0;
    show(true);
  }
  function save(event) {
    change(event.currentTarget.dataset.save);
    if (saved.has(event.currentTarget.dataset.save)) open();
  }
  function refresh() {
    read();
    sync();
    if (dialog.open) {
      sample ||= !saved.size;
      show();
    }
  }
  refresh();
  toggle.onclick = () => {
    sample = !sample;
    show(true);
  };
  dialog.onclose = () => {
    stop();
    clearControls();
    list.replaceChildren();
  };
  opener.onclick = open;
  if (location.hash === '#wishlist') {
    open();
    history.replaceState(history.state, '', location.pathname + location.search);
  }
  for (const el of buttons()) el.onclick = save;
  function restore(event) {
    if (event.persisted) refresh();
  }
  window.addEventListener('pageshow', restore);
  const storage = (e) => {
    if (e.key === KEY || e.key === null) refresh();
  };
  window.addEventListener('storage', storage);
  return () => {
    stop();
    dialog.remove();
    opener.onclick = null;
    for (const el of buttons()) el.onclick = null;
    window.removeEventListener('pageshow', restore);
    window.removeEventListener('storage', storage);
  };
}
