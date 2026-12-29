import { releaseAt } from '../../static/wishlist-time.js';
import catalog from '../public/fixtures/catalog.json';
import type { Product } from './catalog';

interface CatalogItem {
  id: string;
  handle: string;
  title: string;
  note: string;
  price: number;
  currency: string;
  alt: string;
  description: string;
  spec: string;
  width: number;
  height: number;
}

/** Initial server date. Saving the shoe pins the launch in this browser. */
export function demoReleaseDate(now = Date.now()): string {
  return new Date(releaseAt(now)).toISOString().replace('.000', '');
}

export function fixtureProducts(): Product[] {
  const data = catalog as { preorder: string; products: CatalogItem[] };
  return data.products.map((it) => ({
    id: it.id,
    handle: it.handle,
    title: it.title,
    note: it.note,
    description: it.description,
    spec: it.spec,
    price: { amount: it.price.toFixed(2), currencyCode: it.currency },
    releaseDate: it.id === data.preorder ? demoReleaseDate() : null,
    image: { url: `/fixtures/products/${it.id}.webp`, altText: it.alt, width: it.width, height: it.height },
  }));
}
