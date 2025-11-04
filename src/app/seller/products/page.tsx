'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Trash2, Eye } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { sellerProducts } from "@/lib/seller-data";
import { Rating } from "@/components/rating";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";

export default function SellerProductsPage() {
    const { toast } = useToast();

    const handleDelete = (productName: string) => {
        toast({
            title: "تم حذف المنتج",
            description: `تم حذف المنتج "${productName}" بنجاح.`,
            variant: "destructive",
        })
    }

    return (
        <div className="container mx-auto px-4 py-6">
            <header className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-4xl font-extrabold font-headline text-primary">إدارة المنتجات</h1>
                    <p className="text-muted-foreground mt-2">أضف، عدّل، وأدر منتجاتك بكل سهولة.</p>
                </div>
                <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full shadow-lg">
                    <Link href="/seller/products/add">
                        <Plus className="ml-2 h-5 w-5" />
                        إضافة منتج جديد
                    </Link>
                </Button>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sellerProducts.map(product => (
                    <Card key={product.id} className="overflow-hidden shadow-lg transition-transform hover:-translate-y-1">
                        <CardContent className="p-0">
                            <div className="relative">
                                <Image 
                                    src={product.image} 
                                    alt={product.name} 
                                    width={400} height={300} 
                                    className="aspect-video w-full object-cover" 
                                    data-ai-hint="product image"
                                />
                                <Badge variant={product.status === 'active' ? 'default' : 'destructive'} className="absolute top-2 right-2 bg-opacity-80 backdrop-blur-sm">
                                    {product.status === 'active' ? 'نشط' : 'غير نشط'}
                                </Badge>
                            </div>
                            <div className="p-4 space-y-3">
                                <h3 className="font-bold text-lg truncate">{product.name}</h3>
                                <div className="flex justify-between items-center">
                                    <p className="text-xl font-bold text-accent">{product.price} ر.ي</p>
                                    <Rating rating={product.rating} showCount reviewCount={product.reviewCount} size={18} />
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    <span className="font-semibold">{product.sales}</span> مبيعات
                                </p>
                            </div>
                        </CardContent>
                         <CardFooter className="p-2 bg-muted/30 grid grid-cols-3 gap-2">
                            <Button variant="ghost" size="sm" className="flex-1" asChild>
                                <Link href={`/seller/products/${product.id}/edit`}>
                                    <Edit className="ml-1 h-4 w-4" />
                                    تعديل
                                </Link>
                            </Button>
                             <Button variant="ghost" size="sm" className="flex-1" asChild>
                                <Link href={`/products/${product.id}`} target="_blank">
                                    <Eye className="ml-1 h-4 w-4" />
                                    عرض
                                </Link>
                            </Button>
                            <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <Button variant="ghost" size="sm" className="flex-1 text-destructive hover:text-destructive">
                                        <Trash2 className="ml-1 h-4 w-4" />
                                        حذف
                                    </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>هل أنت متأكد تماماً؟</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            هذا الإجراء لا يمكن التراجع عنه. سيؤدي هذا إلى حذف المنتج نهائياً من متجرك.
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel>إلغاء</AlertDialogCancel>
                                        <AlertDialogAction
                                            className="bg-destructive hover:bg-destructive/90"
                                            onClick={() => handleDelete(product.name)}
                                        >
                                            نعم، قم بالحذف
                                        </AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}
