import { Home, ShoppingCart, Map, User } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import './footer.scss';
import React from 'react';
import { useCartContext } from '../../../context/CartContext';

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();
  const cart = useCartContext();
  const activeColor = '#ffd814'; // amarillo Taura/Amazon
  const defaultColor = '#555';
  const isActive = (path: string) => location.pathname.startsWith(path);
  return (
    <footer className="footer">
      <button className={`footer-btn ${isActive('/') && location.pathname === '/' ? 'active' : ''}`} onClick={() => navigate('/')}>
        <Home size={26} color={location.pathname === '/' ? activeColor : defaultColor} />
      </button>

      <button
        className={`footer-btn ${isActive('/stores') ? 'active' : ''}`}
        onClick={() => {
          cart.setShowMap(true);
          navigate('/stores');
        }}
      >
        <Map size={26} color={location.pathname.startsWith('/stores') ? activeColor : defaultColor} />
      </button>

      <button className={`footer-btn ${isActive('/cart') ? 'active' : ''}`} onClick={() => navigate('/cart')}>
        <ShoppingCart size={26} color={location.pathname === '/cart' ? activeColor : defaultColor} />
      </button>

      <button className={`footer-btn ${isActive('/profile') ? 'active' : ''}`} onClick={() => navigate('/profile')}>
        <User size={26} color={location.pathname === '/profile' ? activeColor : defaultColor} />
      </button>
    </footer>
  );
}
