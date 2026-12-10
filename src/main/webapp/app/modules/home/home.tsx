import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './home.scss';
import { useNavigate } from 'react-router-dom';
import { FeaturedSection, Product, Store } from '../../types';

const Home = () => {
  const [sections, setSections] = useState<FeaturedSection[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const navigate = useNavigate();

  const getRandomHalfStores = (stores: Store[]): Store[] => {
    const shuffled = [...stores].sort(() => 0.5 - Math.random());
    const halfLength = Math.ceil(stores.length / 2);
    return shuffled.slice(0, halfLength);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const storeResponse = await axios.get<Store[]>('/api/stores/');
        const stores = getRandomHalfStores(storeResponse.data);
        const sectionsData: FeaturedSection[] = [];

        for (const store of stores) {
          const productResponse = await axios.get<Product[]>(`/api/stores/${store.id}/products`);
          sectionsData.push({
            id: store.id.toString(),
            title: store.name,
            products: productResponse.data.slice(0, 4),
          });
        }
        setSections(sectionsData);
      } catch (error) {
        console.error('Error loading home data', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="home">Cargando...</div>;

  return (
    <div className="home">
      <div className="home__container">
        <div className="home__grid">
          {sections.map(section => (
            <div key={section.id} className="home__card">
              <h2>{section.title}</h2>
              <div className="home__products">
                {section.products.map(product => (
                  <div key={product.id} className="product">
                    <img src={`${product.imageUrl}`} alt={product.name} onClick={() => navigate('/stores/product/' + product.id)} />
                    <p>{product.name}</p>
                    <span>${product.price}</span>
                  </div>
                ))}
              </div>
              <a href={`/stores/${section.id}/products`}>Ver más</a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
