import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { OnboardingStack } from './OnboardingStack';
import { MainTabs } from './MainTabs';
import { useAuth } from '../context/AuthContext';
import { colors } from '../theme';

import NewArrivalsScreen from '../screens/Shop/NewArrivalsScreen';
import ProductDetailScreen from '../screens/Product/ProductDetailScreen';
import SizeFitScreen from '../screens/Product/SizeFitScreen';
import StyleWallScreen from '../screens/Product/StyleWallScreen';
import ShopByPeopleScreen from '../screens/Product/ShopByPeopleScreen';
import OutfitDetailsScreen from '../screens/Product/OutfitDetailsScreen';
import CartScreen from '../screens/Cart/CartScreen';
import CheckoutScreen from '../screens/Cart/CheckoutScreen';
import OrderTrackingScreen from '../screens/Cart/OrderTrackingScreen';
import ChallengesScreen from '../screens/Community/ChallengesScreen';
import ChallengeDetailsScreen from '../screens/Community/ChallengeDetailsScreen';
import GroupBuyScreen from '../screens/Community/GroupBuyScreen';
import CommunityDropScreen from '../screens/Community/CommunityDropScreen';
import AIStylistQuestionsScreen from '../screens/AIStylist/AIStylistQuestionsScreen';
import AIStylistResultScreen from '../screens/AIStylist/AIStylistResultScreen';
import NoThinkModeScreen from '../screens/AIStylist/NoThinkModeScreen';
import VIPLevelsScreen from '../screens/Profile/VIPLevelsScreen';
import NotificationsScreen from '../screens/Profile/NotificationsScreen';
import FavoritesScreen from '../screens/Profile/FavoritesScreen';
import AddressesScreen from '../screens/Profile/AddressesScreen';
import PaymentMethodsScreen from '../screens/Profile/PaymentMethodsScreen';
import HelpSupportScreen from '../screens/Profile/HelpSupportScreen';
import SettingsScreen from '../screens/Profile/SettingsScreen';
import SearchScreen from '../screens/Search/SearchScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.white,
    primary: colors.black,
    card: colors.white,
    text: colors.black,
    border: colors.border,
    notification: colors.red,
  },
};

export const RootNavigator: React.FC = () => {
  const { state } = useAuth();

  if (state === 'LOADING') {
    return (
      <View style={styles.loader}>
        <ActivityIndicator color={colors.black} />
      </View>
    );
  }

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        screenOptions={{ headerShown: false, animation: 'slide_from_right', contentStyle: { backgroundColor: colors.white } }}
      >
        {state !== 'AUTHENTICATED' ? (
          <Stack.Screen name="Onboarding" component={OnboardingStack} options={{ animation: 'fade' }} />
        ) : (
          <>
            <Stack.Screen name="MainTabs" component={MainTabs} />
            <Stack.Screen name="NewArrivals" component={NewArrivalsScreen} />
            <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
            <Stack.Screen name="SizeFit" component={SizeFitScreen} options={{ presentation: 'modal' }} />
            <Stack.Screen name="StyleWall" component={StyleWallScreen} />
            <Stack.Screen name="ShopByPeople" component={ShopByPeopleScreen} />
            <Stack.Screen name="OutfitDetails" component={OutfitDetailsScreen} />
            <Stack.Screen name="Cart" component={CartScreen} />
            <Stack.Screen name="Checkout" component={CheckoutScreen} />
            <Stack.Screen name="OrderTracking" component={OrderTrackingScreen} />
            <Stack.Screen name="Challenges" component={ChallengesScreen} />
            <Stack.Screen name="ChallengeDetails" component={ChallengeDetailsScreen} />
            <Stack.Screen name="GroupBuy" component={GroupBuyScreen} />
            <Stack.Screen name="CommunityDrop" component={CommunityDropScreen} />
            <Stack.Screen name="AIStylistQuestions" component={AIStylistQuestionsScreen} />
            <Stack.Screen name="AIStylistResult" component={AIStylistResultScreen} />
            <Stack.Screen name="NoThinkMode" component={NoThinkModeScreen} />
            <Stack.Screen name="VIPLevels" component={VIPLevelsScreen} />
            <Stack.Screen name="Notifications" component={NotificationsScreen} />
            <Stack.Screen name="Favorites" component={FavoritesScreen} />
            <Stack.Screen name="Addresses" component={AddressesScreen} />
            <Stack.Screen name="PaymentMethods" component={PaymentMethodsScreen} />
            <Stack.Screen name="HelpSupport" component={HelpSupportScreen} />
            <Stack.Screen name="Settings" component={SettingsScreen} />
            <Stack.Screen name="Search" component={SearchScreen} options={{ presentation: 'modal' }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  loader: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.white },
});
