import { cp, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const path = name => fileURLToPath(new URL(name, root));
await mkdir(path('.next/standalone/.next'), { recursive: true });
await cp(path('.next/static'), path('.next/standalone/.next/static'), { recursive: true });
await cp(path('public'), path('.next/standalone/public'), { recursive: true });
