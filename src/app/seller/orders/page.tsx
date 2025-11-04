'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { sellerOrders } from "@/lib/seller-data";
import { X } from "lucide-react";

const statusMap = {
  new: { label: 'جديد', badge: 'destructive', color: 'text-red-500' },
  preparing: { label: 'قيد التجهيز', badge: 'secondary', color: 'text-yellow-500' },
  delivered: { label: 'تم التسليم', badge: 'default', color: 'text-green-500' },
  cancelled: { label: 'ملغي', badge: 'outline', color: 'text-gray-500' },
};

export default function SellerOrdersPage() {

    const filterOrders = (status: string) => sellerOrders.filter(o => o.status === status);

    return (
        <div className="container mx-auto px-4 py-6">
            <header className="mb-8">
                <h1 className="text-4xl font-extrabold font-headline text-primary">إدارة الطلبات</h1>
                <p className="text-muted-foreground mt-2">تتبع وعالج طلبات عملائك.</p>
            </header>

             <Tabs defaultValue="new" className="w-full">
                <TabsList className="grid w-full grid-cols-4 h-12">
                    <TabsTrigger value="new">جديدة</TabsTrigger>
                    <TabsTrigger value="preparing">قيد التجهيز</TabsTrigger>
                    <TabsTrigger value="delivered">تم التسليم</TabsTrigger>
                    <TabsTrigger value="cancelled">ملغاة</TabsTrigger>
                </TabsList>

                {Object.keys(statusMap).map(status => (
                     <TabsContent key={status} value={status} className="mt-6">
                        <div className="space-y-4">
                            {filterOrders(status).length > 0 ? filterOrders(status).map(order => (
                                <OrderCard key={order.id} order={order} />
                            )) : <p className="text-center text-muted-foreground py-16">لا توجد طلبات في هذه الحالة.</p>}
                        </div>
                    </TabsContent>
                ))}
            </Tabs>
        </div>
    );
}

function OrderCard({ order }: { order: any }) {
    const statusInfo = statusMap[order.status];
    return (
        <Dialog>
            <Card className="shadow-md transition-shadow hover:shadow-lg">
                <CardContent className="p-4 flex gap-4">
                    <Image src={order.productImg} alt={order.productName} width={80} height={80} className="rounded-lg object-cover aspect-square" data-ai-hint="product image"/>
                    <div className="flex-1 flex flex-col">
                        <div>
                            <p className="font-bold">{order.productName} (x{order.quantity})</p>
                            <p className="text-sm text-muted-foreground">العميل: {order.customerName}</p>
                            <p className="text-sm text-muted-foreground">رقم الطلب: {order.orderNumber}</p>
                        </div>
                        <div className="flex items-center justify-between mt-auto">
                            <Badge variant={statusInfo.badge as any}>{statusInfo.label}</Badge>
                            <p className="text-lg font-bold text-accent">{order.total} ر.ي</p>
                        </div>
                    </div>
                </CardContent>
                 <CardFooter className="p-2 bg-muted/30">
                    <DialogTrigger asChild>
                        <Button variant="link" className="w-full">عرض التفاصيل</Button>
                    </DialogTrigger>
                </CardFooter>
            </Card>
            <OrderDetailsDialog order={order} />
        </Dialog>
    );
}


function OrderDetailsDialog({ order }: { order: any }) {
    const statusInfo = statusMap[order.status];
    return (
        <DialogContent>
            <DialogHeader>
                <DialogTitle className="font-headline text-2xl">تفاصيل الطلب</DialogTitle>
                <DialogDescription>رقم الطلب: {order.orderNumber} | تاريخه: {order.date}</DialogDescription>
            </DialogHeader>
             <div className="py-4 space-y-6">
                <div>
                    <h4 className="font-bold mb-2">المنتج</h4>
                    <div className="flex items-center gap-3 p-2 rounded-md bg-muted/50">
                        <Image src={order.productImg} alt={order.productName} width={60} height={60} className="rounded-md" data-ai-hint="product image"/>
                        <div>
                            <p>{order.productName}</p>
                            <p className="text-sm text-muted-foreground">الكمية: {order.quantity}</p>
                        </div>
                        <p className="mr-auto font-bold">{order.total} ر.ي</p>
                    </div>
                </div>
                 <Separator />
                <div>
                    <h4 className="font-bold mb-2">العميل</h4>
                     <p>الاسم: {order.customerName}</p>
                     <p>رقم الهاتف: +967 77X XXX XXX</p>
                     <p>العنوان: صنعاء، شارع حده، خلف...</p>
                </div>
                 <Separator />
                 <div>
                    <h4 className="font-bold mb-2">حالة الطلب</h4>
                     <Select defaultValue={order.status}>
                        <SelectTrigger>
                            <SelectValue placeholder="تغيير الحالة" />
                        </SelectTrigger>
                        <SelectContent>
                            {Object.entries(statusMap).map(([key, value]) => (
                                <SelectItem key={key} value={key}>{value.label}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground mt-2">سيتم إشعار العميل بتغيير حالة الطلب.</p>
                </div>
                 <Separator />
                <div>
                     <h4 className="font-bold mb-2">سجل النشاط</h4>
                     <ul className="text-sm text-muted-foreground list-disc pr-4 space-y-1">
                        <li>تم استلام الطلب - {order.date}</li>
                        {order.status === 'preparing' && <li>تم تغيير الحالة إلى "قيد التجهيز"</li>}
                        {order.status === 'delivered' && <li>تم تغيير الحالة إلى "قيد التجهيز"</li>}
                        {order.status === 'delivered' && <li>تم التسليم بنجاح</li>}
                     </ul>
                </div>
            </div>
             <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
                <X className="h-4 w-4" />
                <span className="sr-only">Close</span>
            </DialogClose>
        </DialogContent>
    )
}
