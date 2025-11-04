
'use client';

import { AppHeader } from '@/components/app-header';
import { BottomNav } from '@/components/bottom-nav';
import { FavoritesProvider } from '@/context/favorites-context';
import { CartProvider } from '@/context/cart-context';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading) {
    return (
        <div className="flex flex-col min-h-screen">
            <Skeleton className="fixed top-0 right-0 left-0 z-40 h-16" />
            <main className="flex-1 pt-16 pb-20 md:pb-0 flex items-center justify-center">
                <div className="w-full max-w-4xl p-8 space-y-8">
                    <Skeleton className="h-12 w-1/2 mx-auto" />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {[...Array(8)].map((_, i) => <Skeleton key={i} className="h-96" />)}
                    </div>
                </div>
            </main>
             <Skeleton className="fixed bottom-0 right-0 left-0 h-16 md:hidden" />
        </div>
    );
  }
  
  if (!user) {
    return null; // or a redirect component
  }

  return (
    <CartProvider>
      <FavoritesProvider>
        <div className="flex min-h-screen flex-col">
          <AppHeader />
          <main className="flex-1 pt-16 pb-20 md:pb-0">{children}</main>
          <BottomNav />
        </div>
      </FavoritesProvider>
    </CartProvider>
  );
}
