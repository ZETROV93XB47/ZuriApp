export type ProductCategory =
  | 'sacs-femme'
  | 'chaussures-femme'
  | 'vetements-femme'
  | 'chaussures-homme'
  | 'sacs-homme'
  | 'vetements-homme'
  | 'accessoires'
  | 'nouveaux-modeles';

export type ProductSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | string;

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  currency: string;
  images: string[];
  category: ProductCategory;
  description: string;
  shortDescription?: string;
  colors: ProductColor[];
  sizes: ProductSize[];
  rating: number;
  reviewsCount: number;
  isNew?: boolean;
  isLimited?: boolean;
  isBestSeller?: boolean;
  styleWallCount?: number;
  tags?: string[];
  recommendedSize?: ProductSize;
}

export interface CategoryItem {
  id: ProductCategory;
  label: string;
  image: string;
  span?: 'small' | 'large' | 'tall' | 'wide';
}
