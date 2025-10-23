import type { User, Product, Order, Conversation, Message, FaqItem, ProductCategory } from './types';
import { getPlaceholderImage } from './placeholder-images';

export const users: User[] = [
  { id: 'u1', name: 'Green Valley Farms', avatar: getPlaceholderImage('user-1'), location: 'Willow Creek, CA' },
  { id: 'u2', name: 'Sunrise Dairy', avatar: getPlaceholderImage('user-2'), location: 'Sunnyvale, TX' },
  { id: 'u3', name: 'The Bread Basket', avatar: getPlaceholderImage('user-3'), location: 'Maplewood, VT' },
  { id: 'u4', name: 'Cathy\'s Corner', avatar: getPlaceholderImage('user-4'), location: 'Oakdale, OR' },
];

export const productCategories: ProductCategory[] = ['Vegetables', 'Fruits', 'Dairy & Eggs', 'Bakery', 'Meats', 'Pantry'];

export const products: Product[] = [
  { id: 'p1', name: 'Organic Heirloom Tomatoes', seller: users[0], category: 'Vegetables', price: 4.99, description: 'Fresh, juicy heirloom tomatoes grown with organic practices.', image: getPlaceholderImage('prod-1'), location: 'Willow Creek, CA', stock: 50 },
  { id: 'p2', name: 'Pasture-Raised Eggs', seller: users[1], category: 'Dairy & Eggs', price: 6.00, description: 'A dozen large brown eggs from pasture-raised hens.', image: getPlaceholderImage('prod-2'), location: 'Sunnyvale, TX', stock: 30 },
  { id: 'p3', name: 'Artisanal Sourdough Loaf', seller: users[2], category: 'Bakery', price: 7.50, description: 'A crusty, tangy sourdough loaf, baked fresh daily.', image: getPlaceholderImage('prod-3'), location: 'Maplewood, VT', stock: 25 },
  { id: 'p4', name: 'Wildflower Honey', seller: users[0], category: 'Pantry', price: 12.00, description: '16oz jar of raw, unfiltered wildflower honey.', image: getPlaceholderImage('prod-4'), location: 'Willow Creek, CA', stock: 40 },
  { id: 'p5', name: 'Fresh Blueberries', seller: users[3], category: 'Fruits', price: 5.50, description: 'A pint of sweet, plump blueberries, picked at peak ripeness.', image: getPlaceholderImage('prod-5'), location: 'Oakdale, OR', stock: 60 },
  { id: 'p6', 'name': 'Aged Farmhouse Cheddar', seller: users[1], category: 'Dairy & Eggs', price: 9.75, description: 'An 8oz block of sharp, nutty-flavored cheddar, aged for 12 months.', image: getPlaceholderImage('prod-6'), location: 'Sunnyvale, TX', stock: 20 },
  { id: 'p7', 'name': 'Grass-Fed Ground Beef', seller: users[0], category: 'Meats', price: 10.25, description: '1lb of lean, grass-fed ground beef.', image: getPlaceholderImage('prod-7'), location: 'Willow Creek, CA', stock: 15 },
  { id: 'p8', 'name': 'Fair Trade Coffee Beans', seller: users[3], category: 'Pantry', price: 15.00, description: '12oz bag of whole bean, medium roast coffee from a single origin.', image: getPlaceholderImage('prod-8'), location: 'Oakdale, OR', stock: 35 },
];

export const orders: Order[] = [
  { id: 'o1', productName: 'Organic Heirloom Tomatoes', buyerName: 'Alice Johnson', quantity: 2, total: 9.98, status: 'Delivered', orderDate: '2023-10-26', deliveryDate: '2023-10-27' },
  { id: 'o2', productName: 'Artisanal Sourdough Loaf', buyerName: 'Bob Williams', quantity: 1, total: 7.50, status: 'Shipped', orderDate: '2023-10-28' },
  { id: 'o3', productName: 'Pasture-Raised Eggs', buyerName: 'Charlie Brown', quantity: 2, total: 12.00, status: 'Processing', orderDate: '2023-10-29' },
  { id: 'o4', productName: 'Wildflower Honey', buyerName: 'Diana Prince', quantity: 1, total: 12.00, status: 'Pending', orderDate: '2023-10-30' },
  { id: 'o5', productName: 'Fresh Blueberries', buyerName: 'Ethan Hunt', quantity: 3, total: 16.50, status: 'Cancelled', orderDate: '2023-10-25' },
];

const conversationMessages: Message[] = [
    { id: 'm1', sender: 'user', text: 'Hi! I was wondering if the tomatoes are certified organic?', timestamp: '10:30 AM' },
    { id: 'm2', sender: 'seller', text: 'Hello! While we follow all organic practices, we are not officially certified yet. It\'s a long process!', timestamp: '10:32 AM' },
    { id: 'm3', sender: 'user', text: 'That\'s understandable. Thanks for the quick reply!', timestamp: '10:33 AM' },
];

export const conversations: Conversation[] = [
  { 
    id: 'c1', 
    user: users[0], 
    messages: conversationMessages,
    lastMessage: 'That\'s understandable. Thanks for the quick reply!',
    lastMessageTimestamp: '10:33 AM',
    unreadCount: 0,
  },
  { 
    id: 'c2', 
    user: users[1], 
    messages: [{ id: 'm4', sender: 'user', text: 'Can I place a bulk order for eggs?', timestamp: 'Yesterday' }],
    lastMessage: 'Can I place a bulk order for eggs?',
    lastMessageTimestamp: 'Yesterday',
    unreadCount: 1,
  },
  { 
    id: 'c3', 
    user: users[2], 
    messages: [{ id: 'm5', sender: 'seller', text: 'Your bread order is ready for pickup.', timestamp: '2 days ago' }],
    lastMessage: 'Your bread order is ready for pickup.',
    lastMessageTimestamp: '2 days ago',
    unreadCount: 0,
  },
];

export const faqs: FaqItem[] = [
    {
        question: 'How does ordering work?',
        answer: 'Simply browse products, add items to your cart, and proceed to checkout. The seller will be notified and will coordinate delivery with you.',
    },
    {
        question: 'What are the delivery options?',
        answer: 'Delivery options vary by seller. Some may offer local pickup, while others provide delivery services. You can communicate with the seller directly via live chat to arrange details.',
    },
    {
        question: 'How are payments handled?',
        answer: 'Payments are processed securely through our platform. We accept all major credit cards. Funds are held until the order is confirmed as delivered.',
    },
    {
        question: 'Can I sell my own products?',
        answer: 'Absolutely! We encourage local producers to join our community. You can sign up as a seller from your dashboard and start listing your products right away.',
    },
];
