import { forwardToApi } from '@/lib/api-server';
export const dynamic = 'force-dynamic';
export function GET() { return forwardToApi('/health/ready'); }
