import { notifications } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { ShoppingCart, MessageCircle, Heart, Percent } from 'lucide-react';
import { cn } from '@/lib/utils';

const iconMap = {
  order: { icon: ShoppingCart, color: 'text-blue-500 bg-blue-100' },
  chat: { icon: MessageCircle, color: 'text-green-500 bg-green-100' },
  favorite: { icon: Heart, color: 'text-rose-500 bg-rose-100' },
  promo: { icon: Percent, color: 'text-amber-500 bg-amber-100' },
};

export default function NotificationsPage() {
  return (
    <div className="container mx-auto px-4 py-6">
       <div className="text-center mb-8">
            <h1 className="text-4xl font-extrabold font-headline">الإشعارات</h1>
            <p className="text-muted-foreground mt-2">آخر التحديثات والعروض الخاصة بطلباتك.</p>
        </div>

      <div className="space-y-4">
        {notifications.length > 0 ? (
          notifications.map((notification) => {
            const IconComponent = iconMap[notification.type].icon;
            const iconColor = iconMap[notification.type].color;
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
