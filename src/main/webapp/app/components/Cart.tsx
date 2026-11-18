import React from 'react';
import { CartItem } from '../types';
import './cart.scss';
import { useAppSelector } from '../config/store';
import { useCartContext } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

type Props = {
  items: CartItem[];
  total: number;
  onRemove: (id: number) => void;
  storeName?: string;
};

export default function CartCard({ items, total, onRemove, storeName }: Props) {
  const navigate = useNavigate();
  const cart = useCartContext();
  const isAuthenticated = useAppSelector(state => state.authentication.isAuthenticated);

  const isEmpty = items.length === 0;

  const itemsCount = items.reduce((sum, item) => sum + (item.quantity ?? 0), 0);

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      const payload = cart.items.map(item => ({
        productId: item.product?.id,
        quantity: item.quantity,
      }));

      await axios.post('/api/orders/checkout', payload);

      cart.clearCart();
    } catch (error) {
      console.error('Checkout error:', error);
    }
  };

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h3 className="cart-title">Shopping Cart</h3>
        {storeName && <span className="cart-store-badge">{storeName}</span>}
      </div>

      {isEmpty ? (
        <div className="cart-empty">
          <div className="empty-icon">🛍️</div>
          <p className="empty-text">Your Cart is empty</p>
          <p className="empty-subtext">Add product to continue</p>
        </div>
      ) : (
        <>
          <ul className="cart-items-list">
            {items.map(item => (
              <li key={item.product?.id} className="cart-item">
                <span className="item-name">{item.product?.name}</span>
                <span className="item-quantity">x{item.quantity}</span>
                <span className="item-price">${((item.product?.price ?? 0) * item.quantity).toFixed(2)}</span>
                <button className="item-remove-btn" onClick={() => onRemove(item.product.id)} title="Eliminar producto">
                  ×
                </button>
              </li>
            ))}
          </ul>

          <div className="cart-summary">
            <div className="cart-total">
              <div>
                <div className="total-label">Total</div>
                <div className="items-count">{itemsCount} products</div>
              </div>
              <div className="total-value">${total.toFixed(2)}</div>
            </div>

            <button className="empty-cart-btn" onClick={cart.clearCart}>
              Empty Cart
            </button>

            <button className="checkout-btn" onClick={handleCheckout}>
              Proceed to payment
            </button>

            <p className="checkout-note">Secure payment • Shipping calculated at checkout</p>
          </div>
        </>
      )}
    </div>
  );
}
