import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Product } from '../types';
import axios from 'axios';
import { useCartContext } from '../context/CartContext';
import './product-detail.scss';

export default function ProductDetail() {
  const { id } = useParams();
  const cart = useCartContext();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [zoomStyle, setZoomStyle] = useState({});
  const [showZoom, setShowZoom] = useState(false);
  const [lensStyle, setLensStyle] = useState({});
  const [zoomBackgroundPosition, setZoomBackgroundPosition] = useState('');
  const imageRef = React.useRef<HTMLDivElement>(null);
  useEffect(() => {
    axios.get(`/api/stores/products/${id}`).then(res => {
      setProduct(res.data);
    });

    axios.get(`/api/stores/products`).then(res => {
      setAllProducts(res.data);
    });
  }, [id]);

  const recommended = useMemo(() => {
    return allProducts
      .filter(p => p.id !== Number(id))
      .sort(() => 0.5 - Math.random())
      .slice(0, 4);
  }, [allProducts, id]);

  if (!product) return <div className="loading">Loading...</div>;

  const handleZoom = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = imageRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const lensSize = 120;

    const lensX = x - lensSize / 2;
    const lensY = y - lensSize / 2;

    setLensStyle({
      left: `${lensX}px`,
      top: `${lensY}px`,
      width: `${lensSize}px`,
      height: `${lensSize}px`,
    });
    const percentX = (x / rect.width) * 100;
    const percentY = (y / rect.height) * 100;
    setZoomBackgroundPosition(`${percentX}% ${percentY}%`);
  };

  return (
    <div className="product-detail-container">
      <div className="product-main">
        {/* IMAGE + ZOOM */}
        <div className="zoom-wrapper">
          <div
            className="zoom-image-container"
            onMouseMove={handleZoom}
            onMouseLeave={() => setShowZoom(false)}
            onMouseEnter={() => setShowZoom(true)}
            ref={imageRef}
          >
            <img src={product.imageUrl} alt={product.name} />
            {showZoom && <div className="zoom-lens" style={lensStyle} />}
          </div>

          {showZoom && (
            <div
              className="zoom-result"
              style={{
                backgroundImage: `url(${product.imageUrl})`,
                backgroundPosition: zoomBackgroundPosition,
              }}
            />
          )}
        </div>
        {/* INFO */}
        <div className="product-info">
          <h1>{product.name}</h1>
          <p className="price">${product.price}</p>
          <p className={`stock ${product.stock > 0 ? 'in' : 'out'}`}>
            {product.stock > 0 ? `In stock (${product.stock})` : 'Out of stock'}
          </p>
          <button onClick={() => cart.addToCart(product)} disabled={product.stock <= 0}>
            Add to cart
          </button>
        </div>
      </div>
      {/* RECOMMENDED */}
      <div className="recommended-section">
        <h2>Customers also bought</h2>
        <div className="recommended-grid">
          {recommended.map(p => (
            <div key={p.id} className="recommended-card" onClick={e => navigate('/stores/product/' + p.id)}>
              <img src={p.imageUrl} />
              <p>{p.name}</p>
              <span>${p.price}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
