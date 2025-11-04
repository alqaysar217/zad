'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Rating } from "@/components/rating";
import { sellerReviews } from "@/lib/seller-data";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { MessageSquare, Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

function ReviewCard({ review }: { review: (typeof sellerReviews)[0] }) {
    const { toast } = useToast();
    const [reply, setReply] = useState('');

    const handleReply = () => {
        if (!reply.trim()) {
            toast({
                title: "لا يمكن إرسال رد فارغ",
                variant: "destructive",
            });
            return;
        }
        toast({
            title: "تم إرسال الرد بنجاح",
            description: `تم إرسال ردك على تعليق ${review.userName}.`,
        });
        setReply('');
    };

    return (
        <Card className="overflow-hidden">
            <CardContent className="p-4 flex flex-col gap-4">
                <div className="flex gap-4">
                    <Avatar>
                        <AvatarImage src={review.userImage} alt={review.userName} data-ai-hint="user avatar" />
                        <AvatarFallback>{review.userName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <div className="flex items-center justify-between">
                            <p className="font-bold">{review.userName}</p>
                            <Rating rating={review.rating} size={16} />
                        </div>
                        <p className="text-muted-foreground mt-2">{review.comment}</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Textarea 
                        placeholder="اكتب ردك هنا..." 
                        className="flex-1" 
                        rows={1}
                        value={reply}
                        onChange={(e) => setReply(e.target.value)}
                    />
                    <Button 
                        className="bg-accent hover:bg-accent/90 text-accent-foreground"
                        onClick={handleReply}
                    >
                        <MessageSquare className="ml-2 h-4 w-4" />
                        رد
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}


export default function SellerReviewsPage() {
    const averageRating = (sellerReviews.reduce((acc, review) => acc + review.rating, 0) / sellerReviews.length).toFixed(1);

    return (
        <div className="container mx-auto px-4 py-6">
            <header className="mb-8">
                <h1 className="text-4xl font-extrabold font-headline text-primary">التعليقات والتقييمات</h1>
                <p className="text-muted-foreground mt-2">استمع لآراء عملائك وتفاعل معهم.</p>
            </header>

            <Card className="mb-8 shadow-lg">
                <CardHeader>
                    <CardTitle>نظرة عامة على التقييمات</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center justify-around text-center">
                    <div>
                        <p className="text-4xl font-bold text-accent">{averageRating}</p>
                        <Rating rating={parseFloat(averageRating)} size={24} />
                        <p className="text-sm text-muted-foreground mt-1">متوسط التقييم العام</p>
                    </div>
                    <div className="h-16 w-px bg-border"></div>
                    <div>
                        <p className="text-4xl font-bold text-primary">{sellerReviews.length}</p>
                        <p className="text-sm text-muted-foreground mt-1">إجمالي المراجعات</p>
                    </div>
                </CardContent>
            </Card>

            <div className="space-y-6">
                {sellerReviews.map(review => (
                   <ReviewCard key={review.id} review={review} />
                ))}
            </div>
        </div>
    );
}
