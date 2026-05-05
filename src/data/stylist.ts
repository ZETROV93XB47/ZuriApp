import { StylistOutfitSuggestion } from '../types';
import { stylistImages } from './images';

export const stylistResults: StylistOutfitSuggestion[] = [
  {
    id: 's1',
    title: 'Modern Elegant',
    subtitle: 'For a dinner date',
    image: stylistImages.result1,
    productIds: ['p1', 'p11', 'p7', 'p8'],
    totalPrice: 880,
  },
  {
    id: 's2',
    title: 'Office Tailored',
    subtitle: 'For work',
    image: stylistImages.result2,
    productIds: ['p2', 'p11', 'p7', 'p5'],
    totalPrice: 690,
  },
  {
    id: 's3',
    title: 'Summer Paris',
    subtitle: 'For city escapes',
    image: stylistImages.result3,
    productIds: ['p3', 'p11', 'p4', 'p9'],
    totalPrice: 700,
  },
  {
    id: 's4',
    title: 'Luxury Streetwear',
    subtitle: 'Bold yet refined',
    image: stylistImages.result1,
    productIds: ['p10', 'p3', 'p6', 'p9'],
    totalPrice: 520,
  },
];

export const noThinkOptions = [
  { id: 'work', label: 'Work' },
  { id: 'date_night', label: 'Date Night' },
  { id: 'summer_paris', label: 'Summer Paris' },
  { id: 'luxury_streetwear', label: 'Luxury Streetwear' },
  { id: 'budget_150', label: 'Budget 150€' },
];
