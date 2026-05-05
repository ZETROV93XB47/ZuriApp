import React, { createContext, useCallback, useContext, useMemo, useState, ReactNode } from 'react';
import { CartItem, Product, ProductSize } from '../types';

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  shippingFee: number;
  total: number;
  addItem: (product: Product, size: ProductSize, color: string, quantity?: number) => void;
  addItems: (entries: Array<{ product: Product; size: ProductSize; color: string }>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

const itemKey = (productId: string, size: string, color: string) => `${productId}-${size}-${color}`;

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = useCallback(
    (product: Product, size: ProductSize, color: string, quantity = 1) => {
      setItems((prev) => {
        const id = itemKey(product.id, String(size), color);
        const existing = prev.find((i) => i.id === id);
        if (existing) {
          return prev.map((i) =>
            i.id === id ? { ...i, quantity: i.quantity + quantity } : i,
          );
        }
        return [...prev, { id, product, size, color, quantity }];
      });
    },
    [],
  );

  const addItems = useCallback(
    (entries: Array<{ product: Product; size: ProductSize; color: string }>) => {
      entries.forEach(({ product, size, color }) => addItem(product, size, color, 1));
    },
    [addItem],
  );

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, quantity } : i))
        .filter((i) => i.quantity > 0),
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((acc, i) => acc + i.quantity, 0);
    const subtotal = items.reduce((acc, i) => acc + i.product.price * i.quantity, 0);
    const shippingFee = subtotal > 0 && subtotal < 200 ? 9 : 0;
    return {
      items,
      count,
      subtotal,
      shippingFee,
      total: subtotal + shippingFee,
      addItem,
      addItems,
      removeItem,
      updateQuantity,
      clear,
    };
  }, [items, addItem, addItems, removeItem, updateQuantity, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = (): CartContextValue => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
