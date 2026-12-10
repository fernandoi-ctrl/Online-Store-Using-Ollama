// app.tsx - CORREGIDO
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './shared/layout/header/header';
import Home from './modules/home/home';
import StoreList from './components/StoreList';
import useStore from './hooks/useStore';
import './app.scss';
import useCart from './hooks/useCart';
import Cart from './components/Cart';
import { Login } from './modules/login/login';
import RegisterPage from './modules/account/register/register';
import PrivateRoute from './shared/auth/private-route';
import ProductList from './components/ProductList';
import { useCartContext } from './context/CartContext';
import TauraFooter from './shared/layout/footer/footer';
import Profile from './components/Profile';
import { useAppSelector } from './config/store';
import AdminOrders from './components/AdminOrders';
import Product from './components/Product';
import ChatWidget from './components/ChatWidgets';

export default function App() {
  const { stores, handleSelectStore } = useStore();
  const cart = useCartContext();
  const account = useAppSelector(state => state.authentication.account);
  const isAdmin = account?.authorities?.includes('ROLE_ADMIN');
  // ELIMINA este alert
  // alert('En el componente app');
  const isAuthenticated = useAppSelector(state => state.authentication.isAuthenticated);
  return (
    <>
      <Header isAuthenticated={isAuthenticated} ribbonEnv={''} isInProduction={false} isOpenAPIEnabled={false} isAdmin={isAdmin} />
      <main className="jh-container">
        <Routes>
          {/* Rutas PÚBLICAS */}
          <Route path="/login" element={<Login />} />
          {/* <Route path="/account/register" element={<RegisterPage />} /> */}

          {/* Rutas PROTEGIDAS */}
          <Route
            path="/"
            element={
              // <PrivateRoute>
              <Home />
              // </PrivateRoute>
            }
          />
          <Route
            path="/home"
            element={
              // <PrivateRoute>
              <Home />
              // </PrivateRoute>
            }
          />
          <Route
            path="/stores"
            element={
              // <PrivateRoute>
              <StoreList stores={stores} onSelect={handleSelectStore} />
              // {/* </PrivateRoute> */}
            }
          />
          <Route
            path="/cart"
            element={
              <Cart items={cart.items} total={cart.total} onRemove={cart.removeFromCart} />
              // </PrivateRoute>
            }
          />
          <Route path="/stores/:storeId/products" element={<ProductList />} />
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            }
          />
          <Route path="/admin/orders" element={<PrivateRoute>{isAdmin ? <AdminOrders /> : <Navigate to="/" />}</PrivateRoute>} />
          <Route path="/stores/product/:id" element={<Product />} />
        </Routes>
      </main>
      <TauraFooter />
      <ChatWidget />
    </>
  );
}
