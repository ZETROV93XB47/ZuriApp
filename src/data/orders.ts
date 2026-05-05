import { Order, Address, PaymentMethod } from '../types';
import { productImages } from './images';

export const orders: Order[] = [
  {
    id: 'ord1',
    number: 'ZURY12345',
    status: 'SHIPPED',
    placedAt: '2026-04-28T14:00:00Z',
    estimatedDelivery: '2026-05-24T00:00:00Z',
    shippingAddress: '12 rue de Rivoli, 75001 Paris',
    items: [
      {
        productId: 'p1',
        productName: 'ZURY Leather Jacket',
        image: productImages.leatherJacket[0],
        size: 'M',
        color: 'Black',
        quantity: 1,
        price: 230,
      },
      {
        productId: 'p3',
        productName: 'ZURY Sneakers',
        image: productImages.sneakers[0],
        size: '42',
        color: 'White',
        quantity: 1,
        price: 190,
      },
    ],
    total: 420,
  },
  {
    id: 'ord2',
    number: 'ZURY12318',
    status: 'DELIVERED',
    placedAt: '2026-04-10T10:00:00Z',
    estimatedDelivery: '2026-04-15T00:00:00Z',
    shippingAddress: '12 rue de Rivoli, 75001 Paris',
    items: [
      {
        productId: 'p4',
        productName: 'ZURY Tote Bag',
        image: productImages.toteBag[0],
        size: 'Unique',
        color: 'Black',
        quantity: 1,
        price: 250,
      },
    ],
    total: 250,
  },
];

export const addresses: Address[] = [
  {
    id: 'a1',
    label: 'Home',
    fullName: 'John D.',
    street: '12 rue de Rivoli',
    city: 'Paris',
    zipCode: '75001',
    country: 'France',
    isDefault: true,
  },
  {
    id: 'a2',
    label: 'Office',
    fullName: 'John D.',
    street: '8 boulevard Haussmann',
    city: 'Paris',
    zipCode: '75009',
    country: 'France',
  },
  {
    id: 'a3',
    label: 'Parents Home',
    fullName: 'John D.',
    street: '24 avenue Foch',
    city: 'Lyon',
    zipCode: '69003',
    country: 'France',
  },
];

export const paymentMethods: PaymentMethod[] = [
  { id: 'pm1', brand: 'visa', label: 'Visa', last4: '4242', isDefault: true },
  { id: 'pm2', brand: 'mastercard', label: 'Mastercard', last4: '8888' },
  { id: 'pm3', brand: 'apple-pay', label: 'Apple Pay' },
  { id: 'pm4', brand: 'paypal', label: 'PayPal' },
];
