// routes.tsx - SOLO SI QUIERES USAR ESTE
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Login from './modules/login/login';
import PrivateRoute from './shared/auth/private-route';
import Home from './components/Home';
import StoreList from './components/StoreList';
import Cart from './components/Cart';
import useStore from './hooks/useStore';
import useCart from './hooks/useCart';
import ProductList from './components/ProductList';
import { Product } from './types';
import { useCartContext } from './context/CartContext';

export default function AppRoutes() {
  const { stores, handleSelectStore, addToCart } = useStore();
  const cart = useCartContext();

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Home username={'Fernando'} />
          </PrivateRoute>
        }
      />
      <Route
        path="/stores"
        element={
          <PrivateRoute>
            <StoreList stores={stores} onSelect={handleSelectStore} />
          </PrivateRoute>
        }
      />
      <Route
        path="/stores/:storeId/products"
        element={
          <PrivateRoute>
            <ProductList />
          </PrivateRoute>
        }
      />
      <Route
        path="/cart"
        element={
          <PrivateRoute>
            <Cart items={cart.items} total={cart.total} onRemove={cart.removeFromCart} onCheckout={() => { alert('Checking out') }} />
          </PrivateRoute>
        }
      />
    </Routes>
  );
};
