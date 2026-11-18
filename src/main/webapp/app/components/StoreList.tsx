import useCart from '../hooks/useCart';
import useStore from '../hooks/useStore';
import { Store } from '../types/index';
import Cart from './Cart';
import './store.scss';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MallMap from './MallMapV2';
import './mall.scss';
import MallMapV1 from './MallMapV1';
import { useFavorites } from '../context/FavoritesProvider';
import MapMenu from './MapMenu';
import { useCartContext } from '../context/CartContext';

type Props = {
  stores: Store[];
  onSelect: (id: number) => void;
};
export default function StoreList({ stores, onSelect }: Props) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const storehook = useStore();
  const cart = useCartContext();
  return cart.showMap === false ? (
    <div className="store-section">
      <h2 className="store-title">Available Stores</h2>
      <div className="toggle-container">
        <span className={!cart.showMap ? 'toggle-label active' : 'toggle-label'}>List</span>

        <button className={`toggle-switch ${cart.showMap ? 'active' : ''}`} onClick={() => cart.setShowMap(prev => !prev)}>
          <div className="toggle-circle" />
        </button>

        <span className={cart.showMap ? 'toggle-label active' : 'toggle-label'}>Map</span>
      </div>
      <div className="store-grid">
        {stores.map(store => (
          <>
            <div className="store-card" key={store.id}>
              <div className="store-image-wrapper">
                <img className="store-image" src={`${store.imageUrl}`} alt={store.name} />
              </div>
              <div className="store-info">
                <div className="store-name">{store.name}</div>
                <div className="store-address">{store.address}</div>
                <button className="store-button" onClick={() => storehook.navigate(`${store.id}/products`)}>
                  View Store
                </button>
                <div className="favorite-heart" onClick={() => toggleFavorite(store)}>
                  {isFavorite(store.id) ? '❤️' : '🤍'}
                </div>
              </div>
            </div>
          </>
        ))}
      </div>
    </div>
  ) : (
    <MapMenu />
  );
}
