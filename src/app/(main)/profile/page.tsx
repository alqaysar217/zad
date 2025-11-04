'use client';

import { user as staticUser } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Pencil, Lock, LogOut, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { useAuth, useUser } from '@/firebase';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function ProfilePage() {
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

  const displayName = user?.displayName || staticUser.name;
  const displayEmail = user?.email || staticUser.email;

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex flex-col items-center text-center mb-8">
        <Avatar className="h-28 w-28 mb-4 border-4 border-card shadow-lg">
          <AvatarImage src={user?.photoURL || staticUser.image} alt={displayName} data-ai-hint="user portrait" />
          <AvatarFallback className="text-4xl">{displayName.charAt(0)}</AvatarFallback>
        </Avatar>
        <h1 className="text-3xl font-bold font-headline">{displayName}</h1>
        <p className="text-muted-foreground">{displayEmail}</p>
        <p className="text-muted-foreground">{user?.phoneNumber || staticUser.phone}</p>
      </div>

      <Card className="max-w-lg mx-auto">
        <CardContent className="p-4">
            <ul className="space-y-2">
                <ProfileLink icon={Pencil} text="تعديل المعلومات الشخصية" href="/profile/edit" />
                <ProfileLink icon={Lock} text="تغيير كلمة المرور" href="/profile/change-password" />
                 <li className="!mt-4">
                    <Button variant="destructive" className="w-full justify-between text-lg h-14" onClick={handleLogout}>
                        <div className="flex items-center gap-4">
                            <LogOut className="h-6 w-6" />
                            <span>تسجيل الخروج</span>
                        </div>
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
