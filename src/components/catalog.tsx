'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Button, Chip, Snackbar, Alert } from '@mui/material';
import { useProductsQuery } from '@/lib/store';
import { Icon } from './icons';
import { ProductCard } from './product-card';
import { CatalogSkeleton } from './skeleton';

const categories = ['All', 'Lighting', 'Tableware', 'Audio', 'Decor', 'Textiles'];
const featured = ['LAMP-01', 'MUG-01', 'SPEAKER-01', 'VASE-01', 'TRAY-01', 'CUSHION-01'];
export function Catalog() {
  const { data, isLoading, error, refetch } = useProductsQuery();
  const [category, setCategory] = useState('All');
  const [notice, setNotice] = useState(false);
  const products = [...(data ?? [])].sort((a, b) => {
    const rank = (sku: string) => featured.includes(sku) ? featured.indexOf(sku) : featured.length;
    return rank(a.sku) - rank(b.sku);
  }).filter(p => category === 'All' || p.category === category);
  return <>
    <section className="hero">
      <div className="hero-copy">
        <h1>Everyday objects,<br />thoughtfully made.</h1>
        <p>Explore a collection of functional pieces for a more considered home.</p>
        <Button component="a" href="#collection" variant="contained" endIcon={<Icon name="arrow" size={18} />} className="hero-button">Browse products</Button>
      </div>
      <div className="hero-art"><Image src="/products/hero.svg" alt="A sculptural table lamp beside a ceramic vessel" fill priority sizes="(max-width: 760px) 100vw, 50vw" /></div>
    </section>
    <section id="collection" className="collection">
      <div className="section-heading"><h2>Shop the collection</h2>{data && <span>{products.length} products</span>}</div>
      <div className="filters" aria-label="Product categories">
        {categories.map(item => <Chip key={item} label={item} clickable onClick={() => setCategory(item)} color={category === item ? 'primary' : 'default'} variant={category === item ? 'filled' : 'outlined'} aria-pressed={category === item} />)}
      </div>
      {isLoading ? <CatalogSkeleton /> : error ? <div className="empty-panel"><p>Products could not be loaded.</p><Button onClick={() => refetch()}>Try again</Button></div> :
        products.length ? <div className="product-grid">{products.map(product => <ProductCard key={product.id} product={product} onAdded={() => setNotice(true)} />)}</div> : <div className="empty-panel">No products in this category.</div>}
    </section>
    <Snackbar open={notice} autoHideDuration={2200} onClose={() => setNotice(false)}><Alert severity="success" onClose={() => setNotice(false)}>Added to cart</Alert></Snackbar>
  </>;
}
