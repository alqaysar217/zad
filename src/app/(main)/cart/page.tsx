'use client';

import { useCart } from '@/context/cart-context';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Trash2, ShoppingCart } from 'lucide-react';
import Link from 'next/link';

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, totalPrice, cartCount } = useCart();

  const deliveryFee = 500;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-extrabold font-headline">سلة التسوق</h1>
        <p className="text-muted-foreground mt-2">
          {cartCount > 0 ? `لديك ${cartCount} منتج في سلتك.` : 'سلتك فارغة حالياً.'}
        </p>
      </div>

      {cartItems.length > 0 ? (
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4">
            {cartItems.map(item => (
              <Card key={item.product.id} className="overflow-hidden">
                <CardContent className="p-4 flex gap-4 items-center">
                  <Image
                    src={item.product.image}
                    alt={item.product.name}
                    width={100}
                    height={100}
                    className="rounded-lg object-cover aspect-square"
                    data-ai-hint="product image"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{item.product.name}</h3>
                    <p className="text-sm text-muted-foreground">{item.product.producer.name}</p>
                    <p className="text-lg font-bold text-accent mt-1">{item.product.price} ر.ي</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.product.id, parseInt(e.target.value, 10))}
                      className="w-16 text-center"
                    />
                    <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.product.id)}>
                      <Trash2 className="h-5 w-5 text-destructive" />
                      <span className="sr-only">إزالة</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="md:col-span-1">
            <Card className="sticky top-20">
              <CardHeader>
                <CardTitle>ملخص الطلب</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>المجموع الفرعي</span>
                  <span>{totalPrice} ر.ي</span>
                </div>
                <div className="flex justify-between">
                  <span>رسوم التوصيل</span>
                  <span>{deliveryFee} ر.ي</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-xl">
                  <span>الإجمالي</span>
                  <span>{totalPrice + deliveryFee} ر.ي</span>
                </div>
              </CardContent>
              <CardFooter>
                 <Button asChild className="w-full" size="lg">
                    <Link href="/checkout">المتابعة لإنهاء الطلب</Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-20 bg-card rounded-lg">
          <ShoppingCart className="h-20 w-20 text-muted-foreground mb-4" />
          <h2 className="text-2xl font-bold">سلة التسوق فارغة</h2>
          <p className="text-muted-foreground mt-2">
            لم تقم بإضافة أي منتجات إلى السلة بعد.
          </p>
          <Button asChild className="mt-6">
            <Link href="/">ابدأ التسوق</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
