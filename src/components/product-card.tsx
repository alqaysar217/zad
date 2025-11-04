
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, Home, ShoppingCart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { useFavorites } from '@/context/favorites-context';
import { useCart } from '@/context/cart-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { type Product } from '@/lib/types';
import { Rating } from './rating';

type ProductCardProps = {
  product: Product;
  className?: string;
};

export function ProductCard({ product, className }: ProductCardProps) {
  const { toast } = useToast();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addToCart } = useCart();
  const isProductFavorite = isFavorite(product.id);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigating to product page
    e.stopPropagation();
    toggleFavorite(product);
    toast({
      title: isProductFavorite ? 'تمت الإزالة من المفضلة' : 'تمت الإضافة إلى المفضلة',
      description: `${product.name} ${isProductFavorite ? 'أزيل من' : 'أضيف إلى'} مفضلتك.`,
      variant: isProductFavorite ? 'destructive' : 'default',
    });
  };

  const handleAddToCartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast({
      title: 'تمت الإضافة إلى السلة',
      description: `تمت إضافة ${product.name} إلى سلة التسوق.`,
    });
  };


  return (
    <Card className="w-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardContent className="p-0">
        <div className="relative">
          <Link href={`/products/${product.id}`} className="block">
            <Image
              src={product.image}
              alt={product.name}
              width={400}
              height={300}
              className="aspect-[4/3] w-full object-cover"
              data-ai-hint="product image"
            />
          </Link>
          <Button
            size="icon"
            variant="secondary"
            className="absolute top-2 right-2 h-9 w-9 rounded-full bg-background/70 text-rose-500 backdrop-blur-sm hover:bg-background"
            onClick={handleFavoriteClick}
          >
            <Heart
              className={cn('h-5 w-5', isProductFavorite && 'fill-current')}
            />
            <span className="sr-only">أضف إلى المفضلة</span>
          </Button>
        </div>
        <div className="p-4 space-y-2">
          <Link href={`/products/${product.id}`} className="block">
            <h3 className="font-bold text-lg truncate hover:text-primary">{product.name}</h3>
          </Link>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Home className="h-4 w-4 text-primary" />
            <span>{product.producer.name}</span>
          </div>
          <div className="flex items-center justify-between">
             <Rating rating={product.rating} showCount reviewCount={product.reviewCount} size={18}/>
             <p className="text-xl font-bold text-accent font-headline">
               {product.price} ر.ي
            </p>
          </div>
          <p className="text-sm text-muted-foreground h-10 overflow-hidden">
            {product.description}
          </p>
          <Button className="w-full mt-2 bg-accent text-accent-foreground hover:bg-accent/90" onClick={handleAddToCartClick}>
            <ShoppingCart className="ml-2 h-5 w-5" />
            أضف إلى السلة
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
