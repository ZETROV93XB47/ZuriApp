import { CommunityPost } from '../types';
import { communityUsers } from './users';
import { lookImages } from './images';

export const communityPosts: CommunityPost[] = [
  {
    id: 'post1',
    user: communityUsers[1], // Alex
    image: lookImages.alex,
    location: 'Paris, France',
    caption: 'All black everything. Iconic leather, simple loafers.',
    hashtags: ['#ZuryStyle', '#AllBlack', '#ParisFit'],
    likes: 1280,
    comments: 42,
    shares: 18,
    createdAt: '2026-05-04T10:00:00Z',
    productTags: [
      { productId: 'p1', x: 0.4, y: 0.32 },
      { productId: 'p7', x: 0.45, y: 0.85 },
    ],
  },
  {
    id: 'post2',
    user: communityUsers[0], // Sarah
    image: lookImages.sarah,
    location: 'Le Marais, Paris',
    caption: 'Sunday vibes, signature bag and silk dress.',
    hashtags: ['#ZuryWomen', '#Marais', '#Sunday'],
    likes: 890,
    comments: 31,
    shares: 12,
    createdAt: '2026-05-03T16:00:00Z',
    productTags: [
      { productId: 'p13', x: 0.6, y: 0.55 },
      { productId: 'p12', x: 0.5, y: 0.7 },
    ],
  },
  {
    id: 'post3',
    user: communityUsers[2], // Joanna
    image: lookImages.joanna,
    location: 'Lyon, France',
    caption: 'Office ready. Tailoring meets streetwear.',
    hashtags: ['#OfficeStyle', '#Lyon'],
    likes: 540,
    comments: 18,
    shares: 6,
    createdAt: '2026-05-02T08:00:00Z',
    productTags: [
      { productId: 'p11', x: 0.5, y: 0.7 },
      { productId: 'p7', x: 0.5, y: 0.92 },
    ],
  },
  {
    id: 'post4',
    user: communityUsers[3], // Maria
    image: lookImages.maria,
    location: 'Marseille',
    caption: 'Black dress, gold details. Less is more.',
    hashtags: ['#LessIsMore', '#ZuryWomen'],
    likes: 670,
    comments: 22,
    shares: 9,
    createdAt: '2026-05-01T19:00:00Z',
    productTags: [{ productId: 'p12', x: 0.5, y: 0.5 }],
  },
  {
    id: 'post5',
    user: communityUsers[4], // Emma
    image: lookImages.community1,
    location: 'Lyon',
    caption: 'New sneakers. Already obsessed.',
    hashtags: ['#ZuryKicks', '#OOTD'],
    likes: 420,
    comments: 14,
    shares: 4,
    createdAt: '2026-04-30T12:00:00Z',
    productTags: [{ productId: 'p3', x: 0.5, y: 0.85 }],
  },
];
