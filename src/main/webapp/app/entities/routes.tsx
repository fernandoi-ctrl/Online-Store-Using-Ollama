import React from 'react';
import { Route } from 'react-router'; // eslint-disable-line
import Login from '../modules/login/login';
import ErrorBoundaryRoutes from 'app/shared/error/error-boundary-routes';
import StorePage from '../modules/store/store';
import PrivateRoute from '../shared/auth/private-route';
import Home from '../components/Home';
import useStore from '../hooks/useStore';
import { AdminMenu } from '../shared/layout/menus';
import ProductList from '../components/ProductList';

/* jhipster-needle-add-route-import - JHipster will add routes here */

export default function Routes() {
  const { addToCart, handleSelectStore, stores, account } = useStore()
  return (

    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Home username={account.username} />
          </PrivateRoute>
        }
      />

      {/* <Route path="/" /> */}
      {/* <Route path="/admin-menu" element={} /> */}
    </Routes>
  );
};
