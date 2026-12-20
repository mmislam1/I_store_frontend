'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Alert, Button, CircularProgress, TextField } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { cartActions, usePlaceOrderMutation, type AppDispatch, type RootState } from '@/lib/store';
import { money, type OrderInput } from '@/lib/types';
import { Icon } from './icons';

interface PendingOrder { key: string; body: OrderInput }
const storageKey = 'store-pending-order';
const pause = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
const minimumDelay = Math.max(0, Math.min(60000, Number(process.env.NEXT_PUBLIC_SUBMISSION_DELAY_MS ?? 2000) || 0));

function getClientId() {
  let id = localStorage.getItem('store-client-id');
  if (!id) { id = crypto.randomUUID(); localStorage.setItem('store-client-id', id); }
  return id;
}

export function Checkout() {
  const { lines, hydrated } = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const [placeOrder] = usePlaceOrderMutation();
  const inFlight = useRef(false);
  const pendingRef = useRef<PendingOrder | null>(null);
  const [pending, setPending] = useState<PendingOrder | null>(null);
  const [recipient, setRecipient] = useState('');
  const [address, setAddress] = useState('');
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState('');
  useEffect(() => {
    let mounted = true;
    queueMicrotask(() => {
      if (!mounted) return;
      try {
        const saved = sessionStorage.getItem(storageKey);
        if (saved) {
          const order = JSON.parse(saved) as PendingOrder;
          pendingRef.current = order;
          setPending(order);
          setRecipient(order.body.recipient);
          setAddress(order.body.address);
          setMessage('A previous submission is awaiting confirmation. Retry it to retrieve the result.');
        }
      } catch { /* Ignore unavailable or invalid session storage. */ }
      setReady(true);
    });
    return () => { mounted = false; };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    setMessage('');
    try {
      let attempt = pendingRef.current;
      if (!attempt) {
        const body: OrderInput = {
          clientId: getClientId(), recipient: recipient.trim(), address: address.trim(),
          items: lines.map(line => ({ productId: line.product.id, quantity: line.quantity })),
        };
        attempt = { key: crypto.randomUUID(), body };
        pendingRef.current = attempt;
        sessionStorage.setItem(storageKey, JSON.stringify(attempt));
        setPending(attempt);
      }
      const [outcome] = await Promise.allSettled([
        placeOrder(attempt).unwrap(), pause(minimumDelay),
      ]);
      if (outcome.status === 'fulfilled') {
        sessionStorage.setItem('store-receipt', JSON.stringify(outcome.value));
        sessionStorage.removeItem(storageKey);
        pendingRef.current = null;
        dispatch(cartActions.clear());
        router.push('/checkout/success');
      } else {
        const status = (outcome.reason as { status?: number | string })?.status;
        if (typeof status === 'number' && status >= 400 && status < 500 && status !== 408) {
          sessionStorage.removeItem(storageKey);
          pendingRef.current = null;
          setPending(null);
          setMessage(status === 429 ? 'Please wait a moment before placing another order.' : 'The order could not be accepted. Check your details and try again.');
        } else {
          setMessage('Confirmation was interrupted. Retry to check the same order.');
        }
      }
    } catch {
      setMessage('Checkout could not start. Browser storage and a secure local connection are required.');
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }
  const total = pending ? null : lines.reduce((sum, line) => sum + line.product.priceCents * line.quantity, 0);
  return <section className="page-section">
    <Link className="back-link" href="/cart"><Icon name="back" size={18} /> Back to cart</Link>
    <h1>Checkout</h1>
    {!ready || !hydrated ? <p>Loading checkout…</p> : !lines.length && !pending ?
      <div className="empty-panel"><p>Your cart is empty.</p><Button component={Link} href="/" variant="contained">Browse products</Button></div> :
      <div className="checkout-grid">
        <form className="form-panel" onSubmit={submit}>
          <h2>Delivery details</h2>
          {message && <Alert severity="warning">{message}</Alert>}
          <TextField label="Recipient name" required value={recipient} onChange={e => setRecipient(e.target.value)} disabled={!!pending || busy} slotProps={{ htmlInput: { maxLength: 120 } }} fullWidth />
          <TextField label="Delivery address" required value={address} onChange={e => setAddress(e.target.value)} disabled={!!pending || busy} slotProps={{ htmlInput: { maxLength: 500 } }} multiline minRows={3} fullWidth />
          <Button type="submit" variant="contained" size="large" disabled={busy} startIcon={busy ? <CircularProgress color="inherit" size={18} /> : undefined}>
            {busy ? 'Submitting…' : pending ? 'Retry confirmation' : 'Place demo order'}
          </Button>
        </form>
        <aside className="summary"><h2>Order summary</h2>
          {pending ? <p>{pending.body.items.reduce((n, item) => n + item.quantity, 0)} items in pending order</p> :
            <>{lines.map(line => <div className="summary-line" key={line.product.id}><span>{line.product.name} × {line.quantity}</span><span>{money(line.product.priceCents * line.quantity)}</span></div>)}
              <div className="summary-line summary-total"><strong>Subtotal</strong><strong>{money(total ?? 0)}</strong></div></>}
          <p className="muted">Demo checkout. No payment is collected.</p>
        </aside>
      </div>}
  </section>;
}
