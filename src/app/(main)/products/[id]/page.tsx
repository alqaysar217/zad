
'use client';

import { products, reviews as allReviews } from '@/lib/data';
import { notFound, useParams } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Home, MessageCircle, ShoppingCart, ZoomIn, Star } from 'lucide-react';
import { Rating } from '@/components/rating';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog"
import Link from 'next/link';
import { useState, useMemo } from 'react';
import { useCart } from '@/context/cart-context';
import { useToast } from '@/hooks/use-toast';


export default function ProductDetailsPage() {
  const params = useParams();
  const id = params.id as string;
  const { addToCart } = useCart();
  const { toast } = useToast();

  const product = useMemo(() => products.find((p) => p.id === id), [id]);
  const [reviewsToShow, setReviewsToShow] = useState(3);
  const reviews = allReviews.slice(0, reviewsToShow);

  if (!product) {
    notFound();
  }

  const handleAddToCart = () => {
    addToCart(product);
    toast({
        title: 'تمت الإضافة إلى السلة',
        description: `تمت إضافة ${product.name} إلى سلة التسوق.`,
    });
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Product Image */}
        <div className="relative group">
          <Dialog>
            <DialogTrigger asChild>
              <div className="cursor-pointer">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={600}
                  height={600}
                  className="w-full aspect-square object-cover rounded-xl shadow-lg"
                  data-ai-hint="product detail"
                />
                <div className="absolute inset-0 bg-black/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <ZoomIn className="h-12 w-12 text-white" />
                </div>
              </div>
            </DialogTrigger>
            <DialogContent className="p-0 border-0 max-w-4xl">
               <Image
                  src={product.image}
                  alt={product.name}
                  width={1200}
                  height={1200}
                  className="w-full h-auto object-contain rounded-lg"
                  data-ai-hint="product detail"
                />
            </DialogContent>
          </Dialog>
        </div>

        {/* Product Info */}
        <div className="flex flex-col gap-4">
          <h1 className="text-4xl font-extrabold font-headline text-primary">{product.name}</h1>
          
          <div className="flex items-center gap-4">
            <Rating rating={product.rating} size={24} />
            <span className="text-muted-foreground">{product.reviewCount} مراجعة</span>
          </div>

          <p className="text-4xl font-bold text-accent font-headline">
            {product.price} ر.ي
          </p>
          
          <Card className="bg-card/80">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={product.producer.image} alt={product.producer.name} data-ai-hint="producer logo" />
                  <AvatarFallback>{product.producer.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{product.producer.name}</p>
                  <p className="text-sm text-muted-foreground">أسرة منتجة</p>
                </div>
              </div>
              <Button variant="outline">
                <Home className="ml-2 h-4 w-4" />
                زيارة المتجر
              </Button>
            </CardContent>
          </Card>

          <Separator />
          
          <div>
            <h2 className="text-xl font-bold mb-2">الوصف التفصيلي</h2>
            <p className="text-muted-foreground leading-relaxed">{product.longDescription}</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-2 mt-auto">
            <Button size="lg" className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90 text-lg" onClick={handleAddToCart}>
              <ShoppingCart className="ml-2 h-6 w-6" />
              إضافة إلى السلة
            </Button>
            <Button size="lg" variant="outline" className="flex-1 text-lg">
              <MessageCircle className="ml-2 h-6 w-6" />
              تواصل مع الأسرة
            </Button>
          </div>
        </div>
      </div>

      {/* Customer Reviews */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6 font-headline">آراء العملاء</h2>
        <div className="space-y-6">
          {reviews.map((review) => (
            <Card key={review.id} className="overflow-hidden">
              <CardContent className="p-4 flex gap-4">
                <Avatar>
                  <AvatarImage src={review.userImage} alt={review.userName} data-ai-hint="user avatar" />
                  <AvatarFallback>{review.userName.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-bold">{review.userName}</p>
                    <Rating rating={review.rating} size={16} />
                  </div>
                  <p className="text-muted-foreground mt-2">{review.comment}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        {reviewsToShow < allReviews.length && (
          <div className="text-center mt-8">
              <Button 
                variant="link" 
                className="text-primary text-lg"
                onClick={() => setReviewsToShow(allReviews.length)}
              >
                عرض جميع المراجعات
              </Button>
          </div>
        )}
      </div>
    </div>
  );
}
