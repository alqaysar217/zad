
'use client';

import { ProductCard } from "@/components/product-card";
import { HeartOff } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/context/favorites-context";
import Link from "next/link";
import { type Product } from "@/lib/types";

export default function FavoritesPage() {
    const { favoriteProducts } = useFavorites();

    return (
        <div className="container mx-auto px-4 py-6">
            <div className="text-center mb-8">
                <h1 className="text-4xl font-extrabold font-headline">المفضلة</h1>
                <p className="text-muted-foreground mt-2">منتجاتك التي أعجبتك، في مكان واحد.</p>
            </div>

            {favoriteProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {favoriteProducts.map((product: Product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center text-center py-20 bg-card rounded-lg">
                    <HeartOff className="h-20 w-20 text-muted-foreground mb-4" />
                    <h2 className="text-2xl font-bold">قائمة المفضلة فارغة</h2>
                    <p className="text-muted-foreground mt-2">
                        أضف المنتجات التي تعجبك بالضغط على أيقونة القلب.
                    </p>
                    <Button asChild className="mt-6">
                        <Link href="/">تصفح المنتجات</Link>
                    </Button>
                </div>
            )}
        </div>
    );
}
