import { Checkout } from '@/components/checkout';
export const dynamic = 'force-dynamic';
export default function CheckoutPage() {
  const delay = Number(process.env.SUBMISSION_DELAY_MS ?? 2000);
  return <Checkout minimumDelay={Number.isFinite(delay) ? Math.max(0, Math.min(60000, delay)) : 2000} />;
}
