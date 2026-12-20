'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Alert, Button, Snackbar } from '@mui/material';
import { useDispatch } from 'react-redux';
import { cartActions, useProductQuery, type AppDispatch } from '@/lib/store';
import { money } from '@/lib/types';
import { Icon } from './icons';

export function ProductDetail({ id }: { id: string }) {
  const { data: product, isLoading, error } = useProductQuery(id);
  const dispatch = useDispatch<AppDispatch>();
  const [notice, setNotice] = useState(false);
  if (isLoading) return <div className="empty-panel page-section">Loading product…</div>;
  if (error && 'status' in error && error.status === 404) notFound();
  if (error || !product) return <div className="empty-panel page-section"><h1>Product unavailable</h1><Button component={Link} href="/">Back to shop</Button></div>;
  return <section className="page-section">
    <Link href="/" className="back-link"><Icon name="back" size={18} /> Back to shop</Link>
    <div className="detail-grid">
      <div className="detail-image"><Image src={product.image} alt={product.name} fill sizes="(max-width: 760px) 100vw, 50vw" /></div>
      <div className="detail-copy"><h1>{product.name}</h1><p className="detail-price">{money(product.priceCents)}</p><p>{product.description}</p>
        <Button variant="contained" size="large" startIcon={<Icon name="plus" />} onClick={() => { dispatch(cartActions.add(product)); setNotice(true); }}>Add to cart</Button>
      </div>
    </div>
    <Snackbar open={notice} autoHideDuration={2200} onClose={() => setNotice(false)}><Alert severity="success" onClose={() => setNotice(false)}>Added to cart</Alert></Snackbar>
  </section>;
}
