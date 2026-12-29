// Store demo (Q1): page script shared by index.html and product.html. No bundler, no framework.
// The wishlist owns the demo release date. Keep the four fixed examples independent.
//  2. Probe for the e2e tests and the devlog: ready events, modes, fallbacks (window.__vitrine).
//  3. The photo first, the glass after (Q0 finding): the element is imported once the LCP photo has decoded and
//     painted (two frames), so the LCP frame never waits for the element's JS. `?effects=off` keeps it out
//     (Lighthouse comparison).
import { DAY, releaseAt } from './wishlist-time.js';
import { mountWishlist } from './wishlist.js';
const q = new URLSearchParams(location.search);

function rollDates() {
  const now = Date.now();
  // A working date even if the wishlist catalogue is unavailable.
  const release = new Date(releaseAt(now));
  for (const el of document.querySelectorAll('[data-release]'))
    el.setAttribute('bind', 'date:' + release.toISOString());
  // The scale: the same release seen 30, 7 and 1 day before it, and on the day.
  for (const el of document.querySelectorAll('vitrine-shader[data-days-before]')) {
    const days = Number(el.getAttribute('data-days-before'));
    const to = new Date(now + days * DAY - (days === 0 ? 3_600_000 : 0));
    el.setAttribute('bind', `date:${to.toISOString().replace(/\.\d+Z$/, 'Z')}`);
  }
}

const stats = { dclAt: 0, readyCount: 0, modes: {}, fallbacks: [], ready: [], msAllReady: null, elements: 0 };
window.__vitrine = stats;
const t0 = performance.now();

function probe() {
  stats.dclAt = +(performance.now() - t0).toFixed(1);
  stats.elements = document.querySelectorAll('vitrine-shader').length;
  document.addEventListener('vitrine:ready', (e) => {
    stats.readyCount += 1;
    stats.modes[e.detail.mode] = (stats.modes[e.detail.mode] ?? 0) + 1;
    stats.ready.push({
      effect: e.detail.effect,
      mode: e.detail.mode,
      cached: e.detail.cached,
      ms: e.detail.ms,
      bake: e.detail.bake ?? null,
      at: +(performance.now() - t0).toFixed(1),
    });
    if (stats.readyCount === stats.elements) stats.msAllReady = +(performance.now() - t0).toFixed(1);
  });
  document.addEventListener('vitrine:fallback', (e) => stats.fallbacks.push(e.detail));
}

function importAfterLcp() {
  if (q.get('effects') === 'off') return;
  const lcp = document.querySelector('[data-lcp] img, .hero__photo img, .pdp__media img');
  const later = () =>
    requestAnimationFrame(() => requestAnimationFrame(() => import('../../packages/element/dist/index.js')));
  (lcp ? lcp.decode().catch(() => undefined) : Promise.resolve()).then(later);
}

// Module scripts run after parsing: the DOM is complete here.
rollDates();
const base = new URL('./', import.meta.url);
fetch(new URL('../fixtures/catalog.json', base))
  .then((response) => response.json())
  .then((catalog) => mountWishlist(catalog, base, true, q.get('effects') !== 'off'))
  .catch((error) => {
    console.error('Wishlist unavailable', error);
    document.querySelector('[data-wishlist]').textContent = 'Wishlist unavailable';
    for (const el of document.querySelectorAll('[data-save]')) el.hidden = true;
  });
probe();
if (document.readyState === 'complete') importAfterLcp();
else addEventListener('load', importAfterLcp, { once: true });

// Cart counter (product pages): a demo, nothing is stored.
let inCart = 0;
for (const button of document.querySelectorAll('[data-add]')) {
  button.addEventListener('click', () => {
    inCart += 1;
    for (const c of document.querySelectorAll('[data-cart]')) c.textContent = `Cart (${inCart})`;
  });
}
