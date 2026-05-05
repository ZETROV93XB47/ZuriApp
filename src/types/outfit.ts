import { CommunityUser } from './user';
import { ProductTag } from './post';

export interface Outfit {
  id: string;
  user: CommunityUser;
  image: string;
  caption?: string;
  productIds: string[];
  productTags: ProductTag[];
  totalPrice: number;
  likes: number;
  saves: number;
  isLiked?: boolean;
  isSaved?: boolean;
}
