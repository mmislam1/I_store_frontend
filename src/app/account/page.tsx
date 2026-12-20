'use client';
import Link from 'next/link';
import { Button } from '@mui/material';
export default function AccountPage() {
  return <section className="empty-panel page-section"><h1>Account</h1><p>Account access is unavailable in this demo.</p><Button component={Link} href="/" variant="contained">Back to shop</Button></section>;
}
