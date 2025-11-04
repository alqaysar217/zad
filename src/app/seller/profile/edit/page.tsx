'use client';

import { sellerProfile } from '@/lib/seller-data';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Save, Camera } from "lucide-react";
import Link from 'next/link';

export default function EditSellerProfilePage() {
    return (
        <div className="container mx-auto max-w-2xl px-4 py-6">
            <header className="mb-8">
                <h1 className="text-4xl font-extrabold font-headline text-primary">تعديل معلومات المتجر</h1>
                <p className="text-muted-foreground mt-2">حافظ على تحديث بياناتك لجذب المزيد من العملاء.</p>
            </header>

            <form className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>الشعار والمعلومات الأساسية</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex justify-center">
                             <div className="relative">
                                <Avatar className="h-32 w-32 border-4 border-card shadow-lg">
                                    <AvatarImage src={sellerProfile.logo} alt={sellerProfile.storeName} data-ai-hint="store logo" />
                                    <AvatarFallback className="text-5xl">{sellerProfile.storeName.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <Button size="icon" className="absolute -bottom-2 -right-2 rounded-full bg-accent text-accent-foreground">
                                    <Camera className="h-5 w-5" />
                                </Button>
                             </div>
                        </div>
                         <div className="grid gap-2">
                            <Label htmlFor="store-name">اسم المتجر</Label>
                            <Input id="store-name" defaultValue={sellerProfile.storeName} />
                        </div>
                         <div className="grid gap-2">
                            <Label htmlFor="store-description">وصف النشاط</Label>
                            <Textarea id="store-description" defaultValue={sellerProfile.description} />
                        </div>
                    </CardContent>
                </Card>
                
                <Card>
                    <CardHeader>
                        <CardTitle>معلومات التواصل</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                         <div className="grid gap-2">
                            <Label htmlFor="city">المدينة والمنطقة</Label>
                            <Input id="city" defaultValue={sellerProfile.city} />
                        </div>
                         <div className="grid gap-2">
                            <Label htmlFor="phone">رقم الهاتف</Label>
                            <Input id="phone" type="tel" defaultValue={sellerProfile.phone} />
                        </div>
                         <div className="grid gap-2">
                            <Label htmlFor="email">البريد الإلكتروني</Label>
                            <Input id="email" type="email" defaultValue={sellerProfile.email} />
                        </div>
                    </CardContent>
                </Card>

                <div className="flex justify-end gap-2">
                    <Button variant="outline" asChild>
                        <Link href="/seller/profile">إلغاء</Link>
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