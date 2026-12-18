export interface Product {
  id: string;
  brand: string;
  model: string;
  name: string;
  ram: string;
  storage: string;
  color: string;
  display: string;
  processor: string;
  camera: string;
  battery: string;
  os: string;
  warranty: string;
  stock: number;
  regularPrice: number;
  promoPrice: number;
  isFeatured: boolean;
  isNew: boolean;
  isBestSeller: boolean;
  isPromo: boolean;
  views: number;
  image: string;
}

export interface BrandInfo {
  name: string;
  label: string;
  icon: string;
}

export interface CartItem {
  id: string;
  qty: number;
}

export type SortOption = 'recommended' | 'price-asc' | 'price-desc' | 'bestseller';

export type PaymentMethod = 'cod' | 'bank_transfer' | 'lao_qr';

export interface OrderItem {
  productId: string;
  model: string;
  name: string;
  unitPrice: number;
  qty: number;
  image: string;
}

export interface Order {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  phone: string;
  province: string;
  address: string;
  shippingCarrier: string;
  paymentMethod: PaymentMethod;
  subtotal: number;
  shippingFee: number;
  total: number;
  items: OrderItem[];
}

export interface UserProfile {
  name: string;
  phone: string;
  province: string;
}
