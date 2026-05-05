import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MainTabsParamList } from './types';
import { BottomTabBar } from '../components/BottomTabBar';
import HomeScreen from '../screens/Home/HomeScreen';
import ShopScreen from '../screens/Shop/ShopScreen';
import CommunityFeedScreen from '../screens/Community/CommunityFeedScreen';
import AIStylistRootScreen from '../screens/AIStylist/AIStylistRootScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';

const Tab = createBottomTabNavigator<MainTabsParamList>();

export const MainTabs: React.FC = () => (
  <Tab.Navigator
    screenOptions={{ headerShown: false }}
    tabBar={(props) => <BottomTabBar {...props} />}
    initialRouteName="HomeTab"
  >
    <Tab.Screen name="HomeTab" component={HomeScreen} />
    <Tab.Screen name="ShopTab" component={ShopScreen} />
    <Tab.Screen name="CommunityTab" component={CommunityFeedScreen} />
    <Tab.Screen name="StylistTab" component={AIStylistRootScreen} />
    <Tab.Screen name="ProfileTab" component={ProfileScreen} />
  </Tab.Navigator>
);
