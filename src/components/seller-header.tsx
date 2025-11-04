'use client';

import { Bell } from 'lucide-react';
import { Button } from './ui/button';
import { Logo } from './logo';
import Link from 'next/link';

export function SellerHeader() {
  return (
    <header className="fixed top-0 right-0 left-0 z-40 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm">
      <Link href="/seller" className="flex items-center gap-2">
        <Logo />
        <span className="text-xl font-bold tracking-tight text-primary font-headline">
          زاد للأسر المنتجة
        </span>
      </Link>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="relative" asChild>
          <Link href="/seller/notifications">
            <Bell className="h-6 w-6" />
            <span className="sr-only">الإشعارات</span>
          </Link>
        </Button>
      </div>
    </header>
  );
}