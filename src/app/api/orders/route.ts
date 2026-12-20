import { forwardToApi } from '@/lib/api-server';
export const dynamic = 'force-dynamic';
export function POST(request: Request) { return forwardToApi('/orders', request); }
