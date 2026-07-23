import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { Product, ProductVariant } from '../data/products';

export type CartItem = {
  id: string;
  product: Product;
  variant: ProductVariant;
  quantity: number;
};

type CartContextType = {
  items: CartItem[];
  addItem: (product: Product, variant: ProductVariant, quantity?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  cartTotal: number;
  itemCount: number;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem('bot_cart');
      if (!stored) return [];
      const parsed = JSON.parse(stored);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(
        (item): item is CartItem =>
          item &&
          typeof item === 'object' &&
          typeof item.id === 'string' &&
          item.product && typeof item.product === 'object' &&
          item.variant && typeof item.variant === 'object' &&
          typeof item.variant.price === 'number' &&
          typeof item.quantity === 'number' && item.quantity > 0
      );
    } catch {
      return [];
    }
  });
  
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('bot_cart', JSON.stringify(items));
  }, [items]);

  const addItem = useCallback((product: Product, variant: ProductVariant, quantity: number = 1) => {
    setItems(current => {
      const existing = current.find(item => item.variant.id === variant.id);
      if (existing) {
        return current.map(item => 
          item.variant.id === variant.id 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...current, { id: Math.random().toString(36).substr(2, 9), product, variant, quantity }];
    });
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems(current => current.filter(item => item.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    setItems(current => current.map(item => 
      item.id === id ? { ...item, quantity } : item
    ));
  }, [removeItem]);

  const cartTotal = items.reduce((total, item) => total + (item.variant.price * item.quantity), 0);
  const itemCount = items.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      items, addItem, removeItem, updateQuantity, cartTotal, itemCount, isOpen, setIsOpen
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCartContext() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCartContext must be used within a CartProvider');
  }
  return context;
}
