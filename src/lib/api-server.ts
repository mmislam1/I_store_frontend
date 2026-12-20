export async function forwardToApi(path: string, request?: Request) {
  const origin = (process.env.API_INTERNAL_URL ?? 'http://localhost:3001').replace(/\/$/, '');
  try {
    const headers = new Headers();
    const key = request?.headers.get('idempotency-key');
    if (key) headers.set('idempotency-key', key);
    if (request?.method === 'POST') headers.set('content-type', 'application/json');
    const response = await fetch(origin + path, {
      method: request?.method ?? 'GET',
      headers,
      body: request?.method === 'POST' ? await request.text() : undefined,
      cache: 'no-store',
      signal: AbortSignal.timeout(15000),
    });
    return new Response(response.body, {
      status: response.status,
      headers: { 'content-type': response.headers.get('content-type') ?? 'application/json' },
    });
  } catch {
    return Response.json({ message: 'Store API unavailable' }, { status: 502 });
  }
}
