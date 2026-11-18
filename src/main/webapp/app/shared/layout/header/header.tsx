import './header.scss';

import React, { useEffect, useMemo, useState } from 'react';

import { Collapse, Nav, Navbar, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import LoadingBar from 'react-redux-loading-bar';
import { faShoppingCart } from '@fortawesome/free-solid-svg-icons';
import { AccountMenu, AdminMenu, EntitiesMenu } from '../menus';
import { Brand, Home } from './header-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link, useNavigate } from 'react-router';
import useCart from '../../../hooks/useCart';
import { useCartContext } from '../../../context/CartContext';
import { useAppSelector } from '../../../config/store';
import { useAppDispatch } from '../../../config/store';
import { getAccount, logout } from '../../../shared/reducers/authentication';
import { Product } from '../../../types';
import axios from 'axios';

export interface IHeaderProps {
  isAuthenticated: boolean;
  isAdmin: boolean;
  ribbonEnv: string;
  isInProduction: boolean;
  isOpenAPIEnabled: boolean;
}

const Header = (props: IHeaderProps) => {
  const dispatch = useAppDispatch();

  const handleLogout = () => {
    dispatch(logout());
    dispatch(getAccount());
    window.location.href = '/';
  };
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const account = useAppSelector(state => state.authentication.account);
  const cart = useCartContext();
  const [searchValue, setSearchValue] = useState<string>('');
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [showResults, setShowResults] = useState(false);
  useEffect(() => {
    axios.get<Product[]>('/api/stores/products').then(res => {
      setProducts(res.data);
    });
  }, []);
  useEffect(() => {
    if (searchValue.trim() === '') {
      setFilteredProducts([]);
      return;
    }

    const results = products.filter(product => product.name.toLowerCase().includes(searchValue.toLowerCase()));
    setFilteredProducts(results.slice(0, 6));
    setShowResults(true);
  }, [searchValue, products]);
  const renderDevRibbon = () =>
    props.isInProduction === false ? (
      <div className="ribbon dev">
        <a href="">Development</a>
      </div>
    ) : null;

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const total = useMemo(() => {
    return cart.items.length;
  }, [cart.items]);

  return (
    <div id="app-header" className="amazon-header">
      {/* {renderDevRibbon()} */}
      <LoadingBar className="amazon-loading-bar" />
      <Navbar data-cy="navbar" dark expand="md" fixed="top" className="amazon-navbar">
        <NavbarToggler aria-label="Menu" onClick={toggleMenu} className="amazon-toggler" />
        <Brand />
        <div className="amazon-search-wrapper">
          <form className="amazon-search" onSubmit={e => e.preventDefault()}>
            <input
              type="text"
              placeholder="Buscar productos"
              value={searchValue}
              onChange={e => setSearchValue(e.target.value)}
              onFocus={() => setShowResults(true)}
            />
            <button type="submit">🔍</button>

            {filteredProducts.length > 0 && (
              <div className="search-dropdown">
                {filteredProducts.map(product => (
                  <div
                    key={product.id}
                    className="search-item"
                    onClick={e => {
                      e.preventDefault();
                      navigate('/stores/product/' + product.id);
                      setShowResults(false);
                      setSearchValue('');
                    }}
                  >
                    <img src={product.imageUrl} alt={product.name} />
                    <span>{product.name}</span>
                  </div>
                ))}
              </div>
            )}
          </form>
        </div>
        <Collapse isOpen={menuOpen} navbar className="amazon-collapse">
          <Nav id="header-tabs" className="amazon-nav ms-auto" navbar>
            {props.isAuthenticated && props.isAdmin && (
              <NavItem className="amazon-nav-item">
                <NavLink tag={Link} to="/admin/orders" className="amazon-nav-link d-flex align-items-center">
                  📦 Admin Orders
                </NavLink>
              </NavItem>
            )}
            <NavItem className="amazon-nav-item">
              <NavLink tag={Link} to="/cart" className="amazon-nav-link d-flex align-items-center">
                <FontAwesomeIcon icon={faShoppingCart} />
                {total > 0 && <span className="amazon-cart-badge">{total}</span>}
              </NavLink>
            </NavItem>
            <NavItem className="amazon-nav-item">
              <NavLink tag={Link} to="/" className="amazon-nav-link d-flex align-items-center">
                Home
              </NavLink>
            </NavItem>

            {/* {props.isAuthenticated && (
              <NavItem className="amazon-nav-item">
                <NavLink tag={Link} to="/" className="amazon-nav-link d-flex align-items-center">
                  <EntitiesMenu />
                </NavLink>
              </NavItem>
            )} */}

            {/* {
              <NavItem className="amazon-nav-item">
                <NavLink tag={Link} to="/admin-menu" className="amazon-nav-link d-flex align-items-center">
                  Login
                </NavLink>
              </NavItem>
            } */}

            <NavItem className="amazon-nav-item">
              {props.isAuthenticated ? (
                <NavLink tag={Link} to="/" className="amazon-nav-link danger" onClick={handleLogout}>
                  Log Out
                </NavLink>
              ) : (
                <NavLink tag={Link} to="/login" className="amazon-nav-link green">
                  Log In
                </NavLink>
              )}
            </NavItem>
            <NavItem className="amazon-nav-item">
              <NavLink tag={Link} to="/stores" className="amazon-nav-link">
                <span className="amazon-nav-text">
                  <FontAwesomeIcon icon="store" /> Stores
                </span>
              </NavLink>
            </NavItem>
            <NavItem className="amazon-nav-item">
              <NavLink tag={Link} to="/profile" className="amazon-nav-link">
                <img
                  src={account?.imageUrl || '/content/images/default-profile.jpg'}
                  onError={e => {
                    (e.target as HTMLImageElement).src = '/content/images/default-profile.jpg';
                  }}
                  className="header-profile-img"
                  alt="Profile"
                />
              </NavLink>
            </NavItem>
          </Nav>
        </Collapse>
      </Navbar>
    </div>
  );
};

export default Header;
