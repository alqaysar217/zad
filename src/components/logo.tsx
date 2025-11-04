import { cn } from '@/lib/utils';
import { ShoppingBasket } from 'lucide-react';

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <ShoppingBasket
      className={cn('h-8 w-8 text-primary', className)}
      strokeWidth={2}
    />
  );
}
