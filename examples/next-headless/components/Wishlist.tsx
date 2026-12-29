'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import catalog from '../public/fixtures/catalog.json';
import { mountWishlist } from '../../static/wishlist.js';

export function Wishlist() {
  const path = usePathname();
  useEffect(() => {
    const effects = new URLSearchParams(location.search).get('vitrine') !== 'off';
    return mountWishlist(catalog, new URL('/', location.href), false, effects);
  }, [path]);
  return (
    <button type="button" disabled className="wish-open" data-wishlist="" aria-haspopup="dialog">
      Wishlist (0)
    </button>
  );
}
