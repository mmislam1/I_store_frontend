'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSelector } from 'react-redux';
import type { RootState } from '@/lib/store';
import { Icon } from './icons';

export function Header() {
  const path = usePathname();
  const count = useSelector((state: RootState) => state.cart.lines.reduce((n, line) => n + line.quantity, 0));
  return <header className="site-header">
    <nav className="shell nav" aria-label="Main navigation">
      <Link href="/" className={'nav-shop ' + (path === '/' || path.startsWith('/products') ? 'active' : '')}>Shop</Link>
      <div className="nav-links">
        <Link href="/account" className="nav-link"><Icon name="user" size={19} /><span>Account</span></Link>
        <Link href="/cart" className="nav-link"><Icon name="bag" size={20} /><span>Cart</span><span className="cart-count">{count}</span></Link>
      </div>
    </nav>
  </header>;
}
