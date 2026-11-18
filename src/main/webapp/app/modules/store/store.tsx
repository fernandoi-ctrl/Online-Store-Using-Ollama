import React from 'react';
import StoreMenu from '../../components/StoreMenu';
import ProductList from '../../components/ProductList';
import Cart from '../../components/Cart';
import { getStores, getProductsByStore } from '../../services/storeService';
import { Product } from '../../types';

export default function StorePage() {
  const [stores, setStores] = React.useState([]);
  const [products, setProducts] = React.useState([]);
  const [cart, setCart] = React.useState<Product[]>([]);

  React.useEffect(() => {
    getStores().then(res => setStores(res.data));
  }, []);

  const loadProducts = (storeId: number) => {
    getProductsByStore(storeId).then(res => setProducts(res.data));
  };

  const addToCart = (product: Product) => {
    setCart([...cart, product]);
  };

  return (
    <div className="container mt-4">
      <StoreMenu stores={stores} onSelect={loadProducts} />
      <ProductList />
      <Cart items={[]} />
    </div>
  );
}
