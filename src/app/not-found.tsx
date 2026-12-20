'use client';
import Link from 'next/link';
import { Button } from '@mui/material';
export default function NotFound() {
  return <section className="empty-panel page-section"><h1>Page not found</h1><p>The page you’re looking for is unavailable.</p><Button component={Link} href="/" variant="contained">Back to shop</Button></section>;
}
