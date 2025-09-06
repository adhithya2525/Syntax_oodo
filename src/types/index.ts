export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
  location?: string;
  joinedDate: Date;
  stats?: {
    totalSales: number;
    totalListings: number;
    averageRating: number;
  };
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  condition: 'New' | 'Like New' | 'Good' | 'Fair' | 'Poor';
  seller: User;
  location?: string;
  listedDate: Date;
  isEcoFriendly: boolean;
  ecoAttributes?: string[];
  status: 'Active' | 'Sold' | 'Pending' | 'Inactive';
  tags?: string[];
  reviews?: Review[];
}

export interface Review {
  id: string;
  author: User;
  rating: number;
  comment: string;
  date: Date;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  buyer: User;
  totalAmount: number;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  shippingAddress: Address;
  orderDate: Date;
  paymentMethod: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface ProductFormData {
  title: string;
  description: string;
  price: number;
  images: File[];
  category: string;
  condition: 'New' | 'Like New' | 'Good' | 'Fair' | 'Poor';
  location?: string;
  isEcoFriendly: boolean;
  ecoAttributes?: string[];
  tags?: string[];
}

export interface AuthFormData {
  email: string;
  password: string;
  name?: string;
}

export interface FilterOptions {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  condition?: string[];
  isEcoFriendly?: boolean;
  location?: string;
  sortBy?: 'price-asc' | 'price-desc' | 'newest' | 'popular';
}
