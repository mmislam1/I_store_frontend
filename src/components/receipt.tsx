'use client';
import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { Button } from '@mui/material';
import type { OrderResult } from '@/lib/types';
import { money } from '@/lib/types';
import { Icon } from './icons';

const subscribe = () => () => {};
const getReceipt = () => {
  try { return sessionStorage.getItem('store-receipt'); } catch { return null; }
};
export function Receipt() {
  const saved = useSyncExternalStore(subscribe, getReceipt, () => null);
  let receipt: OrderResult | null = null;
  try { receipt = saved ? JSON.parse(saved) : null; } catch { /* No receipt available. */ }
  return <section className="empty-panel page-section receipt">
    {receipt ? <><div className="receipt-check"><Icon name="check" size={28} /></div><h1>Order confirmed</h1>
      <p>Order {receipt.id}</p><p>Total {money(receipt.totalCents)}</p></> : <h1>No order receipt available</h1>}
    <Button component={Link} href="/" variant="contained">Back to shop</Button>
  </section>;
}
