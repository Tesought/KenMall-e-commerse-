import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Electronics', icon: 'Smartphone' },
  { id: '2', name: 'Fashion', icon: 'Shirt' },
  { id: '3', name: 'Home & Kitchen', icon: 'Utensils' },
  { id: '4', name: 'Beauty & Health', icon: 'Sparkles' },
  { id: '5', name: 'Toys & Kids', icon: 'Gamepad2' },
  { id: '6', name: 'Sports', icon: 'Trophy' },
  { id: '7', name: 'Automotive', icon: 'Car' },
  { id: '8', name: 'Groceries', icon: 'ShoppingBasket' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'KenMall Pro Smartphone X',
    price: 45000,
    originalPrice: 55000,
    discount: 18,
    rating: 4.8,
    reviews: 1250,
    image: 'https://picsum.photos/seed/smartphone1/400/400',
    category: 'Electronics',
    description: 'The latest pro smartphone with 5G connectivity, 256GB storage, and an amazing camera system.',
    isFlashSale: true,
    soldCount: 850
  },
  {
    id: 'p2',
    name: 'Wireless Noise Cancelling Headphones',
    price: 12000,
    originalPrice: 15000,
    discount: 20,
    rating: 4.5,
    reviews: 840,
    image: 'https://picsum.photos/seed/headphone1/400/400',
    category: 'Electronics',
    description: 'High-quality wireless headphones with active noise cancellation and 30-hour battery life.',
    isFlashSale: true,
    soldCount: 320
  },
  {
    id: 'p3',
    name: 'Men\'s Casual Cotton Shirt',
    price: 1500,
    originalPrice: 2000,
    discount: 25,
    rating: 4.2,
    reviews: 450,
    image: 'https://picsum.photos/seed/shirt1/400/400',
    category: 'Fashion',
    description: 'Breathable cotton shirt perfect for casual outings and semi-formal events.',
    soldCount: 1200
  },
  {
    id: 'p4',
    name: 'Designer Women\'s Handbag',
    price: 5500,
    originalPrice: 8000,
    discount: 31,
    rating: 4.7,
    reviews: 620,
    image: 'https://picsum.photos/seed/handbag1/400/400',
    category: 'Fashion',
    description: 'Elegant designer handbag made from premium synthetic leather.',
    soldCount: 450
  },
  {
    id: 'p5',
    name: 'Smart Kitchen Blender',
    price: 8500,
    originalPrice: 10000,
    discount: 15,
    rating: 4.6,
    reviews: 310,
    image: 'https://picsum.photos/seed/blender1/400/400',
    category: 'Home & Kitchen',
    description: 'Powerful blender with multiple speed settings and a durable glass jar.',
    isFlashSale: true,
    soldCount: 150
  },
  {
    id: 'p6',
    name: 'Ultra Soft Bedding Set',
    price: 3500,
    originalPrice: 4500,
    discount: 22,
    rating: 4.4,
    reviews: 280,
    image: 'https://picsum.photos/seed/bedding1/400/400',
    category: 'Home & Kitchen',
    description: 'Queen-sized bedding set made from high-quality microfiber for ultimate comfort.',
    soldCount: 600
  },
  {
    id: 'p7',
    name: 'Luminous Face Serum',
    price: 1800,
    originalPrice: 2400,
    discount: 25,
    rating: 4.9,
    reviews: 1100,
    image: 'https://picsum.photos/seed/serum1/400/400',
    category: 'Beauty & Health',
    description: 'Hydrating face serum that provides a natural glow and helps reduce fine lines.',
    soldCount: 2000
  },
  {
    id: 'p8',
    name: 'Pro Yoga Mat',
    price: 2500,
    originalPrice: 3000,
    discount: 16,
    rating: 4.3,
    reviews: 190,
    image: 'https://picsum.photos/seed/yogamat1/400/400',
    category: 'Sports',
    description: 'Eco-friendly non-slip yoga mat with extra cushioning for better joint protection.',
    soldCount: 340
  }
];
