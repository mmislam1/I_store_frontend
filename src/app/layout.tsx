import type { Metadata } from 'next';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { Providers } from '@/components/providers';
import { Header } from '@/components/header';
import { RouteTransition } from '@/components/route-transition';
import './globals.css';

export const metadata: Metadata = {
  title: 'The Store',
  description: 'A collection of considered objects for everyday living.',
};
export const dynamic = 'force-dynamic';
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body style={{ '--store-background': process.env.STORE_BACKGROUND_COLOR ?? '#f7f6f2' } as React.CSSProperties}>
        <AppRouterCacheProvider>
          <Providers>
            <Header />
            <main className="shell"><RouteTransition>{children}</RouteTransition></main>
            <footer className="site-footer shell">Objects for everyday living.</footer>
          </Providers>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
