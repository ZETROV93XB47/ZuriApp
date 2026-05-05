import { Product, ProductSize } from './product';

export interface CartItem {
  id: string;
  product: Product;
  size: ProductSize;
  color: string;
  quantity: number;
}

export type OrderStatus = 'ORDERED' | 'PREPARED' | 'SHIPPED' | 'DELIVERED';

export interface OrderItem {
  productId: string;
  productName: string;
  image: string;
  size: ProductSize;
  color: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  number: string; // ZURY12345
  status: OrderStatus;
  items: OrderItem[];
  total: number;
  shippingAddress: string;
  estimatedDelivery: string; // ISO
  placedAt: string; // ISO
}

export interface Address {
  id: string;
  label: string; // Home, Office
  fullName: string;
  street: string;
  city: string;
  zipCode: string;
  country: string;
  isDefault?: boolean;
}

export type PaymentBrand = 'visa' | 'mastercard' | 'apple-pay' | 'paypal';

export interface PaymentMethod {
  id: string;
  brand: PaymentBrand;
  label: string;
  last4?: string;
  isDefault?: boolean;
}
