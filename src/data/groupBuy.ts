import { productImages, avatars } from './images';

export interface GroupBuyDeal {
  productId: string;
  productName: string;
  productImage: string;
  originalPrice: number;
  groupPrice: number;
  currentInterested: number;
  targetInterested: number;
  participants: string[]; // avatar urls
  endsAt: string;
}

const inDays = (days: number): string => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString();
};

export const groupBuyDeals: GroupBuyDeal[] = [
  {
    productId: 'p10',
    productName: 'ZURY Bomber Jacket',
    productImage: productImages.bomberJacket[0],
    originalPrice: 220,
    groupPrice: 150,
    currentInterested: 125,
    targetInterested: 200,
    participants: [
      avatars.user1,
      avatars.user2,
      avatars.user3,
      avatars.user4,
      avatars.user5,
    ],
    endsAt: inDays(3),
  },
];

export const communityDrop = {
  title: 'ZURY x COMMUNITY EXCLUSIVE DROP',
  subtitle: 'Only for our community. Limited quantity.',
  image: productImages.signatureBag[0],
  endsAt: (() => {
    const d = new Date();
    d.setHours(d.getHours() + 1, d.getMinutes() + 23, d.getSeconds() + 40);
    return d.toISOString();
  })(),
};
