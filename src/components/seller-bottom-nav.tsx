'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, ShoppingBasket, Package, MessageSquare, User } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/seller', label: 'الرئيسية', icon: LayoutDashboard },
  { href: '/seller/products', label: 'المنتجات', icon: ShoppingBasket },
  { href: '/seller/orders', label: 'الطلبات', icon: Package },
  { href: '/seller/reviews', label: 'التعليقات', icon: MessageSquare },
  { href: '/seller/profile', label: 'الحساب', icon: User },
];

export function SellerBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 right-0 left-0 z-40 border-t bg-background/95 md:hidden">
      <div className="grid h-16 grid-cols-5 items-center justify-items-center">
        {navItems.map((item) => {
          const isActive =
            item.href === '/seller' ? pathname === item.href : pathname.startsWith(item.href);
          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                'flex flex-col items-center justify-center gap-1 p-2 rounded-md transition-colors w-full',
                isActive
                  ? 'text-primary bg-primary/10'
                  : 'text-muted-foreground hover:text-primary hover:bg-primary/5'
              )}
            >
              <item.icon className="h-6 w-6" />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}