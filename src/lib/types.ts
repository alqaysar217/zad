import type { LucideIcon } from 'lucide-react';

export type Product = {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  reviewCount: number;
  producer: {
    id: string;
    name: string;
    image: string;
  };
};

export type Category = {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
};

export type Review = {
  id: string;
  userName: string;
  userImage: string;
  rating: number;
  comment: string;
};

export type Order = {
  id: string;
  product: Pick<Product, 'id' | 'name' | 'image' | 'price'>;
  status: 'pending' | 'completed' | 'cancelled';
  date: string;
  quantity: number;
  total: number;
  orderNumber: string;
};

export type Notification = {
  id: string;
  type: 'order' | 'chat' | 'favorite' | 'promo' | 'review' | 'stock' | 'system';
  title: string;
  description: string;
  time: string;
};

export type User = {
  name: string;
  email: string;
  phone: string;
  image: string;
};
