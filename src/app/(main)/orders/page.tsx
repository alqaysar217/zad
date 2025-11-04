'use client';

import { orders } from '@/lib/data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, XCircle, Clock, FileText, Repeat } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { type Order } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';


const statusMap = {
  pending: { label: 'قيد التنفيذ', icon: Clock, color: 'bg-yellow-500', badge: 'secondary' },
  completed: { label: 'مكتملة', icon: CheckCircle2, color: 'bg-green-500', badge: 'default' },
  cancelled: { label: 'ملغاة', icon: XCircle, color: 'bg-red-500', badge: 'destructive' },
};

function OrderDetailsDialog({ order }: { order: Order }) {
    const statusInfo = statusMap[order.status];
    const { toast } = useToast();

    const handleDisabledClick = () => {
        toast({
            title: "الميزة معطلة",
            description: "تم تعطيل تحميل الفواتير حالياً.",
            variant: "destructive",
        })
    }

    return (
        <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
                <DialogTitle className="font-headline text-2xl">تفاصيل الطلب</DialogTitle>
                <CardDescription>رقم الطلب: {order.orderNumber}</CardDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
                <div className="flex items-center gap-4">
                     <Image
                        src={order.product.image}
                        alt={order.product.name}
                        width={80}
                        height={80}
                        className="rounded-lg object-cover aspect-square"
                        data-ai-hint="product image"
                    />
                    <div className="flex-1">
                        <p className="font-bold">{order.product.name}</p>
                        <p className="text-sm text-muted-foreground">الكمية: {order.quantity}</p>
                        <p className="text-sm font-bold text-accent">{order.product.price} ر.ي</p>
                    </div>
                </div>
                <Separator />
                <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">تاريخ الطلب:</span>
                        <span>{order.date}</span>
                    </div>
                     <div className="flex justify-between">
                        <span className="text-muted-foreground">الحالة:</span>
                        <Badge variant={statusInfo.badge as any}>
                           <statusInfo.icon className="ml-1 h-3 w-3" />
                           {statusInfo.label}
                        </Badge>
                    </div>
                    <div className="flex justify-between font-bold text-base">
                        <span >الإجمالي:</span>
                        <span className="text-accent">{order.total} ر.ي</span>
                    </div>
                </div>
            </div>
            <DialogFooter className="flex-col-reverse sm:flex-row gap-2">
                <Button variant="outline" onClick={handleDisabledClick}>
                    <FileText className="ml-2 h-4 w-4" />
                    تحميل الفاتورة
                </Button>
                {order.status === 'completed' && (
                    <Button>
                        <Repeat className="ml-2 h-4 w-4" />
                        إعادة الطلب
                    </Button>
                )}
            </DialogFooter>
        </DialogContent>
    );
}


function OrderCard({ order }: { order: Order }) {
  const statusInfo = statusMap[order.status];
  return (
    <Dialog>
        <Card className="overflow-hidden shadow-md transition-shadow hover:shadow-lg">
        <CardContent className="p-4 flex gap-4">
            <Image
            src={order.product.image}
            alt={order.product.name}
            width={100}
            height={100}
            className="rounded-lg object-cover aspect-square"
            data-ai-hint="product image"
            />
            <div className="flex-1 flex flex-col">
            <div>
                <h3 className="font-bold text-lg">{order.product.name}</h3>
                <p className="text-sm text-muted-foreground">رقم الطلب: {order.orderNumber}</p>
                <p className="text-sm text-muted-foreground">تاريخ الطلب: {order.date}</p>
            </div>
            <div className="flex items-center justify-between mt-auto">
                <Badge variant={statusInfo.badge as any}>
                    <statusInfo.icon className="ml-1 h-4 w-4" />
                    {statusInfo.label}
                </Badge>
                <p className="text-lg font-bold text-accent">{order.total} ر.ي</p>
            </div>
            </div>
        </CardContent>
        <CardFooter className="p-2 bg-muted/50">
            <DialogTrigger asChild>
                <Button variant="link" className="w-full">عرض تفاصيل الطلب</Button>
            </DialogTrigger>
        </CardFooter>
        </Card>
        <OrderDetailsDialog order={order} />
    </Dialog>
  );
}

export default function OrdersPage() {
  const pendingOrders = orders.filter((o) => o.status === 'pending');
  const completedOrders = orders.filter((o) => o.status === 'completed');
  const cancelledOrders = orders.filter((o) => o.status === 'cancelled');

  return (
    <div className="container mx-auto px-4 py-6">
       <div className="text-center mb-8">
            <h1 className="text-4xl font-extrabold font-headline">طلباتي</h1>
            <p className="text-muted-foreground mt-2">تتبع حالة جميع طلباتك السابقة والحالية.</p>
        </div>

      <Tabs defaultValue="pending" className="w-full">
        <TabsList className="grid w-full grid-cols-3 h-12">
          <TabsTrigger value="pending" className="text-base">قيد التنفيذ</TabsTrigger>
          <TabsTrigger value="completed" className="text-base">مكتملة</TabsTrigger>
          <TabsTrigger value="cancelled" className="text-base">ملغاة</TabsTrigger>
        </TabsList>
        <TabsContent value="pending" className="mt-6">
            {pendingOrders.length > 0 ? (
                <div className="space-y-4">
                    {pendingOrders.map((order) => <OrderCard key={order.id} order={order} />)}
                </div>
            ) : (
                <div className="text-center py-16 text-muted-foreground">لا توجد طلبات قيد التنفيذ حالياً.</div>
            )}
        </TabsContent>
        <TabsContent value="completed" className="mt-6">
            {completedOrders.length > 0 ? (
                <div className="space-y-4">
                    {completedOrders.map((order) => <OrderCard key={order.id} order={order} />)}
                </div>
            ) : (
                 <div className="text-center py-16 text-muted-foreground">لا توجد طلبات مكتملة.</div>
            )}
        </TabsContent>
        <TabsContent value="cancelled" className="mt-6">
            {cancelledOrders.length > 0 ? (
                <div className="space-y-4">
                    {cancelledOrders.map((order) => <OrderCard key={order.id} order={order} />)}
                </div>
            ) : (
                 <div className="text-center py-16 text-muted-foreground">لا توجد طلبات ملغاة.</div>
            )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
