import React, { createContext, useContext, useEffect, useState } from 'react';
import { Store } from '../types';

type FavoritesContextType = {
  favorites: Store[];
  toggleFavorite: (store: Store) => void;
  isFavorite: (id: number) => boolean;
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
};

const FavoritesContext = createContext<FavoritesContextType | null>(null);

export const FavoritesProvider = ({ children }: { children: React.ReactNode }) => {
  const [favorites, setFavorites] = useState<Store[]>([]);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true';
  });
  useEffect(() => {
    const saved = localStorage.getItem('favoritesStores');
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('favoritesStores', JSON.stringify(favorites));
  }, [favorites]);
  useEffect(() => {
    document.body.style.backgroundColor = darkMode ? '#000' : '#fff';
    document.body.style.color = darkMode ? '#fff' : '#000';
    localStorage.setItem('darkMode', String(darkMode));
  }, [darkMode]);
  const toggleFavorite = (store: Store) => {
    setFavorites(prev => {
      const exists = prev.find(s => s.id === store.id);
      if (exists) return prev.filter(s => s.id !== store.id);
      return [...prev, store];
    });
  };

  const isFavorite = (id: number) => {
    return favorites.some(s => s.id === id);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite, darkMode, setDarkMode }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be inside FavoritesProvider');
  return ctx;
};
