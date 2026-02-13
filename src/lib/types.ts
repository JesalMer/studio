export interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  reviewCount: number;
  category: string;
  image: {
    src: string;
    alt: string;
    hint: string;
  };
  images: {
    src: string;
    alt: string;
    hint: string;
  }[];
  description: string;
  details?: {
    sizes?: string[];
    colors?: string[];
  };
}

export interface Category {
  id: string;
  name: string;
  image: {
    src: string;
    alt: string;
    hint: string;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: {
    src: string;
    alt: string;
    hint: string;
  };
}

export interface CartItem extends Product {
  quantity: number;
}

export type OrderStatus = "Ordered" | "Packed" | "Shipped" | "Out for delivery" | "Delivered";

export interface Order {
  id: string;
  date: string;
  status: OrderStatus;
  items: CartItem[];
  total: number;
  shippingAddress: string;
  paymentMethod: 'COD' | 'UPI' | 'Card';
}
