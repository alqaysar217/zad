'use client';

import { sellerProducts, categories as allCategories } from '@/lib/seller-data';
import { notFound, useParams } from 'next/navigation';
import { useMemo } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { ImagePlus, DollarSign, Clock, Box, Save, ArrowRight } from "lucide-react";
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';


export default function EditProductPage() {
    const params = useParams();
    const router = useRouter();
    const { toast } = useToast();
    const id = params.id as string;
    
    const product = useMemo(() => sellerProducts.find((p) => p.id === id), [id]);

    if (!product) {
        notFound();
    }
    
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        toast({
            title: "تم حفظ التغييرات",
            description: `تم تحديث المنتج "${product.name}" بنجاح.`,
        });
        router.push('/seller/products');
    }

    return (
        <div className="container mx-auto max-w-2xl px-4 py-6">
            <header className="mb-8">
                <Button variant="link" onClick={() => router.back()} className="p-0 h-auto mb-2">
                    <ArrowRight className="ml-2 h-4 w-4" />
                    العودة إلى المنتجات
                </Button>
                <h1 className="text-4xl font-extrabold font-headline text-primary">تعديل المنتج</h1>
                <p className="text-muted-foreground mt-2">قم بتحديث تفاصيل منتجك.</p>
            </header>

            <form className="space-y-8" onSubmit={handleSubmit}>
                <Card>
                    <CardHeader>
                        <CardTitle>صور المنتج</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover:bg-muted">
                            <ImagePlus className="mx-auto h-12 w-12 text-muted-foreground" />
                            <p className="mt-2 text-sm text-muted-foreground">اسحب وأفلت الصور هنا، أو انقر للتصفح</p>
                            <Input id="product-images" type="file" multiple className="sr-only" />
                        </div>
                         <div className="flex gap-2 mt-4 overflow-x-auto">
                            <img src={product.image} alt="صورة المنتج" className="h-24 w-24 rounded-md object-cover border-2 border-primary"/>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>تفاصيل المنتج</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                         <div className="grid gap-2">
                            <Label htmlFor="product-name">اسم المنتج</Label>
                            <Input id="product-name" defaultValue={product.name} />
                        </div>
                         <div className="grid gap-2">
                            <Label htmlFor="product-description">الوصف التفصيلي</Label>
                            <Textarea id="product-description" defaultValue={product.longDescription} rows={5}/>
                        </div>
                         <div className="grid md:grid-cols-2 gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="category">القسم</Label>
                                <Select defaultValue={product.category}>
                                    <SelectTrigger id="category">
                                        <SelectValue placeholder="اختر قسماً" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {allCategories.map(cat => (
                                            <SelectItem key={cat.id} value={cat.name}>{cat.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                             <div className="grid gap-2">
                                <Label htmlFor="price">السعر</Label>
                                <div className="relative">
                                    <DollarSign className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                    <Input id="price" type="number" defaultValue={product.price} className="pr-10" />
                                </div>
                            </div>
                        </div>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="quantity">الكمية المتوفرة</Label>
                                <div className="relative">
                                    <Box className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                    <Input id="quantity" type="number" placeholder="مثال: 10" className="pr-10" />
                                </div>
                            </div>
                             <div className="grid gap-2">
                                <Label htmlFor="prep-time">مدة التجهيز (بالأيام)</Label>
                                <div className="relative">
                                    <Clock className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                    <Input id="prep-time" type="number" placeholder="مثال: 2" className="pr-10" />
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between rounded-lg border p-4">
                            <div className="space-y-0.5">
                                <Label htmlFor="is-active" className="text-base">تفعيل المنتج</Label>
                                <p className="text-sm text-muted-foreground">
                                    سيظهر المنتج في متجرك للعملاء.
                                </p>
                            </div>
                            <Switch id="is-active" defaultChecked={product.status === 'active'} />
                        </div>
                    </CardContent>
                </Card>

                <div className="flex justify-end gap-2">
                    <Button variant="outline" asChild type="button">
                        <Link href="/seller/products">إلغاء</Link>
                    </Button>
                    <Button type="submit" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                        <Save className="ml-2 h-5 w-5" />
                        حفظ التغييرات
                    </Button>
                </div>
            </form>
        </div>
    );
}
