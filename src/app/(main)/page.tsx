'use client';

import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { categories, products } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/product-card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Image from 'next/image';
import { type Product } from '@/lib/types';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);

  useEffect(() => {
    const lowercasedQuery = searchQuery.toLowerCase();
    const filtered = products.filter((product) =>
      product.name.toLowerCase().includes(lowercasedQuery) ||
      product.description.toLowerCase().includes(lowercasedQuery) ||
      product.category.toLowerCase().includes(lowercasedQuery)
    );
    setFilteredProducts(filtered);
  }, [searchQuery]);

  return (
    <div className="container mx-auto px-4 py-6 space-y-8">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder="ابحث عن أطباق، مشغولات، عطور..."
          className="w-full rounded-full bg-card py-6 pr-10 text-lg shadow-sm"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Categories */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold font-headline">الأقسام</h2>
        <div className="flex gap-3 overflow-x-auto pb-4 -mx-4 px-4">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant="outline"
              className="flex flex-col h-24 w-24 flex-shrink-0 items-center justify-center gap-2 rounded-xl border-2 bg-card hover:border-primary hover:bg-primary/5"
              onClick={() => setSearchQuery(category.name)}
            >
              <category.icon className="h-8 w-8 text-primary" />
              <span className="text-sm font-medium">{category.name}</span>
            </Button>
          ))}
        </div>
      </div>
      
      {/* Products Grid */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold font-headline">أحدث المنتجات</h2>
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-muted-foreground">
            <p>لا توجد منتجات تطابق بحثك.</p>
          </div>
        )}
      </div>

      {/* Promotions */}
       <div className="space-y-4 pt-8">
        <h2 className="text-2xl font-bold font-headline">عروض اليوم</h2>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {products.slice(0, 5).map((product, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                   <div className="relative aspect-video overflow-hidden rounded-lg">
                      <Image
                        src={product.image}
                        alt={`عرض على ${product.name}`}
                        fill
                        className="object-cover transition-transform hover:scale-105"
                        data-ai-hint="promotional offer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <div className="absolute bottom-0 right-0 p-4 text-white">
                        <h3 className="text-xl font-bold">{product.name}</h3>
                        <p className="text-lg font-semibold text-amber-300">خصم 20%</p>
                      </div>
                    </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="right-4 -translate-x-1/2 md:right-12" />
          <CarouselNext className="left-4 translate-x-1/2 md:left-auto md:right-0" />
        </Carousel>
      </div>

    </div>
  );
}
