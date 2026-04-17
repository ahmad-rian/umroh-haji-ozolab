import FloatingActions from '@/components/public/floating-actions';
import PublicFooter from '@/components/public/public-footer';
import PublicNavbar from '@/components/public/public-navbar';
import type { ReactNode } from 'react';

export default function PublicLayout({ children }: { children: ReactNode }) {
    return (
        <div className="relative flex min-h-screen flex-col bg-marble-50 text-sandstone-900 dark:bg-sandstone-950 dark:text-sandstone-50">
            <PublicNavbar />
            <main className="flex-1">{children}</main>
            <PublicFooter />
            <FloatingActions />
        </div>
    );
}
