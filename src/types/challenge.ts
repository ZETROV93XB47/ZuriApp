export interface Challenge {
  id: string;
  title: string;
  description: string;
  image: string;
  endsAt: string; // ISO
  participantCount: number;
  rewards: string[];
  joined?: boolean;
}
