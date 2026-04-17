import type { ReactNode } from 'react';

interface CenteredLayoutProps {
  children: ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
}

const maxWidthClasses = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  '2xl': 'max-w-2xl',
};

/**
 * Centered Layout Component
 *
 * Useful for auth pages, forms, or any content that should be centered
 * on the page with a maximum width constraint.
 */
export function CenteredLayout({ children, maxWidth = 'md' }: CenteredLayoutProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className={`w-full ${maxWidthClasses[maxWidth]}`}>{children}</div>
    </div>
  );
}
