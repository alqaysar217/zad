import type { Category, Product, Review, Order, Notification, User } from './types';
import { Cake, Sparkles, Hand, Shirt, SprayCan, CupSoda } from 'lucide-react';

export const categories: Category[] = [
  { id: 'cat-1', name: 'أكلات شعبية', icon: Cake },
  { id: 'cat-2', name: 'حلويات', icon: Sparkles },
  { id: 'cat-3', name: 'حرف يدوية', icon: Hand },
  { id: 'cat-4', name: 'أزياء', icon: Shirt },
  { id: 'cat-5', name: 'بخور وعطور', icon: SprayCan },
  { id: 'cat-6', name: 'مشروبات', icon: CupSoda },
];

export const products: Product[] = [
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
    producer: {
      id: 'prod-a',
      name: 'مطبخ أم عبدالله',
      image: 'https://picsum.photos/seed/301/100/100',
    },
  },
  {
    id: 'prod-2',
    name: 'عسل سدر دوعني',
    description: 'أجود أنواع العسل اليمني من وديان دوعن.',
    longDescription: 'عسل سدر دوعني فاخر، يُعرف عالمياً بجودته العالية وفوائده الصحية الكثيرة. يتميز بلونه الذهبي الفاتح وطعمه الغني بالزهور البرية. يُعتبر من أفضل أنواع العسل في العالم.',
    price: 15000,
    category: 'منتجات طبيعية',
    image: '/2.jpeg',
    rating: 4.9,
    reviewCount: 180,
    producer: {
      id: 'prod-b',
      name: 'مناحل وادي دوعن',
      image: 'https://picsum.photos/seed/302/100/100',
    },
  },
  {
    id: 'prod-3',
    name: 'شال يمني تقليدي',
    description: 'شال صوف ملون مصنوع يدوياً.',
    longDescription: 'شال يمني (مصنف) مصنوع من الصوف الطبيعي ومنسوج يدوياً بألوان زاهية وتصاميم تعكس التراث اليمني. يوفر دفئاً وأناقة، وهو قطعة أساسية في الزي التقليدي للرجال.',
    price: 8000,
    category: 'حرف يدوية',
    image: '/3.jpeg',
    rating: 4.7,
    reviewCount: 22,
    producer: {
      id: 'prod-c',
      name: 'حرفيات صنعاء القديمة',
      image: 'https://picsum.photos/seed/303/100/100',
    },
  },
  {
    id: 'prod-4',
    name: 'ثوب يمني مطرز',
    description: 'ثوب نسائي بتطريز يدوي فاخر.',
    longDescription: 'ثوب يمني أنيق (زنة) مصنوع من قماش المخمل أو الساتان، ومزين بتطريز يدوي كثيف بخيوط فضية أو ذهبية. تصميم يعكس فخامة وأصالة الزي النسائي اليمني في المناسبات.',
    price: 25000,
    category: 'أزياء',
    image: '/4.jpeg',
    rating: 4.8,
    reviewCount: 50,
    producer: {
      id: 'prod-d',
      name: 'دار الأناقة',
      image: 'https://picsum.photos/seed/304/100/100',
    },
  },
  {
    id: 'prod-5',
    name: 'بخور عدني فاخر',
    description: 'خلطة بخور عدنية أصيلة برائحة تدوم.',
    longDescription: 'بخور عدني فاخر مُحضر يدوياً من خلطة سرية تتوارثها الأجيال. يتكون من العود، المسك، العنبر، ومجموعة من العطور الشرقية. يملأ منزلك برائحة الفخامة والأصالة.',
    price: 5000,
    category: 'بخور وعطور',
    image: '/5.jpeg',
    rating: 4.9,
    reviewCount: 112,
    producer: {
      id: 'prod-e',
      name: 'بخور بنت عدن',
      image: 'https://picsum.photos/seed/305/100/100',
    },
  },
  {
    id: 'prod-6',
    name: 'قهوة قشر يمنية',
    description: 'مشروب القشر اليمني التقليدي بالقرفة والزنجبيل.',
    longDescription: 'قهوة القشر هي مشروب يمني صحي ومنعش، يُحضر من قشور البن المحمصة مع إضافة القرفة والزنجبيل. خيار مثالي بعد الوجبات أو في جلسات السمر.',
    price: 2000,
    category: 'مشروبات',
    image: '/6.jpeg',
    rating: 4.6,
    reviewCount: 85,
    producer: {
      id: 'prod-f',
      name: 'محمصة البن اليمني',
      image: 'https://picsum.photos/seed/306/100/100',
    },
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
    producer: {
      id: 'prod-a',
      name: 'مطبخ أم عبدالله',
      image: 'https://picsum.photos/seed/301/100/100',
    },
  },
  {
    id: 'prod-8',
    name: 'آنية حجرية (مدر)',
    description: 'أواني طهي حجرية منحوتة يدوياً.',
    longDescription: 'أواني طهي مصنوعة من الحجر الصابوني (الحرض)، منحوتة يدوياً بحرفية عالية. تشتهر بقدرتها على الاحتفاظ بالحرارة وتوزيعها بانتظام، مما يعطي الطعام نكهة فريدة. مثالية لطهي السلتة والمندي.',
    price: 12000,
    category: 'حرف يدوية',
    image: '/8.jpeg',
    rating: 4.8,
    reviewCount: 30,
    producer: {
      id: 'prod-c',
      name: 'حرفيات صنعاء القديمة',
      image: 'https://picsum.photos/seed/303/100/100',
    },
  },
];


export const reviews: Review[] = [
    { id: 'rev-1', userName: 'علياء محمد', userImage: 'https://picsum.photos/seed/201/100/100', rating: 5, comment: 'بنت الصحن كانت رائعة! طعم أصيل وشغل نظيف. يعطيكم العافية.' },
    { id: 'rev-2', userName: 'حسن اليافعي', userImage: 'https://picsum.photos/seed/202/100/100', rating: 4, comment: 'العسل ممتاز وجودته عالية، لكن سعره مرتفع قليلاً. التوصيل كان سريع.' },
    { id: 'rev-3', userName: 'فاطمة الصنعاني', userImage: 'https://picsum.photos/seed/203/100/100', rating: 5, comment: 'أفضل بنت صحن ذقتها من فترة طويلة. شكراً لكم.' },
    { id: 'rev-4', userName: 'خالد العدني', userImage: 'https://picsum.photos/seed/204/100/100', rating: 5, comment: 'البخور ريحته خيال! ثابت وفواح. أنصح به بشدة.' },
    { id: 'rev-5', userName: 'نورة الحضرمي', userImage: 'https://picsum.photos/seed/205/100/100', rating: 3, comment: 'جيد، لكن تأخر في التوصيل.' },
    { id: 'rev-6', userName: 'سالم المهرى', userImage: 'https://picsum.photos/seed/206/100/100', rating: 5, comment: 'تجربة شراء ممتازة ومنتجات ذات جودة عالية.' },
];

export const orders: Order[] = [
  { id: 'ord-1', product: products[0], status: 'completed', date: '2023-10-25', quantity: 1, total: 3500, orderNumber: 'ZAD1001' },
  { id: 'ord-2', product: products[3], status: 'pending', date: '2023-11-10', quantity: 1, total: 25000, orderNumber: 'ZAD1002' },
  { id: 'ord-3', product: products[4], status: 'cancelled', date: '2023-11-01', quantity: 2, total: 10000, orderNumber: 'ZAD1003' },
  { id: 'ord-4', product: products[1], status: 'completed', date: '2023-09-15', quantity: 1, total: 15000, orderNumber: 'ZAD1004' },
];

export const notifications: Notification[] = [
    { id: 'notif-1', type: 'order', title: 'تم شحن طلبك!', description: 'طلبك #12345 الخاص بـ "ثوب يمني مطرز" في طريقه إليك.', time: 'منذ 5 دقائق' },
    { id: 'notif-2', type: 'promo', title: 'عرض خاص لا يفوتك!', description: 'خصم 20% على جميع الحلويات من مطبخ أم عبدالله. استخدم كود: SWEET20', time: 'منذ 1 ساعة' },
    { id: 'notif-3', type: 'chat', title: 'رسالة جديدة من "بخور بنت عدن"', description: 'بخصوص استفسارك عن البخور العدني...', time: 'منذ 3 ساعات' },
    { id: 'notif-4', type: 'favorite', title: 'متوفر من جديد!', description: 'المنتج "شال يمني تقليدي" الذي في مفضلتك، متوفر الآن بكمية محدودة.', time: 'منذ يوم واحد' },
];

export const user: User = {
    name: 'محمود الحساني',
    email: 'pr.mahmoud.20@gmail.com',
    phone: '+967 775258830',
    image: '/1.png'
};
