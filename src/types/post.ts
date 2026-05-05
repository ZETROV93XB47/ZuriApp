import { CommunityUser } from './user';

export interface ProductTag {
  productId: string;
  x: number; // 0-1, percentage
  y: number; // 0-1, percentage
}

export interface CommunityPost {
  id: string;
  user: CommunityUser;
  image: string;
  location: string;
  caption: string;
  hashtags: string[];
  likes: number;
  comments: number;
  shares: number;
  isLiked?: boolean;
  isSaved?: boolean;
  createdAt: string; // ISO
  productTags: ProductTag[];
}
