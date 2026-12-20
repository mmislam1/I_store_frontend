import { forwardToApi } from '@/lib/api-server';
export const dynamic = 'force-dynamic';
export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  return forwardToApi('/products/' + encodeURIComponent(id));
}
