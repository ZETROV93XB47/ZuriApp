export type VipLevel = 'BRONZE' | 'SILVER' | 'GOLD' | 'ELITE';

export interface VipStatus {
  level: VipLevel;
  points: number;
  nextLevel: VipLevel | null;
  nextLevelAt: number;
  benefits: string[];
}

export interface UserMeasurements {
  height?: number; // cm
  weight?: number; // kg
  chest?: number;
  waist?: number;
  shoulder?: number;
  size?: string;
}

export interface AppUser {
  id: string;
  firstName: string;
  lastName: string;
  initials: string;
  email: string;
  avatar?: string;
  vip: VipStatus;
  measurements?: UserMeasurements;
  city?: string;
}

export interface CommunityUser {
  id: string;
  username: string;
  fullName: string;
  avatar: string;
  city: string;
  height: string; // "1m68"
  size: string; // "S"
  followers: number;
  isFollowed?: boolean;
}
