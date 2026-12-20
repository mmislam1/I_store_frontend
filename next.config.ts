import type { NextConfig } from 'next';

const config: NextConfig = {
  devIndicators: false,
  agentRules: false,
  experimental: { agentUpgrade: false },
  async rewrites() {
    const api = (process.env.API_INTERNAL_URL ?? 'http://localhost:3001').replace(/\/$/, '');
    return [{ source: '/api/:path*', destination: api + '/:path*' }];
  },
};
export default config;
