'use client';

import Link from 'next/link';
import { useCart } from '@/app/components/cart/CartProvider';

export default function CartButton({ className = '', onClick, mobile = false }) {
  const { cartCount } = useCart();
  const classes = [className, mobile ? 'nav-cart-button-mobile' : 'nav-cart-button']
    .filter(Boolean)
    .join(' ');

  return (
    <Link
      href="/cart"
      className={classes}
      onClick={onClick}
      aria-label={`Cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
    >
      <span aria-hidden="true">Cart</span>
      <span className="nav-cart-count" aria-hidden="true">{cartCount}</span>
    </Link>
  );
}
