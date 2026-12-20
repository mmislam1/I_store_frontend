'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Button, IconButton } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { cartActions, type AppDispatch, type RootState } from '@/lib/store';
import { money } from '@/lib/types';
import { Icon } from './icons';

export function CartView() {
  const { lines, hydrated } = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch<AppDispatch>();
  const total = lines.reduce((sum, line) => sum + line.product.priceCents * line.quantity, 0);
  return <section className="page-section">
    <Link className="back-link" href="/"><Icon name="back" size={18} /> Back to shop</Link>
    <h1>Your cart</h1>
    {!hydrated ? <p>Loading cart…</p> : !lines.length ? <div className="empty-panel"><p>Your cart is empty.</p><Button component={Link} href="/" variant="contained">Browse products</Button></div> :
      <div className="checkout-grid">
        <div className="cart-list">{lines.map(({ product, quantity }) => <article className="cart-row" key={product.id}>
          <div className="cart-image"><Image src={product.image} alt="" fill sizes="100px" /></div>
          <div className="cart-row-copy"><Link className="product-name" href={'/products/' + product.id}>{product.name}</Link><p>{money(product.priceCents)} each</p>
            <div className="quantity-control">
              <IconButton aria-label={'Decrease ' + product.name + ' quantity'} disabled={quantity <= 1} onClick={() => dispatch(cartActions.quantity({ id: product.id, quantity: quantity - 1 }))}><Icon name="minus" size={16} /></IconButton>
              <span>{quantity}</span>
              <IconButton aria-label={'Increase ' + product.name + ' quantity'} disabled={quantity >= 10} onClick={() => dispatch(cartActions.quantity({ id: product.id, quantity: quantity + 1 }))}><Icon name="plus" size={16} /></IconButton>
            </div>
          </div>
          <div className="cart-row-end"><strong>{money(product.priceCents * quantity)}</strong><Button size="small" onClick={() => dispatch(cartActions.remove(product.id))}>Remove</Button></div>
        </article>)}</div>
        <aside className="summary"><h2>Order summary</h2><div className="summary-line"><span>Subtotal</span><strong>{money(total)}</strong></div>
          <Button fullWidth component={Link} href="/checkout" variant="contained" endIcon={<Icon name="arrow" size={18} />}>Continue to checkout</Button>
        </aside>
      </div>}
  </section>;
}
