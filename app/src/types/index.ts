export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  description: string;
  image_url: string;
  stock: number;
  featured: boolean;
  type?: string;
  created_at?: string;
}

export interface Order {
  id: string;
  customer_name: string;
  phone: string;
  product_id: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  created_at?: string;
  product?: Product;
}

export interface RepairRequest {
  id: string;
  name: string;
  phone: string;
  issue: string;
  watch_brand: string;
  status: 'pending' | 'in_progress' | 'completed';
  created_at?: string;
}

export interface User {
  id: string;
  email: string;
  role: 'admin' | 'customer';
}

export interface NavItem {
  label: string;
  href: string;
}

export interface FilterOptions {
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  type?: string;
}
