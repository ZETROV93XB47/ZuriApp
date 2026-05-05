import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';
import { ProductCategory } from '../types';

export type OnboardingStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
};

export type MainTabsParamList = {
  HomeTab: undefined;
  ShopTab: undefined;
  CommunityTab: undefined;
  StylistTab: undefined;
  ProfileTab: undefined;
};

export type RootStackParamList = {
  Onboarding: NavigatorScreenParams<OnboardingStackParamList>;
  MainTabs: NavigatorScreenParams<MainTabsParamList>;

  // Product flow
  NewArrivals: { category?: ProductCategory; title?: string } | undefined;
  ProductDetail: { productId: string };
  SizeFit: { productId: string };
  StyleWall: { productId?: string };
  ShopByPeople: undefined;
  OutfitDetails: { outfitId: string };

  // Cart / Checkout
  Cart: undefined;
  Checkout: undefined;
  OrderTracking: { orderId: string };

  // Community
  Challenges: undefined;
  ChallengeDetails: { challengeId: string };
  GroupBuy: undefined;
  CommunityDrop: undefined;

  // AI
  AIStylistQuestions: undefined;
  AIStylistResult: { suggestionId?: string } | undefined;
  NoThinkMode: undefined;

  // Profile / Account
  VIPLevels: undefined;
  Notifications: undefined;
  Favorites: undefined;
  Addresses: undefined;
  PaymentMethods: undefined;
  HelpSupport: undefined;
  Settings: undefined;

  // Misc
  Search: undefined;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

export type MainTabsScreenProps<T extends keyof MainTabsParamList> = CompositeScreenProps<
  BottomTabScreenProps<MainTabsParamList, T>,
  NativeStackScreenProps<RootStackParamList>
>;

export type OnboardingStackScreenProps<T extends keyof OnboardingStackParamList> =
  CompositeScreenProps<
    NativeStackScreenProps<OnboardingStackParamList, T>,
    NativeStackScreenProps<RootStackParamList>
  >;

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
