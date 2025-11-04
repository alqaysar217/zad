'use client';

import { useCart } from '@/context/cart-context';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { CreditCard, MapPin, Smartphone, User } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
  const { cartItems, totalPrice, cartCount } = useCart();
  const deliveryFee = 500;
  const total = totalPrice + deliveryFee;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-extrabold font-headline">إنهاء الطلب</h1>
        <p className="text-muted-foreground mt-2">
          أكمل معلوماتك لإتمام عملية الشراء.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>معلومات التوصيل</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="grid gap-6">
                <div className="grid gap-2 relative">
                  <User className="absolute right-3 top-9 h-5 w-5 text-muted-foreground" />
                  <Label htmlFor="name">الاسم الكامل</Label>
                  <Input id="name" placeholder="الاسم الكامل" required className="pr-10" />
                </div>
                <div className="grid gap-2 relative">
                  <Smartphone className="absolute right-3 top-9 h-5 w-5 text-muted-foreground" />
                  <Label htmlFor="phone">رقم الهاتف</Label>
                  <Input id="phone" type="tel" placeholder="رقم الهاتف" required className="pr-10" />
                </div>
                <div className="grid gap-2 relative">
                  <MapPin className="absolute right-3 top-9 h-5 w-5 text-muted-foreground" />
                  <Label htmlFor="address">العنوان</Label>
                  <Input id="address" placeholder="المدينة، الحي، الشارع" required className="pr-10" />
                </div>
              </form>
            </CardContent>
          </Card>
           <Card className="mt-8">
            <CardHeader>
              <CardTitle>معلومات الدفع</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid gap-6">
                    <div className="grid gap-2 relative">
                        <CreditCard className="absolute right-3 top-9 h-5 w-5 text-muted-foreground" />
                        <Label htmlFor="card-number">رقم البطاقة</Label>
                        <Input id="card-number" placeholder="xxxx xxxx xxxx xxxx" required className="pr-10" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="expiry-date">تاريخ الانتهاء</Label>
                            <Input id="expiry-date" placeholder="MM/YY" required />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="cvc">CVC</Label>
                            <Input id="cvc" placeholder="CVC" required />
                        </div>
                    </div>
                </div>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-1">
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle>ملخص طلبك ({cartCount})</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               {cartItems.map(item => (
                <div key={item.product.id} className="flex items-center gap-3">
                    <Image src={item.product.image} alt={item.product.name} width={64} height={64} className="rounded-md object-cover" data-ai-hint="product image" />
                    <div className="flex-1">
                        <p className="font-semibold">{item.product.name}</p>
                        <p className="text-sm text-muted-foreground">الكمية: {item.quantity}</p>
                    </div>
                    <p className="font-semibold">{item.product.price * item.quantity} ر.ي</p>
                </div>
               ))}
              <Separator />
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
                <span>{total} ر.ي</span>
              </div>
            </CardContent>
            <CardFooter className="flex-col gap-2">
              <Button className="w-full" size="lg">تأكيد الطلب</Button>
              <Button variant="link" asChild>
                <Link href="/cart">العودة إلى السلة</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
