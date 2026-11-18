import { useEffect, useState } from 'react';
import { Product } from '../types';
import { getProductsByStore, getStores } from '../services/storeService';
import { Store } from '../types/index';
import { store, useAppSelector } from '../config/store';
import { useNavigate } from 'react-router-dom';

export default function useStore() {
  const [stores, setStores] = useState<Store[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const navigate = useNavigate();
  const [cart, setCart] = useState<Product[]>([]);
  const [selectedStore, setSelectedStore] = useState<number | null>(null);
  const [showStores, setShowStores] = useState(false);
  const account = useAppSelector(state => state.authentication.account);
  useEffect(() => {
    getStores().then(res => setStores(res.data));
  }, []);
  useEffect(() => {
    if (showStores) {
      getStores().then(res => setStores(res.data));
    }
  }, [showStores]);
  const handleSelectStore = async (storeId: number) => {
    setSelectedStore(storeId);
    const products2: Product[] = (await getProductsByStore(storeId)).data;
    setProducts(products2);
  };

  const addToCart = (product: Product) => {
    setCart([...cart, product]);
  };
  return {
    addToCart,
    handleSelectStore,
    products,
    stores,
    account,
    navigate,
  };
}
