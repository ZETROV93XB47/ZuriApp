export type BodyType = 'SLIM' | 'ATHLETIC' | 'REGULAR' | 'STOCKY';
export type StylePreference = 'MINIMAL' | 'ELEGANT' | 'STREETWEAR' | 'LUXURY';
export type StylistEvent =
  | 'WORK'
  | 'DATE_NIGHT'
  | 'PARTY'
  | 'TRAVEL'
  | 'SUMMER_PARIS'
  | 'LUXURY_STREETWEAR';

export interface StylistAnswers {
  bodyType?: BodyType;
  style?: StylePreference;
  budget?: number;
  event?: StylistEvent;
}

export interface StylistOutfitSuggestion {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  productIds: string[];
  totalPrice: number;
}
