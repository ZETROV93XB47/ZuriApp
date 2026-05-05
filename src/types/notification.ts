export type NotificationKind =
  | 'restock'
  | 'recommendation'
  | 'vip'
  | 'challenge'
  | 'order'
  | 'community';

export interface AppNotification {
  id: string;
  kind: NotificationKind;
  title: string;
  message: string;
  createdAt: string; // ISO
  read: boolean;
}
