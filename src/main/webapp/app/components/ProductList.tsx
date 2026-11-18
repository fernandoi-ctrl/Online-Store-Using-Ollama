import React, { useEffect } from 'react';
import { Product, Store } from '../types';
import { useNavigate, useParams } from 'react-router';
import { getProductsByStore } from '../services/storeService';
import useStore from '../hooks/useStore';
import useCart from '../hooks/useCart';
import './product.scss';
import { useCartContext } from '../context/CartContext';
// import '../app.scss';

export default function ProductList() {
  const store = useStore();
  const cart = useCartContext();
  const { storeId } = useParams();
  const navigate = useNavigate();
  useEffect(() => {
    if (storeId) {
      store.handleSelectStore(+storeId);
    }
  }, [storeId]);
  const selectedStore = store.stores.filter(e => e.id.toString() === storeId)[0];
  if (!selectedStore) {
    return <div>Loading store...</div>;
  }
  return (
    <div className="products-container">
      <div className="store-banner">
        <img src={selectedStore.imageUrl} />
      </div>
      <h2 className="products-title">Products</h2>
      <div className="products-grid">
        {store.products.map(p => (
          <div className="product-card" key={p.id}>
            <div className="product-image-wrapper" onClick={e => navigate('/stores/product/' + p.id)}>
              <img src={p.imageUrl} alt={selectedStore.name} />
            </div>

            <div className="product-body">
              <p className="product-name">{p.name}</p>

              <div className="product-price-row">
                <span className="currency">$</span>
                <span className="price">{p.price}</span>
              </div>
              <p className={`product-stock ${p.stock > 0 ? 'in' : 'out'}`}>{p.stock > 0 ? `In stock (${p.stock})` : 'Out of stock'}</p>
              <button className="add-cart-btn" onClick={() => cart.addToCart(p)} disabled={p.stock <= 0}>
                Add to cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
