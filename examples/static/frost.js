import { STOPS, opacityAt } from './wishlist-time.js';

export function photograph(product, src, frost) {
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
