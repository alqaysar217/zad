import type { Category, Product, Order, Review, User, Notification } from './types';
import { Cake, Sparkles, Hand, Shirt, SprayCan, CupSoda } from 'lucide-react';


export const categories: Omit<Category, 'icon'>[] = [
  { id: 'cat-1', name: 'أكلات شعبية' },
  { id: 'cat-2', name: 'حلويات' },
  { id: 'cat-3', name: 'حرف يدوية' },
  { id: 'cat-4', name: 'أزياء' },
  { id: 'cat-5', name: 'بخور وعطور' },
  { id: 'cat-6', name: 'مشروبات' },
];


export const sellerProducts: (Omit<Product, 'producer'> & {status: 'active' | 'inactive', sales: number})[] = [
    {
        id: 'prod-1',
        name: 'بنت الصحن',
        description: 'طبقات رقيقة من العجين مع العسل وحبة البركة.',
        longDescription: 'بنت الصحن طبق يمني أصيل، يُحضر من طبقات رقيقة من العجين المخبوز، ويسقى بالعسل الطبيعي والسمن البلدي، ويزين بحبة البركة. مثالي كوجبة فطور شهية أو تحلية فاخرة في المناسبات.',
        price: 3500,
        category: 'أكلات شعبية',
        image: '/1.jpeg',
        rating: 4.8,
        reviewCount: 45,
        status: 'active',
        sales: 120,
    },
    {
        id: 'prod-7',
        name: 'معصوب ملكي',
        description: 'طبق حلو من الموز المهروس والخبز مع القشطة والعسل.',
        longDescription: 'المعصوب الملكي هو تحلية غنية ومغذية، تتكون من خبز القمح الأسمر المفتت، مع الموز المهروس، ويعلوه طبقة سخية من القشطة الطازجة، والعسل الصافي، ورشة من حبة البركة.',
        price: 2500,
        category: 'حلويات',
        image: '/7.jpeg',
        rating: 5.0,
        reviewCount: 250,
        status: 'active',
        sales: 300,
    },
    {
        id: 'prod-new',
        name: 'كعكة العسل',
        description: 'كعكة اسفنجية غنية بطعم العسل الطبيعي.',
        longDescription: 'كعكة العسل الروسية الشهيرة بطبقاتها المتعددة وكريمة الزبدة اللذيذة. تحضر من أجود أنواع العسل لتعطي طعماً لا يقاوم.',
        price: 5000,
        category: 'حلويات',
        image: '/7.jpeg',
        rating: 4.9,
        reviewCount: 88,
        status: 'inactive',
        sales: 50,
    }
];

export const sellerOrders: (Omit<Order, 'product'> & {productName: string, customerName: string, productImg: string, status: 'new' | 'preparing' | 'delivered' | 'cancelled'})[] = [
    { id: 's-ord-1', productName: 'بنت الصحن', customerName: 'علياء محمد', status: 'new', date: '2023-11-12', quantity: 1, total: 3500, orderNumber: 'ZAD1010', productImg: '/1.jpeg' },
    { id: 's-ord-2', productName: 'معصوب ملكي', customerName: 'أحمد ياسين', status: 'preparing', date: '2023-11-11', quantity: 2, total: 5000, orderNumber: 'ZAD1009', productImg: '/7.jpeg' },
    { id: 's-ord-3', productName: 'بنت الصحن', customerName: 'سارة عبدالله', status: 'delivered', date: '2023-11-08', quantity: 1, total: 3500, orderNumber: 'ZAD1005', productImg: '/1.jpeg' },
    { id: 's-ord-4', productName: 'معصوب ملكي', customerName: 'خالد عمر', status: 'cancelled', date: '2023-11-05', quantity: 3, total: 7500, orderNumber: 'ZAD1004', productImg: '/7.jpeg' },
];

export const sellerReviews: Review[] = [
    { id: 'rev-1', userName: 'علياء محمد', userImage: 'https://picsum.photos/seed/201/100/100', rating: 5, comment: 'بنت الصحن كانت رائعة! طعم أصيل وشغل نظيف. يعطيكم العافية.' },
    { id: 'rev-3', userName: 'فاطمة الصنعاني', userImage: 'https://picsum.photos/seed/203/100/100', rating: 5, comment: 'أفضل بنت صحن ذقتها من فترة طويلة. شكراً لكم.' },
    { id: 'rev-7', userName: 'محمد علي', userImage: 'https://picsum.photos/seed/207/100/100', rating: 5, comment: 'المعصوب الملكي خرافي! أفضل معصوب أكلته في حياتي.' },
];

export const sellerProfile = {
    storeName: 'مطبخ محمود الحساني ',
    ownerName: ' محمود الحساني',
    phone: '+967 775 258 830',
    email: 'pr.mahmoud.20@gmail.com',
    description: 'نقدم أشهى الأكلات والحلويات اليمنية الأصيلة، محضرة بحب وشغف من مطبخنا.',
    city: 'صنعاء',
    logo: '/1.png'
};

export const sellerNotifications: Notification[] = [
    { id: 's-notif-1', type: 'order', title: 'طلب جديد!', description: 'لديك طلب جديد لرقم #ZAD1010 لمنتج "بنت الصحن".', time: 'منذ 5 دقائق' },
    { id: 's-notif-2', type: 'review', title: 'تقييم جديد!', description: 'قام العميل "علياء محمد" بتقييم منتجك "بنت الصحن" بـ 5 نجوم.', time: 'منذ 1 ساعة' },
    { id: 's-notif-3', type: 'promo', title: 'تنبيه من الإدارة', description: 'تأكد من تحديث أسعارك قبل عروض نهاية الأسبوع.', time: 'منذ 3 ساعات' },
    { id: 's-notif-4', type: 'stock', title: 'نفاد الكمية!', description: 'منتج "معصوب ملكي" على وشك النفاد من المخزون.', time: 'منذ يوم واحد' },
];
