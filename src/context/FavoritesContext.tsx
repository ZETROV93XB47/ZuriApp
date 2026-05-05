import React, { createContext, useCallback, useContext, useMemo, useState, ReactNode } from 'react';

interface FavoritesContextValue {
  productIds: string[];
  outfitIds: string[];
  isProductFavorite: (id: string) => boolean;
  isOutfitFavorite: (id: string) => boolean;
  toggleProduct: (id: string) => void;
  toggleOutfit: (id: string) => void;
}

const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined);

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
  const [productIds, setProductIds] = useState<string[]>(['p1', 'p4']);
  const [outfitIds, setOutfitIds] = useState<string[]>(['o1']);

  const toggleProduct = useCallback((id: string) => {
    setProductIds((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]));
  }, []);

  const toggleOutfit = useCallback((id: string) => {
    setOutfitIds((prev) => (prev.includes(id) ? prev.filter((o) => o !== id) : [...prev, id]));
  }, []);

  const value = useMemo<FavoritesContextValue>(
    () => ({
      productIds,
      outfitIds,
      isProductFavorite: (id) => productIds.includes(id),
      isOutfitFavorite: (id) => outfitIds.includes(id),
      toggleProduct,
      toggleOutfit,
    }),
    [productIds, outfitIds, toggleProduct, toggleOutfit],
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
};

export const useFavorites = (): FavoritesContextValue => {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider');
  return ctx;
};
