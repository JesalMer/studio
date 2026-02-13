import type { Category, Product, Testimonial, CartItem, Order } from './types';

export const categories: Category[] = [
  { id: 'electronics', name: 'Electronics', image: { src: 'https://picsum.photos/seed/cat1/400/400', alt: 'A collection of modern electronic gadgets', hint: 'gadgets technology' } },
  { id: 'fashion', name: 'Fashion', image: { src: 'https://picsum.photos/seed/cat2/400/400', alt: 'Stylish apparel and accessories', hint: 'clothing style' } },
  { id: 'shoes', name: 'Shoes', image: { src: 'https://picsum.photos/seed/cat3/400/400', alt: 'A variety of trendy footwear', hint: 'sneakers shoes' } },
  { id: 'home', name: 'Home', image: { src: 'https://picsum.photos/seed/cat4/400/400', alt: 'Modern and cozy home decor items', hint: 'interior design' } },
  { id: 'beauty', name: 'Beauty', image: { src: 'https://picsum.photos/seed/cat5/400/400', alt: 'A set of cosmetic products', hint: 'cosmetics makeup' } },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Noise-Cancelling Headphones',
    price: 249.99,
    rating: 4.8,
    reviewCount: 1250,
    category: 'electronics',
    image: { src: 'https://picsum.photos/seed/prod1/600/600', alt: 'Sleek black wireless headphones', hint: 'headphones audio' },
    images: [
      { src: 'https://picsum.photos/seed/prod1a/600/600', alt: 'Headphones side view', hint: 'headphones audio' },
      { src: 'https://picsum.photos/seed/prod1b/600/600', alt: 'Headphones on a stand', hint: 'headphones product' },
      { src: 'https://picsum.photos/seed/prod1c/600/600', alt: 'Headphones folded in case', hint: 'headphones travel' },
    ],
    description: 'Immerse yourself in music with these state-of-the-art noise-cancelling headphones. Long-lasting battery and crystal clear audio quality.',
    details: { colors: ['Black', 'White', 'Blue'] }
  },
  {
    id: '2',
    name: 'Smartwatch Series 7',
    price: 399.00,
    rating: 4.9,
    reviewCount: 2340,
    category: 'electronics',
    image: { src: 'https://picsum.photos/seed/prod2/600/600', alt: 'A modern smartwatch with a colorful display', hint: 'smartwatch tech' },
    images: [
        { src: 'https://picsum.photos/seed/prod2a/600/600', alt: 'Smartwatch showing fitness tracking', hint: 'smartwatch fitness' },
        { src: 'https://picsum.photos/seed/prod2b/600/600', alt: 'Close-up of the smartwatch screen', hint: 'smartwatch screen' },
    ],
    description: 'Stay connected and track your fitness goals with the latest smartwatch. Features a vibrant always-on display and a durable design.',
    details: { colors: ['Midnight', 'Starlight', 'Green'] }
  },
  {
    id: '3',
    name: 'Classic Denim Jacket',
    price: 89.99,
    rating: 4.6,
    reviewCount: 890,
    category: 'fashion',
    image: { src: 'https://picsum.photos/seed/prod3/600/600', alt: 'A classic blue denim jacket', hint: 'denim jacket' },
    images: [
        { src: 'https://picsum.photos/seed/prod3a/600/600', alt: 'Denim jacket on a model', hint: 'fashion style' },
        { src: 'https://picsum.photos/seed/prod3b/600/600', alt: 'Close-up of denim fabric', hint: 'denim texture' },
    ],
    description: 'A timeless denim jacket that completes any casual outfit. Made from high-quality, durable denim for a comfortable fit.',
    details: { sizes: ['S', 'M', 'L', 'XL'] }
  },
  {
    id: '4',
    name: 'Leather Crossbody Bag',
    price: 120.50,
    rating: 4.7,
    reviewCount: 654,
    category: 'fashion',
    image: { src: 'https://picsum.photos/seed/prod4/600/600', alt: 'A stylish brown leather crossbody bag', hint: 'leather bag' },
    images: [
        { src: 'https://picsum.photos/seed/prod4a/600/600', alt: 'Bag with contents', hint: 'handbag accessories' },
        { src: 'https://picsum.photos/seed/prod4b/600/600', alt: 'Detail of the bag strap', hint: 'leather detail' },
    ],
    description: 'Elegant and practical, this genuine leather crossbody bag is perfect for everyday use. Features multiple compartments for organization.',
    details: { colors: ['Brown', 'Black'] }
  },
  {
    id: '5',
    name: 'Running Shoes X-Pro',
    price: 150.00,
    rating: 4.8,
    reviewCount: 1500,
    category: 'shoes',
    image: { src: 'https://picsum.photos/seed/prod5/600/600', alt: 'A pair of lightweight running shoes', hint: 'running shoes' },
    images: [
        { src: 'https://picsum.photos/seed/prod5a/600/600', alt: 'Sole of the running shoe', hint: 'sneaker sole' },
        { src: 'https://picsum.photos/seed/prod5b/600/600', alt: 'Person tying the running shoes', hint: 'running lifestyle' },
    ],
    description: 'Achieve your personal best with these lightweight and responsive running shoes. Engineered for comfort and performance on any terrain.',
    details: { sizes: ['8', '9', '10', '11', '12'], colors: ['Red/Black', 'Blue/White'] }
  },
  {
    id: '6',
    name: 'Minimalist Desk Lamp',
    price: 59.99,
    rating: 4.5,
    reviewCount: 430,
    category: 'home',
    image: { src: 'https://picsum.photos/seed/prod6/600/600', alt: 'A minimalist LED desk lamp on a wooden desk', hint: 'desk lamp' },
    images: [
        { src: 'https://picsum.photos/seed/prod6a/600/600', alt: 'Lamp illuminating a book', hint: 'reading light' },
        { src: 'https://picsum.photos/seed/prod6b/600/600', alt: 'Adjustable arm of the lamp', hint: 'lamp design' },
    ],
    description: 'Brighten your workspace with this sleek, modern LED desk lamp. Features adjustable brightness levels and a minimalist design.',
    details: { colors: ['White', 'Black'] }
  },
  {
    id: '7',
    name: 'Organic Hydrating Serum',
    price: 45.00,
    rating: 4.9,
    reviewCount: 980,
    category: 'beauty',
    image: { src: 'https://picsum.photos/seed/prod7/600/600', alt: 'A bottle of hydrating face serum', hint: 'skincare serum' },
    images: [
        { src: 'https://picsum.photos/seed/prod7a/600/600', alt: 'Serum dropper with a drop of liquid', hint: 'skincare drop' },
        { src: 'https://picsum.photos/seed/prod7b/600/600', alt: 'Serum bottle in a natural setting', hint: 'organic beauty' },
    ],
    description: 'Rejuvenate your skin with our best-selling organic hydrating serum. Formulated with natural ingredients to lock in moisture.',
  },
  {
    id: '8',
    name: 'Comfort-Fit Ankle Boots',
    price: 180.00,
    rating: 4.7,
    reviewCount: 782,
    category: 'shoes',
    image: { src: 'https://picsum.photos/seed/prod8/600/600', alt: 'A pair of stylish black ankle boots', hint: 'ankle boots' },
    images: [
        { src: 'https://picsum.photos/seed/prod8a/600/600', alt: 'Boots on a model walking', hint: 'fashion shoes' },
        { src: 'https://picsum.photos/seed/prod8b/600/600', alt: 'Close-up of the boot material', hint: 'leather texture' },
    ],
    description: 'Step out in style and comfort with these versatile ankle boots. Perfect for any season, they pair well with jeans or dresses.',
    details: { sizes: ['6', '7', '8', '9'], colors: ['Black', 'Tan'] }
  },
  {
    id: '9',
    name: 'Smart Coffee Maker',
    price: 129.99,
    rating: 4.6,
    reviewCount: 560,
    category: 'home',
    image: { src: 'https://picsum.photos/seed/prod9/600/600', alt: 'A smart coffee maker brewing coffee', hint: 'coffee maker' },
    images: [
      { src: 'https://picsum.photos/seed/prod9a/600/600', alt: 'Coffee maker with a smartphone', hint: 'smart home' },
      { src: 'https://picsum.photos/seed/prod9b/600/600', alt: 'Freshly brewed coffee in a cup', hint: 'morning coffee' },
    ],
    description: 'Start your day with the perfect cup of coffee. This smart coffee maker can be controlled from your phone, so your brew is ready when you are.',
    details: { colors: ['Stainless Steel', 'Black'] }
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah J.',
    role: 'Verified Customer',
    quote: 'The quality of the products is amazing, and the delivery was incredibly fast. I couldn\'t be happier with my purchase!',
    avatar: { src: 'https://picsum.photos/seed/avatar1/100/100', alt: 'Avatar of Sarah J.', hint: 'woman portrait' }
  },
  {
    id: '2',
    name: 'Michael B.',
    role: 'Verified Customer',
    quote: 'Apex Commerce has become my go-to for all my tech needs. The website is easy to navigate and the customer service is top-notch.',
    avatar: { src: 'https://picsum.photos/seed/avatar2/100/100', alt: 'Avatar of Michael B.', hint: 'man portrait' }
  },
  {
    id: '3',
    name: 'Emily L.',
    role: 'Verified Customer',
    quote: 'I love the fashion collection! The items are trendy, affordable, and the sizing is always accurate. Highly recommended!',
    avatar: { src: 'https://picsum.photos/seed/avatar3/100/100', alt: 'Avatar of Emily L.', hint: 'woman smiling' }
  },
    {
    id: '4',
    name: 'David R.',
    role: 'Verified Customer',
    quote: 'Shopping here is always a breeze. The checkout process is simple and secure, and I always feel confident in my purchases.',
    avatar: { src: 'https://picsum.photos/seed/avatar4/100/100', alt: 'Avatar of David R.', hint: 'man profile' }
  },
];


export const cartItems: CartItem[] = [
  { ...products[0], quantity: 1 },
  { ...products[2], quantity: 1 },
  { ...products[4], quantity: 2 },
];

export const orders: Order[] = [
    {
        id: 'ORD123456',
        date: '2024-05-15',
        status: 'Delivered',
        items: [
            {...products[1], quantity: 1},
        ],
        total: 399.00,
        shippingAddress: '123 Tech Lane, Silicon Valley, CA 94043',
        paymentMethod: 'Card'
    },
    {
        id: 'ORD123457',
        date: '2024-07-20',
        status: 'Shipped',
        items: [
            {...products[3], quantity: 1},
            {...products[6], quantity: 1},
        ],
        total: 165.50,
        shippingAddress: '456 Style Ave, Fashion City, NY 10001',
        paymentMethod: 'UPI'
    }
];
