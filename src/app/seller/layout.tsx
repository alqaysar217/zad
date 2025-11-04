'use client';

import { SellerHeader } from '@/components/seller-header';
import { SellerBottomNav } from '@/components/seller-bottom-nav';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function SellerLayout({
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
      <div className="flex min-h-screen flex-col bg-muted/20">
        <Skeleton className="fixed top-0 right-0 left-0 z-40 h-16" />
        <main className="flex-1 pt-20 pb-20 md:pb-4 container mx-auto">
          <Skeleton className="h-10 w-1/3 mb-8" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-24" />)}
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <Skeleton className="h-48" />
            <Skeleton className="h-48" />
          </div>
        </main>
        <Skeleton className="fixed bottom-0 right-0 left-0 h-16 md:hidden" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
      <div className="flex min-h-screen flex-col bg-muted/20">
        <SellerHeader />
        <main className="flex-1 pt-20 pb-20 md:pb-4">{children}</main>
        <SellerBottomNav />
      </div>
  );
}
