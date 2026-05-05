import { CategoryItem } from '../types';
import { categoryImages } from './images';

export const categories: CategoryItem[] = [
  { id: 'sacs-femme', label: 'SACS FEMME', image: categoryImages.sacsFemme, span: 'wide' },
  {
    id: 'chaussures-femme',
    label: 'CHAUSSURES FEMME',
    image: categoryImages.chaussuresFemme,
    span: 'small',
  },
  {
    id: 'vetements-femme',
    label: 'VÊTEMENTS FEMME',
    image: categoryImages.vetementsFemme,
    span: 'tall',
  },
  {
    id: 'chaussures-homme',
    label: 'CHAUSSURES HOMME',
    image: categoryImages.chaussuresHomme,
    span: 'small',
  },
  { id: 'sacs-homme', label: 'SACS HOMME', image: categoryImages.sacsHomme, span: 'small' },
  {
    id: 'vetements-homme',
    label: 'VÊTEMENTS HOMME',
    image: categoryImages.vetementsHomme,
    span: 'wide',
  },
  { id: 'accessoires', label: 'ACCESSOIRES', image: categoryImages.accessoires, span: 'small' },
  {
    id: 'nouveaux-modeles',
    label: 'NOUVEAUX MODÈLES',
    image: categoryImages.nouveauxModeles,
    span: 'small',
  },
];
