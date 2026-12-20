# Store frontend

The storefront uses Next.js App Router, TypeScript, Material UI, Redux Toolkit, and RTK Query.

## Prerequisites

- Node.js 22.12 or newer on the Node 22 line and npm
- A running [store API](../I_store_backend/README.md)

## Local development

Run these commands from this folder.

```powershell
Copy-Item .env.example .env.local
npm ci
npm run dev
```

Open http://localhost:3000. Set `API_INTERNAL_URL` in `.env.local` if the API runs elsewhere.

## Configuration

| Variable | Default | Purpose |
| --- | --- | --- |
| `API_INTERNAL_URL` | `http://localhost:3001` | API origin reachable by the web server |
| `STORE_BACKGROUND_COLOR` | `#f7f6f2` | Store page background |
| `SUBMISSION_DELAY_MS` | `2000` | Minimum checkout busy time in milliseconds |
| `PORT` | `3000` | Standalone server port |

The web server forwards `/api/products` and `/api/orders` to the API. These variables can be supplied at runtime.

## Build and deploy

```powershell
npm ci
npm run build
npm start
```

The build packages a standalone Next.js server and static assets. Supply `NODE_ENV=production` and the environment variables through your hosting platform when starting the server. Set `API_INTERNAL_URL` to the API origin reachable from that server.

To build the container from this folder, run

```powershell
docker build -t store-web .
```

Run the image with the same environment variables. `GET /health` reports whether the API is ready.

## Checks

```powershell
npm run lint
npm run build
```

After building both services, run `node ../scripts/smoke-production.mjs` from this folder for the combined smoke test. It starts a temporary MongoDB replica set and may download a MongoDB binary.

## Structure

- `src/app` contains routes, loading, and not-found pages.
- `src/components` contains the catalog, cart, checkout, and shared UI.
- `src/lib/store.ts` contains cart state and API endpoints.
- `src/lib/api-server.ts` forwards requests to the API.

Checkout uses a UUID held in a React ref and retains interrupted attempts for retry. It creates demo orders and collects no payment. Account access is unavailable.
