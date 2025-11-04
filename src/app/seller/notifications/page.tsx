'use client';

import { sellerNotifications } from '@/lib/seller-data';
import { Card, CardContent } from '@/components/ui/card';
import { Package, MessageSquare, Star, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Notification } from '@/lib/types';

const iconMap = {
  order: { icon: Package, color: 'text-blue-500 bg-blue-100' },
  review: { icon: Star, color: 'text-yellow-500 bg-yellow-100' },
  stock: { icon: AlertTriangle, color: 'text-orange-500 bg-orange-100' },
  promo: { icon: MessageSquare, color: 'text-green-500 bg-green-100' },
  system: { icon: AlertTriangle, color: 'text-purple-500 bg-purple-100' },
  chat: { icon: MessageSquare, color: 'text-green-500 bg-green-100' },
  favorite: { icon: Star, color: 'text-yellow-500 bg-yellow-100' },
};

export default function SellerNotificationsPage() {
  return (
    <div className="container mx-auto px-4 py-6">
       <div className="text-center mb-8">
            <h1 className="text-4xl font-extrabold font-headline text-primary">الإشعارات</h1>
            <p className="text-muted-foreground mt-2">آخر التحديثات والتنبيهات الخاصة بمتجرك.</p>
        </div>

      <div className="max-w-2xl mx-auto space-y-4">
        {sellerNotifications.length > 0 ? (
          sellerNotifications.map((notification) => {
            const IconComponent = iconMap[notification.type as keyof typeof iconMap].icon;
            const iconColor = iconMap[notification.type as keyof typeof iconMap].color;
            return (
              <Card key={notification.id} className="transition-all hover:shadow-lg">
                <CardContent className="p-4 flex items-start gap-4">
                  <div className={cn("flex-shrink-0 h-12 w-12 rounded-full flex items-center justify-center", iconColor)}>
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                        <h3 className="font-bold">{notification.title}</h3>
                        <p className="text-xs text-muted-foreground">{notification.time}</p>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{notification.description}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })
        ) : (
          <div className="text-center py-20 text-muted-foreground">
            <p>لا توجد إشعارات جديدة.</p>
          </div>
        )}
      </div>
    </div>
  );
}