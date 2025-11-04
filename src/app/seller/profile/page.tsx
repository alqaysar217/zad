'use client';

import { sellerProfile as staticProfile } from '@/lib/seller-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Pencil, Lock, LogOut, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { useAuth, useUser } from '@/firebase';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function SellerProfilePage() {
  const auth = useAuth();
  const { user } = useUser();
  const router = useRouter();
  const { toast } = useToast();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast({
        title: "تم تسجيل الخروج بنجاح",
      });
      router.push('/login');
    } catch (error) {
      toast({
        variant: "destructive",
        title: "حدث خطأ أثناء تسجيل الخروج",
        description: "الرجاء المحاولة مرة أخرى.",
      });
    }
  };

  const storeName = user?.displayName || staticProfile.storeName;

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex flex-col items-center text-center mb-8">
        <Avatar className="h-28 w-28 mb-4 border-4 border-card shadow-lg">
          <AvatarImage src={user?.photoURL || staticProfile.logo} alt={storeName} data-ai-hint="store logo" />
          <AvatarFallback className="text-4xl">{storeName.charAt(0)}</AvatarFallback>
        </Avatar>
        <h1 className="text-3xl font-bold font-headline">{storeName}</h1>
        <p className="text-muted-foreground max-w-md mx-auto">{staticProfile.description}</p>
        <div className="flex gap-4 text-muted-foreground mt-2 text-sm">
            <span>{user?.email || staticProfile.email}</span>
            <span>&bull;</span>
            <span>{user?.phoneNumber || staticProfile.phone}</span>
        </div>
      </div>

      <Card className="max-w-lg mx-auto">
        <CardContent className="p-4">
            <ul className="space-y-2">
                <ProfileLink icon={Pencil} text="تعديل معلومات المتجر" href="/seller/profile/edit" />
                <ProfileLink icon={Lock} text="تغيير كلمة المرور" href="#" />
                 <li className="!mt-4">
                    <Button variant="destructive" className="w-full justify-center text-lg h-14" onClick={handleLogout}>
                        <LogOut className="ml-2 h-6 w-6" />
                        <span>تسجيل الخروج</span>
                    </Button>
                </li>
            </ul>
        </CardContent>
      </Card>
    </div>
  );
}

function ProfileLink({ icon: Icon, text, href }: { icon: React.ElementType, text: string, href: string }) {
    return (
        <li>
            <Link href={href} passHref>
                <Button variant="ghost" className="w-full justify-between text-lg h-14">
                    <div className="flex items-center gap-4">
                        <Icon className="h-6 w-6 text-primary" />
                        <span>{text}</span>
                    </div>
                    <ChevronLeft className="h-5 w-5 text-muted-foreground" />
                </Button>
            </Link>
        </li>
    );
}
