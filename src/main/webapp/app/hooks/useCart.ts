import { useEffect, useState } from 'react';
import { Product } from '../types/index';
import { CartItem } from '../types/index';

export default function useCart() {
  const [showMap, setShowMap] = useState<boolean>(false);
  const [items, setItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cartItems');
    return saved ? JSON.parse(saved) : [];
  });
  const [showAddedCard, setShowAddedCard] = useState(false);
  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(items));
  }, [items]);
  const addToCart = (product: Product) => {
    setItems(prev => {
      const existing = prev.find(i => i.product.id === product.id);

      if (existing) {
        return prev.map(i => (i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      setShowAddedCard(true);

      setTimeout(() => {
        setShowAddedCard(false);
      }, 3000); // se oculta en 3s

      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    setItems(prev => prev.filter(i => i.product.id !== productId));
  };

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const clearCart = () => {
    setItems([]);
    localStorage.removeItem('cartItems');
  };

  return {
    items,
    addToCart,
    removeFromCart,
    clearCart,
    total,
    showAddedCard,
    setShowAddedCard,
    showMap,
    setShowMap,
  };
}
