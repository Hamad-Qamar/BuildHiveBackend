export interface Product {
  id: string;
  title: string;
  author: string;
  price: number;
  originalPrice?: number;
  sales: number;
  rating: number;
  image: string;
  images?: string[]; // Array of images for gallery
  category: string;
  description?: string;
  specs?: Record<string, string>;
  stock?: number;
}

export interface Category {
  id: string;
  name: string;
  icon: React.ReactNode;
  count: number;
  color: string;
}

export interface CartItem extends Product {
  quantity: number;
  selectedColor?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  date: string;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered';
}
