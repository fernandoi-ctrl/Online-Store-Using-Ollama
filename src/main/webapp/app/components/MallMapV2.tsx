import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import './mall.scss';

type MallMapProps = {
  showMap: boolean;
  setShowMap: (b: boolean) => void;
};

export default function MallMap({ showMap, setShowMap }: MallMapProps) {
  const navigate = useNavigate();

  return (
    <div className="mall-container">
      <h2 className="store-title">Available Stores</h2>

      <div className="toggle-container">
        <span className={!showMap ? 'toggle-label active' : 'toggle-label'}>List</span>

        <button className={`toggle-switch ${showMap ? 'active' : ''}`} onClick={() => setShowMap(prev => !prev)}>
          <div className="toggle-circle" />
        </button>

        <span className={showMap ? 'toggle-label active' : 'toggle-label'}>Map</span>
      </div>

      <TransformWrapper initialScale={1.4} minScale={0.5} maxScale={6} wheel={{ step: 0.2 }}>
        <TransformComponent>
          {/* 🔥 MINI MAP SVG */}
          <svg className="mall-svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet">
            {/* Fondo mall */}
            <image href="/content/images/mall/mall.png" width="800" height="500" />

            {/* 🟡 OXXO */}
            <motion.rect
              x="100"
              y="120"
              width="120"
              height="80"
              fill="rgba(0,0,0,0.001)"
              stroke="transparent"
              onClick={() => navigate('/stores/1/products')}
              whileHover={{
                scale: 1.05,
                filter: 'drop-shadow(0px 0px 8px yellow)',
              }}
            />

            {/* 🔵 Soriana */}
            <motion.rect
              x="300"
              y="200"
              width="140"
              height="90"
              fill="rgba(0,0,0,0.001)"
              stroke="transparent"
              onClick={() => navigate('/stores/2/products')}
              whileHover={{
                scale: 1.05,
                filter: 'drop-shadow(0px 0px 8px cyan)',
              }}
            />

            {/* 🟣 Tech */}
            <motion.rect
              x="520"
              y="150"
              width="120"
              height="80"
              fill="rgba(0,0,0,0.001)"
              stroke="transparent"
              onClick={() => navigate('/stores/3/products')}
              whileHover={{
                scale: 1.05,
                filter: 'drop-shadow(0px 0px 8px #00aaff)',
              }}
            />

            {/* ⚪ Walmart */}
            <motion.rect
              x="600"
              y="320"
              width="140"
              height="90"
              fill="rgba(0,0,0,0.001)"
              stroke="transparent"
              onClick={() => navigate('/stores/4/products')}
              whileHover={{
                scale: 1.05,
                filter: 'drop-shadow(0px 0px 10px white)',
              }}
            />
          </svg>
        </TransformComponent>
      </TransformWrapper>
    </div>
  );
}
