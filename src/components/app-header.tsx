
'use client';

import { ShoppingCart } from 'lucide-react';
import { Button } from './ui/button';
import { Logo } from './logo';
import Link from 'next/link';
import { useCart } from '@/context/cart-context';
import { Badge } from './ui/badge';

export function AppHeader() {
  const { cartCount } = useCart();
  return (
    <header className="fixed top-0 right-0 left-0 z-40 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm">
      <Link href="/" className="flex items-center gap-2">
        <Logo />
        <span className="text-xl font-bold tracking-tight text-primary font-headline">
          زاد
        </span>
      </Link>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="relative" asChild>
          <Link href="/cart">
            <ShoppingCart className="h-6 w-6" />
            {cartCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 justify-center p-0">{cartCount}</Badge>
            )}
            <span className="sr-only">سلة التسوق</span>
          </Link>
        </Button>
      </div>
    </header>
  );
}
