// index.tsx - CORREGIDO
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import createStore from './config/store';
import App from './app';
import AppMinimal from './components/AppMinimal';
import setupAxiosInterceptors from './config/axios-interceptor';
import { CartProvider } from './context/CartContext';
import { getSession, logout } from './shared/reducers/authentication';
import { FavoritesProvider } from './context/FavoritesProvider';
const store = createStore();
setupAxiosInterceptors(() => {
  store.dispatch(logout());
});
// Configura el interceptor de axios
store.dispatch(getSession());
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <FavoritesProvider>
          <CartProvider>
            <App />
          </CartProvider>
        </FavoritesProvider>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>,
);
