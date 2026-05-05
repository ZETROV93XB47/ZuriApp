import { AppUser, CommunityUser } from '../types';
import { avatars } from './images';

export const currentUser: AppUser = {
  id: 'u-current',
  firstName: 'John',
  lastName: 'D.',
  initials: 'JD',
  email: 'john.d@zury.com',
  avatar: avatars.john,
  city: 'Paris',
  measurements: {
    height: 182,
    weight: 78,
    chest: 100,
    waist: 84,
    shoulder: 46,
    size: 'M',
  },
  vip: {
    level: 'GOLD',
    points: 780,
    nextLevel: 'ELITE',
    nextLevelAt: 1000,
    benefits: [
      'Early access to drops',
      'Exclusive rewards',
      'Private sales',
      'Vote future collections',
    ],
  },
};

export const communityUsers: CommunityUser[] = [
  {
    id: 'cu1',
    username: 'sarah_paris',
    fullName: 'Sarah',
    avatar: avatars.user1,
    city: 'Paris',
    height: '1m68',
    size: 'S',
    followers: 4200,
  },
  {
    id: 'cu2',
    username: 'alex_style',
    fullName: 'Alex',
    avatar: avatars.user2,
    city: 'Paris',
    height: '1m82',
    size: 'M',
    followers: 8900,
  },
  {
    id: 'cu3',
    username: 'joanna.l',
    fullName: 'Joanna',
    avatar: avatars.user3,
    city: 'Lyon',
    height: '1m75',
    size: 'L',
    followers: 1700,
  },
  {
    id: 'cu4',
    username: 'maria_z',
    fullName: 'Maria',
    avatar: avatars.user4,
    city: 'Marseille',
    height: '1m62',
    size: 'XS',
    followers: 2300,
  },
  {
    id: 'cu5',
    username: 'emma_lyon',
    fullName: 'Emma',
    avatar: avatars.user5,
    city: 'Lyon',
    height: '1m70',
    size: 'M',
    followers: 5600,
  },
  {
    id: 'cu6',
    username: 'leo.r',
    fullName: 'Leo',
    avatar: avatars.user6,
    city: 'Bordeaux',
    height: '1m78',
    size: 'M',
    followers: 980,
  },
];

export const userById = (id: string): CommunityUser | undefined =>
  communityUsers.find((u) => u.id === id);
