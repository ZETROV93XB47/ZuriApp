import { Outfit } from '../types';
import { communityUsers } from './users';
import { lookImages } from './images';

export const outfits: Outfit[] = [
  {
    id: 'o1',
    user: communityUsers[1], // Alex
    image: lookImages.alex,
    caption: 'All black. Total look.',
    productIds: ['p1', 'p9', 'p7', 'p8'],
    productTags: [
      { productId: 'p1', x: 0.4, y: 0.3 },
      { productId: 'p9', x: 0.5, y: 0.18 },
      { productId: 'p7', x: 0.45, y: 0.85 },
      { productId: 'p8', x: 0.7, y: 0.45 },
    ],
    totalPrice: 850,
    likes: 1280,
    saves: 420,
  },
  {
    id: 'o2',
    user: communityUsers[0], // Sarah
    image: lookImages.sarah,
    caption: 'Soft luxury Sunday.',
    productIds: ['p12', 'p13'],
    productTags: [
      { productId: 'p13', x: 0.6, y: 0.55 },
      { productId: 'p12', x: 0.5, y: 0.6 },
    ],
    totalPrice: 600,
    likes: 890,
    saves: 230,
  },
  {
    id: 'o3',
    user: communityUsers[2], // Joanna
    image: lookImages.joanna,
    caption: 'Office tailoring.',
    productIds: ['p11', 'p7', 'p2'],
    productTags: [
      { productId: 'p2', x: 0.5, y: 0.3 },
      { productId: 'p11', x: 0.5, y: 0.65 },
      { productId: 'p7', x: 0.5, y: 0.92 },
    ],
    totalPrice: 480,
    likes: 540,
    saves: 145,
  },
  {
    id: 'o4',
    user: communityUsers[3], // Maria
    image: lookImages.maria,
    caption: 'Minimal black dress.',
    productIds: ['p12', 'p9'],
    productTags: [
      { productId: 'p12', x: 0.5, y: 0.5 },
      { productId: 'p9', x: 0.5, y: 0.18 },
    ],
    totalPrice: 340,
    likes: 670,
    saves: 198,
  },
  {
    id: 'o5',
    user: communityUsers[4], // Emma
    image: lookImages.community1,
    caption: 'Sneakers + minimal fit.',
    productIds: ['p3', 'p11', 'p2'],
    productTags: [
      { productId: 'p2', x: 0.5, y: 0.3 },
      { productId: 'p11', x: 0.5, y: 0.65 },
      { productId: 'p3', x: 0.5, y: 0.92 },
    ],
    totalPrice: 490,
    likes: 420,
    saves: 110,
  },
  {
    id: 'o6',
    user: communityUsers[5], // Leo
    image: lookImages.community2,
    caption: 'Elevated streetwear.',
    productIds: ['p10', 'p3', 'p6'],
    productTags: [
      { productId: 'p6', x: 0.5, y: 0.12 },
      { productId: 'p10', x: 0.5, y: 0.35 },
      { productId: 'p3', x: 0.5, y: 0.92 },
    ],
    totalPrice: 400,
    likes: 320,
    saves: 90,
  },
];
