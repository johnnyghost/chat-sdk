import type { ReactNode } from 'react';
import { Footer } from './footer';
import { Header } from './header';

interface MainLayoutProps {
  children: ReactNode;
}

/**
 * Main Layout Component
 *
 * This is the primary layout for most pages in the application.
 * It includes a header, main content area, and footer.
 */
export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="relative min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="container py-6">{children}</div>
      </main>
      <Footer />
    </div>
  );
}
