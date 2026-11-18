import { useState } from 'react';
import React from 'react';
import MallMap from '../components/MallMapV1';
import { MallMapConfig } from '../types';
import '../components/mapmenu.scss';
import { useCartContext } from '../context/CartContext';

export const MALL_MAPS: MallMapConfig[] = [
  {
    id: 1,
    name: 'Main Floor',
    image: '/content/images/mall/mall.png',
    stores: [
      { id: 1, route: '/stores/4/products', className: 'store-oxxo' },
      { id: 2, route: '/stores/5/products', className: 'store-soriana' },
      { id: 3, route: '/stores/3/products', className: 'store-walmart' },
      { id: 4, route: '/stores/1/products', className: 'store-tech' },
    ],
  },
  {
    id: 2,
    name: 'Food Court',
    image: '/content/images/mall/mall-store2.png',
    stores: [
      { id: 5, route: '/stores/6/products', className: 'store-cafe' },
      { id: 6, route: '/stores/5/products', className: 'store-burger' },
      { id: 8, route: '/stores/8/products', className: 'store-fruit' },
      { id: 7, route: '/stores/7/products', className: 'store-meat' },
    ],
  },
  {
    id: 3,
    name: 'Entertainment',
    image: '/content/images/mall/mall-store3.png',
    stores: [
      { id: 9, route: '/stores/11/products', className: 'store-fashion' },
      { id: 10, route: '/stores/12/products', className: 'store-game' },
      { id: 11, route: '/stores/13/products', className: 'store-pharmacy' },
      { id: 12, route: '/stores/14/products', className: 'store-pet' },
    ],
  },
];

export default function MapMenu() {
  const [currentMapIndex, setCurrentMapIndex] = useState(0);
  const cart = useCartContext();
  const currentMap = MALL_MAPS[currentMapIndex];
  return (
    <div>
      {/* NAV MAPAS */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
        {MALL_MAPS.map((map, index) => (
          <button
            key={map.id}
            onClick={() => setCurrentMapIndex(index)}
            style={{
              padding: '8px 16px',
              background: index === currentMapIndex ? '#ff9900' : '#eee',
              border: 'none',
              borderRadius: 8,
              cursor: 'pointer',
            }}
          >
            {map.name}
          </button>
        ))}
      </div>

      {/* MAPA ACTUAL */}
      <MallMap showMap={cart.showMap} setShowMap={cart.setShowMap} mallImage={currentMap.image} stores={currentMap.stores} />
      <div className="map-nav-buttons">
        <button
          className="map-nav-btn prev"
          disabled={currentMapIndex === 0}
          onClick={() => setCurrentMapIndex(i => (i === 0 ? MALL_MAPS.length - 1 : i - 1))}
        >
          <span className="arrow">←</span>
          <span>Previous</span>
        </button>

        <div className="map-indicator">
          {currentMapIndex + 1} / {MALL_MAPS.length}
        </div>

        <button
          className="map-nav-btn next"
          disabled={currentMapIndex === MALL_MAPS.length - 1}
          onClick={() => setCurrentMapIndex(i => (i === MALL_MAPS.length - 1 ? 0 : i + 1))}
        >
          <span>Next</span>
          <span className="arrow">→</span>
        </button>
      </div>
    </div>
  );
}
