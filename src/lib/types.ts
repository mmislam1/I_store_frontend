export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  description: string;
  image: string;
  priceCents: number;
}
export interface CartLine { product: Product; quantity: number }
export interface OrderInput {
  clientId: string;
  recipient: string;
  address: string;
  items: { productId: string; quantity: number }[];
}
export interface OrderResult {
  id: string;
  totalCents: number;
  createdAt: string;
  lines: { productId: string; name: string; quantity: number; priceCents: number }[];
}
export const money = (cents: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
