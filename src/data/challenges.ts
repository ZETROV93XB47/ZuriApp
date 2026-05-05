import { Challenge } from '../types';
import { challengeImages } from './images';

const inDays = (days: number, hours = 0): string => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(d.getHours() + hours);
  return d.toISOString();
};

export const challenges: Challenge[] = [
  {
    id: 'c1',
    title: 'RED & BLACK CHALLENGE',
    description:
      'Show us your best red & black outfit and win exclusive rewards from the ZURY family.',
    image: challengeImages.redBlack,
    endsAt: inDays(5, 13),
    participantCount: 12000,
    rewards: ['Win VIP points', 'Get featured', 'Unlock exclusive offers'],
    joined: false,
  },
  {
    id: 'c2',
    title: 'STREETWEAR LOOK CHALLENGE',
    description: 'Drop your best streetwear fit. Top 3 looks get featured on ZURY.',
    image: challengeImages.streetwear,
    endsAt: inDays(7, 8),
    participantCount: 890,
    rewards: ['VIP points', 'Featured on community feed'],
  },
  {
    id: 'c3',
    title: 'ELEGANT OFFICE STYLE',
    description: 'Office-ready elegance. Show how you blend tailoring and minimalism.',
    image: challengeImages.elegantOffice,
    endsAt: inDays(10, 5),
    participantCount: 610,
    rewards: ['VIP points', 'Private sale invite'],
  },
];
