import type { ImagePlaceholder } from "./placeholder-images";

export type Product = {
  id: string;
  name: string;
  seller: User;
  category: ProductCategory;
  price: number;
  description: string;
  image: ImagePlaceholder;
  location: string;
  stock: number;
};

export type ProductCategory = 'Vegetables' | 'Fruits' | 'Dairy & Eggs' | 'Bakery' | 'Meats' | 'Pantry';

export type User = {
  id: string;
  name: string;
  avatar: ImagePlaceholder;
  location: string;
};

export type Order = {
  id: string;
  productName: string;
  buyerName: string;
  quantity: number;
  total: number;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  orderDate: string;
  deliveryDate?: string;
};

export type Message = {
    id: string;
    sender: 'user' | 'seller';
    text: string;
    timestamp: string;
};

export type Conversation = {
    id: string;
    user: User;
    messages: Message[];
    lastMessage: string;
    lastMessageTimestamp: string;
    unreadCount: number;
};

export type FaqItem = {
  question: string;
  answer: string;
};
