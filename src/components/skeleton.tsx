import { Skeleton } from '@mui/material';
export function CatalogSkeleton() {
  return <div className="product-grid" aria-label="Loading products" role="status">
    {Array.from({ length: 4 }, (_, i) => <div key={i} className="product-card">
      <Skeleton variant="rectangular" sx={{ aspectRatio: '4 / 3', height: 'auto' }} />
      <div className="product-info"><Skeleton width="65%" /><Skeleton width="35%" /><Skeleton width="25%" /></div>
    </div>)}
  </div>;
}
