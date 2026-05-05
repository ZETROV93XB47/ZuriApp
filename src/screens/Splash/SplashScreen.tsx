import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Image,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors, spacing } from '../../theme';
import { heroImages } from '../../data/images';
import { OnboardingStackParamList } from '../../navigation/types';

type SplashNavigationProp = NativeStackNavigationProp<OnboardingStackParamList, 'Splash'>;

const FADE_DURATION = 1200;
const NAVIGATE_AFTER = 2200;

const SplashScreen: React.FC = () => {
  const navigation = useNavigation<SplashNavigationProp>();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: FADE_DURATION,
      useNativeDriver: true,
    }).start();

    const timer = setTimeout(() => {
      navigation.replace('Onboarding');
    }, NAVIGATE_AFTER);

    return () => clearTimeout(timer);
  }, [fadeAnim, navigation]);

  return (
    <SafeAreaView style={styles.root} edges={[]}>
      <Image
        source={{ uri: heroImages.splash }}
        style={StyleSheet.absoluteFillObject}
        resizeMode="cover"
      />
      <LinearGradient
        colors={['rgba(5,5,5,0.55)', 'rgba(5,5,5,0.85)', 'rgba(5,5,5,0.98)']}
        locations={[0, 0.55, 1]}
        style={StyleSheet.absoluteFillObject}
      />

      <View style={styles.content}>
        <Animated.View style={[styles.logoWrap, { opacity: fadeAnim }]}>
          <Text style={styles.logo}>ZURY</Text>
          <Text style={styles.logoSub}>CLIENT</Text>
        </Animated.View>

        <Animated.View style={[styles.sloganWrap, { opacity: fadeAnim }]}>
          <View style={styles.sloganLine} />
          <Text style={styles.slogan}>STYLE.  COMMUNITY.  IDENTITY.</Text>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.black,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.huge,
    paddingBottom: spacing.xxxl,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    fontSize: 38,
    fontWeight: '800',
    letterSpacing: 12,
    color: colors.white,
    textTransform: 'uppercase',
  },
  logoSub: {
    marginTop: spacing.sm,
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 10,
    color: colors.white,
    textTransform: 'uppercase',
    opacity: 0.85,
  },
  sloganWrap: {
    alignItems: 'center',
    gap: spacing.base,
  },
  sloganLine: {
    width: 32,
    height: 1,
    backgroundColor: colors.white,
    opacity: 0.6,
  },
  slogan: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 4,
    color: colors.white,
    textTransform: 'uppercase',
  },
});

export default SplashScreen;
