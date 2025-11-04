'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { ImagePlus, DollarSign, Clock, Box, Save } from "lucide-react";
import Link from 'next/link';

export default function AddProductPage() {
    return (
        <div className="container mx-auto max-w-2xl px-4 py-6">
            <header className="mb-8">
                <h1 className="text-4xl font-extrabold font-headline text-primary">إضافة منتج جديد</h1>
                <p className="text-muted-foreground mt-2">املأ التفاصيل لعرض منتجك في المتجر.</p>
            </header>

            <form className="space-y-8">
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
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>تفاصيل المنتج</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                         <div className="grid gap-2">
                            <Label htmlFor="product-name">اسم المنتج</Label>
                            <Input id="product-name" placeholder="مثال: بنت الصحن" />
                        </div>
                         <div className="grid gap-2">
                            <Label htmlFor="product-description">الوصف التفصيلي</Label>
                            <Textarea id="product-description" placeholder="صف منتجك بشكل جذاب..." />
                        </div>
                         <div className="grid md:grid-cols-2 gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="category">القسم</Label>
                                <Select>
                                    <SelectTrigger id="category">
                                        <SelectValue placeholder="اختر قسماً" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="food">أكلات</SelectItem>
                                        <SelectItem value="sweets">حلويات</SelectItem>
                                        <SelectItem value="crafts">مشغولات</SelectItem>
                                        <SelectItem value="perfumes">عطور</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                             <div className="grid gap-2">
                                <Label htmlFor="price">السعر</Label>
                                <div className="relative">
                                    <DollarSign className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                    <Input id="price" type="number" placeholder="0.00" className="pr-10" />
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
                            <Switch id="is-active" defaultChecked />
                        </div>
                    </CardContent>
                </Card>

                <div className="flex justify-end gap-2">
                    <Button variant="outline" asChild>
                        <Link href="/seller/products">إلغاء</Link>
                    </Button>
                    <Button type="submit" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                        <Save className="ml-2 h-5 w-5" />
                        حفظ المنتج
                    </Button>
                </div>
            </form>
        </div>
    );
}