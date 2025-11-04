import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Package, Star, Bell, TrendingUp, Sparkles } from "lucide-react";

const kpiData = [
    { title: "الطلبات الجديدة", value: "5", icon: Package, color: "text-blue-500" },
    { title: "إجمالي المبيعات (اليوم)", value: "18,500 ر.ي", icon: DollarSign, color: "text-green-500" },
    { title: "تقييم المتجر", value: "4.8", icon: Star, color: "text-yellow-500" },
    { title: "المنتجات المعروضة", value: "3", icon: TrendingUp, color: "text-purple-500" },
];

const notifications = [
    { text: "لديك طلب جديد #ZAD1010", time: "منذ 5 دقائق" },
    { text: "تقييم جديد من 'علياء محمد'", time: "منذ ساعة" },
    { text: "المنتج 'معصوب ملكي' على وشك النفاد", time: "منذ 3 ساعات" },
];

export default function SellerDashboardPage() {
    return (
        <div className="container mx-auto px-4 py-6 space-y-8">
            <header className="mb-8">
                <h1 className="text-4xl font-extrabold font-headline text-primary">لوحة التحكم</h1>
                <p className="text-muted-foreground mt-2">نظرة سريعة على أداء متجرك اليوم.</p>
            </header>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {kpiData.map(item => (
                    <Card key={item.title} className="shadow-lg transition-transform hover:-translate-y-1">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
                            <item.icon className={`h-5 w-5 ${item.color}`} />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{item.value}</div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Notifications */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Bell className="text-accent" />
                            <span>أهم الإشعارات</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-4">
                            {notifications.map((note, index) => (
                                <li key={index} className="flex justify-between items-center text-sm">
                                    <span>{note.text}</span>
                                    <span className="text-muted-foreground text-xs">{note.time}</span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>

                {/* Promotions */}
                <Card className="bg-primary text-primary-foreground">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Sparkles className="text-accent" />
                            <span>عروض لزيادة مبيعاتك</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2">
                            <h3 className="font-bold">فعّل التوصيل المجاني!</h3>
                            <p className="text-sm text-primary-foreground/80">
                                العملاء يحبون التوصيل المجاني. قم بتفعيله على الطلبات فوق 20,000 ر.ي لجذب المزيد من المشترين.
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}