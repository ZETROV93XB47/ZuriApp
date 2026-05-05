import { AppNotification } from '../types';

export const notifications: AppNotification[] = [
  {
    id: 'n1',
    kind: 'restock',
    title: 'Back in stock',
    message: 'Your favorite style is back in stock.',
    createdAt: '2026-05-05T08:00:00Z',
    read: false,
  },
  {
    id: 'n2',
    kind: 'recommendation',
    title: 'Looks for you',
    message: '3 looks match the jacket you liked.',
    createdAt: '2026-05-04T18:30:00Z',
    read: false,
  },
  {
    id: 'n3',
    kind: 'vip',
    title: 'You\'re close to Elite',
    message: 'You are 20 points away from Elite.',
    createdAt: '2026-05-04T10:15:00Z',
    read: false,
  },
  {
    id: 'n4',
    kind: 'challenge',
    title: 'New challenge live',
    message: 'New challenge is live: Red & Black.',
    createdAt: '2026-05-03T09:00:00Z',
    read: true,
  },
  {
    id: 'n5',
    kind: 'order',
    title: 'Order shipped',
    message: 'Your order #ZURY12345 has been shipped.',
    createdAt: '2026-05-02T11:00:00Z',
    read: true,
  },
  {
    id: 'n6',
    kind: 'community',
    title: 'New look on Style Wall',
    message: 'Sarah added a new look with the Leather Jacket.',
    createdAt: '2026-05-01T20:00:00Z',
    read: true,
  },
];
