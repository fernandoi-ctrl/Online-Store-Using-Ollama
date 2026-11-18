import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import './mall.scss';

export type MallStoreArea = {
  id: number;
  route: string;
  className: string;
  hoverColor?: string;
};
export type MallMapProps = {
  showMap: boolean;
  setShowMap: (b: boolean) => void;
  mallImage: string;
  stores: MallStoreArea[];
};
export default function MallMap({ showMap, setShowMap, mallImage, stores }: MallMapProps) {
  const navigate = useNavigate();

  return (
    <div className="mall-page">
      <div className="mall-container">
        <h2 className="store-title">Available Stores</h2>

        <div className="toggle-container">
          <span className={!showMap ? 'toggle-label active' : 'toggle-label'}>List</span>

          <button className={`toggle-switch ${showMap ? 'active' : ''}`} onClick={() => setShowMap(prev => !prev)}>
            <div className="toggle-circle" />
          </button>

          <span className={showMap ? 'toggle-label active' : 'toggle-label'}>Map</span>
        </div>

        <div className="mall-map-wrapper">
          <motion.img
            src={mallImage}
            alt="Mall Map"
            className="mall-image"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          />

          {stores.map(store => (
            <motion.div
              key={store.id}
              className={`store-area ${store.className}`}
              onClick={() => navigate(store.route)}
              whileHover={{
                scale: 1.05,
                boxShadow: `0 0 15px ${store.hoverColor || 'rgba(180, 165, 255, 0.8)'}`,
              }}
              whileTap={{ scale: 0.95 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
