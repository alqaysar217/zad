'use client';

import { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/logo';
import { User, Mail, Phone, Lock, Store, FileText, MapPin, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useAuth } from '@/firebase';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

const customerSchema = z.object({
  fullName: z.string().min(3, { message: "الاسم يجب أن يكون 3 أحرف على الأقل." }),
  email: z.string().email({ message: "الرجاء إدخال بريد إلكتروني صحيح." }),
  phone: z.string().min(9, { message: "الرجاء إدخال رقم هاتف صحيح." }),
  password: z.string().min(6, { message: "كلمة المرور يجب أن تكون 6 أحرف على الأقل." }),
  confirmPassword: z.string()
}).refine(data => data.password === data.confirmPassword, {
  message: "كلمتا المرور غير متطابقتين.",
  path: ["confirmPassword"],
});

const sellerSchema = z.object({
  storeName: z.string().min(2, { message: "اسم المتجر مطلوب." }),
  ownerName: z.string().min(3, { message: "اسم المالك مطلوب." }),
  phone: z.string().min(9, { message: "رقم الهاتف مطلوب." }),
  email: z.string().email({ message: "البريد الإلكتروني مطلوب." }),
  description: z.string().min(10, { message: "الوصف مطلوب." }),
  city: z.string().min(2, { message: "المدينة مطلوبة." }),
  logo: z.any().optional(),
  password: z.string().min(6, { message: "كلمة المرور يجب أن تكون 6 أحرف على الأقل." }),
  confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
  message: "كلمتا المرور غير متطابقتين.",
  path: ["confirmPassword"],
});

const CustomerForm = () => (
  <div className="grid gap-4 mt-4">
    <FormField name="fullName" render={({ field }) => (
      <FormItem>
        <div className="relative">
            <User className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <FormControl>
                <Input placeholder="الاسم الكامل" required className="pr-10" {...field} />
            </FormControl>
        </div>
        <FormMessage />
      </FormItem>
    )} />
    <FormField name="email" render={({ field }) => (
      <FormItem>
         <div className="relative">
            <Mail className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <FormControl>
                <Input type="email" placeholder="البريد الإلكتروني" required className="pr-10" {...field} />
            </FormControl>
        </div>
        <FormMessage />
      </FormItem>
    )} />
    <FormField name="phone" render={({ field }) => (
        <FormItem>
            <div className="relative">
                <Phone className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <FormControl>
                    <Input type="tel" placeholder="رقم الهاتف" required className="pr-10" {...field} />
                </FormControl>
            </div>
            <FormMessage />
        </FormItem>
    )} />
    <FormField name="password" render={({ field }) => (
        <FormItem>
            <div className="relative">
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <FormControl>
                    <Input type="password" placeholder="كلمة المرور" required className="pr-10" {...field} />
                </FormControl>
            </div>
            <FormMessage />
        </FormItem>
    )} />
    <FormField name="confirmPassword" render={({ field }) => (
        <FormItem>
             <div className="relative">
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <FormControl>
                    <Input type="password" placeholder="تأكيد كلمة المرور" required className="pr-10" {...field} />
                </FormControl>
            </div>
            <FormMessage />
        </FormItem>
    )} />
  </div>
);

const SellerForm = () => (
  <div className="grid gap-4 mt-4">
    <FormField name="storeName" render={({ field }) => (
        <FormItem>
            <div className="relative">
                <Store className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <FormControl><Input placeholder="اسم المتجر أو الأسرة" required className="pr-10" {...field} /></FormControl>
            </div>
            <FormMessage />
        </FormItem>
    )} />
     <FormField name="ownerName" render={({ field }) => (
        <FormItem>
            <div className="relative">
                <User className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <FormControl><Input placeholder="اسم المالك الكامل" required className="pr-10" {...field} /></FormControl>
            </div>
            <FormMessage />
        </FormItem>
    )} />
    <FormField name="phone" render={({ field }) => (
        <FormItem>
            <div className="relative">
                <Phone className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <FormControl><Input type="tel" placeholder="رقم الهاتف" required className="pr-10" {...field} /></FormControl>
            </div>
            <FormMessage />
        </FormItem>
    )} />
    <FormField name="email" render={({ field }) => (
        <FormItem>
            <div className="relative">
                <Mail className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <FormControl><Input type="email" placeholder="البريد الإلكتروني" required className="pr-10" {...field} /></FormControl>
            </div>
            <FormMessage />
        </FormItem>
    )} />
    <FormField name="description" render={({ field }) => (
        <FormItem>
            <div className="relative">
                <FileText className="absolute right-3 top-4 h-5 w-5 text-muted-foreground" />
                <FormControl><Textarea placeholder="وصف قصير عن النشاط" required className="pr-10" {...field} /></FormControl>
            </div>
            <FormMessage />
        </FormItem>
    )} />
    <FormField name="city" render={({ field }) => (
        <FormItem>
             <div className="relative">
                <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <FormControl><Input placeholder="المنطقة / المدينة" required className="pr-10" {...field} /></FormControl>
            </div>
            <FormMessage />
        </FormItem>
    )} />
    <FormField name="logo" render={({ field }) => (
        <FormItem>
            <Label htmlFor="logo-upload" className="flex items-center gap-3 border rounded-lg p-3 cursor-pointer hover:bg-muted">
                <ImageIcon className="h-6 w-6 text-muted-foreground" />
                <span className="text-muted-foreground">تحميل صورة الشعار (Logo)</span>
            </Label>
            <FormControl><Input id="logo-upload" type="file" required className="sr-only" accept="image/*" /></FormControl>
            <FormMessage />
        </FormItem>
    )} />
     <FormField name="password" render={({ field }) => (
        <FormItem>
            <div className="relative">
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <FormControl><Input type="password" placeholder="كلمة المرور" required className="pr-10" {...field} /></FormControl>
            </div>
            <FormMessage />
        </FormItem>
    )} />
    <FormField name="confirmPassword" render={({ field }) => (
        <FormItem>
            <div className="relative">
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <FormControl><Input type="password" placeholder="تأكيد كلمة المرور" required className="pr-10" {...field} /></FormControl>
            </div>
            <FormMessage />
        </FormItem>
    )} />
  </div>
);


export default function SignupPage() {
    const [accountType, setAccountType] = useState('customer');
    const [isLoading, setIsLoading] = useState(false);
    const auth = useAuth();
    const router = useRouter();
    const { toast } = useToast();

    const customerForm = useForm<z.infer<typeof customerSchema>>({
        resolver: zodResolver(customerSchema),
        defaultValues: { fullName: "", email: "", phone: "", password: "", confirmPassword: "" }
    });

    const sellerForm = useForm<z.infer<typeof sellerSchema>>({
        resolver: zodResolver(sellerSchema),
        defaultValues: { storeName: "", ownerName: "", phone: "", email: "", description: "", city: "", password: "", confirmPassword: "" }
    });

    const handleSignup = async (values: any) => {
        setIsLoading(true);
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, values.email, values.password);
            const user = userCredential.user;
            
            const displayName = accountType === 'customer' ? values.fullName : values.storeName;
            await updateProfile(user, { displayName });

            toast({
                title: "تم إنشاء الحساب بنجاح!",
                description: "مرحباً بك في زاد.",
            });

            if (accountType === 'customer') {
                router.push('/');
            } else {
                router.push('/seller');
            }
        } catch (error: any) {
            toast({
                variant: "destructive",
                title: "حدث خطأ أثناء إنشاء الحساب",
                description: error.message === 'Firebase: Error (auth/email-already-in-use).' 
                    ? 'هذا البريد الإلكتروني مستخدم بالفعل.'
                    : 'الرجاء المحاولة مرة أخرى.',
            });
            console.error("Signup error:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card className="w-full max-w-lg shadow-2xl">
            <CardHeader className="text-center">
                <div className="mx-auto mb-4">
                    <Logo className="h-12 w-12" />
                </div>
                <CardTitle className="text-3xl font-headline font-bold">
                    إنشاء حساب جديد
                </CardTitle>
                <CardDescription>
                    انضم إلى عالم زاد واكتشف منتجات فريدة أو ابدأ البيع
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="customer" value={accountType} onValueChange={setAccountType} className="w-full">
                    <TabsList className="grid w-full grid-cols-2 h-12">
                        <TabsTrigger value="customer" className="text-base">
                            <User className="ml-2 h-5 w-5" />
                            أنا زبون
                        </TabsTrigger>
                        <TabsTrigger value="seller" className="text-base">
                            <Store className="ml-2 h-5 w-5" />
                            أنا أسرة منتجة
                        </TabsTrigger>
                    </TabsList>
                    <TabsContent value="customer">
                        <FormProvider {...customerForm}>
                            <form onSubmit={customerForm.handleSubmit(handleSignup)}>
                                <CustomerForm />
                                <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground text-lg h-12 mt-4" disabled={isLoading}>
                                    {isLoading ? "جاري الإنشاء..." : "إنشاء حساب"}
                                </Button>
                            </form>
                        </FormProvider>
                    </TabsContent>
                    <TabsContent value="seller">
                        <FormProvider {...sellerForm}>
                            <form onSubmit={sellerForm.handleSubmit(handleSignup)}>
                                <SellerForm />
                                <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground text-lg h-12 mt-4" disabled={isLoading}>
                                    {isLoading ? "جاري الإنشاء..." : "إنشاء حساب"}
                                </Button>
                            </form>
                        </FormProvider>
                    </TabsContent>
                </Tabs>
            </CardContent>
            <CardFooter>
                <div className="text-center text-sm w-full">
                    لديك حساب بالفعل؟{' '}
                    <Link href="/login" className="underline text-primary hover:text-accent font-bold">
                        تسجيل الدخول
                    </Link>
                </div>
            </CardFooter>
        </Card>
    );
}
