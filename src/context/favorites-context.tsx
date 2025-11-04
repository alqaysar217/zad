
'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { type Product } from '@/lib/types';

interface FavoritesContextType {
  favoriteProducts: Product[];
  toggleFavorite: (product: Product) => void;
  isFavorite: (productId: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
  const [favoriteProducts, setFavoriteProducts] = useState<Product[]>([]);

  useEffect(() => {
    // Load favorites from localStorage on initial render
    const storedFavorites = localStorage.getItem('zad-favorites');
    if (storedFavorites) {
      setFavoriteProducts(JSON.parse(storedFavorites));
    }
  }, []);

  const toggleFavorite = (product: Product) => {
    setFavoriteProducts(prevFavorites => {
      const isAlreadyFavorite = prevFavorites.some(p => p.id === product.id);
      let updatedFavorites;
      if (isAlreadyFavorite) {
        updatedFavorites = prevFavorites.filter(p => p.id !== product.id);
      } else {
        updatedFavorites = [...prevFavorites, product];
      }
      // Save to localStorage
      localStorage.setItem('zad-favorites', JSON.stringify(updatedFavorites));
      return updatedFavorites;
    });
  };

  const isFavorite = (productId: string) => {
    return favoriteProducts.some(p => p.id === productId);
  };

  return (
    <FavoritesContext.Provider value={{ favoriteProducts, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};
