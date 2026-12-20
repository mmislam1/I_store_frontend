'use client';
import Image from 'next/image';
import Link from 'next/link';
import { IconButton, Tooltip } from '@mui/material';
import { useDispatch } from 'react-redux';
import { cartActions, type AppDispatch } from '@/lib/store';
import { money, type Product } from '@/lib/types';
import { Icon } from './icons';

export function ProductCard({ product, onAdded }: { product: Product; onAdded: () => void }) {
  const dispatch = useDispatch<AppDispatch>();
  return <article className="product-card">
    <Link href={'/products/' + product.id} className="product-image">
      <Image src={product.image} alt={product.name} fill sizes="(max-width: 600px) 50vw, (max-width: 950px) 33vw, 25vw" />
    </Link>
    <div className="product-info">
      <div className="product-title-row">
        <div><Link className="product-name" href={'/products/' + product.id}>{product.name}</Link>
          <div className="product-category">{product.category}</div></div>
        <Tooltip title="Add to cart"><IconButton className="add-button" aria-label={'Add ' + product.name + ' to cart'} onClick={() => { dispatch(cartActions.add(product)); onAdded(); }}><Icon name="plus" size={19} /></IconButton></Tooltip>
      </div>
      <div className="product-price">{money(product.priceCents)}</div>
    </div>
  </article>;
}
