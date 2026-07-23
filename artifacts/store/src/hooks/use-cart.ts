import { useState, useEffect, useCallback } from 'react';
import { ProductVariant, Product } from '../data/products';

export type CartItem = {
  id: string; // unique cart item id
  product: Product;
  variant: ProductVariant;
  quantity: number;
};

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem('bot_cart');
      return stored ? JSON.parse(stored) : [];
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

  return {
    items,
    addItem,
    removeItem,
    updateQuantity,
    cartTotal,
    itemCount,
    isOpen,
    setIsOpen
  };
}
