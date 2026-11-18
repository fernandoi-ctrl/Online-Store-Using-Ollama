import React from 'react';
import { useNavigate } from 'react-router';
import useCart from '../hooks/useCart';
import { useCartContext } from '../context/CartContext';

export default function CartCard() {
  const card = useCartContext();
  const navigate = useNavigate();
  if (card.showAddedCard) {
    return (
      <div className="added-cart-card">
        <p>Added to cart</p>

        <button onClick={() => { navigate("/cart") }}>
          Go to cart
        </button>
      </div>);
  }
  return;
}