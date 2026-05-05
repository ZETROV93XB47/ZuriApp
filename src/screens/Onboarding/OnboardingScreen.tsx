import React, { useCallback, useRef, useState } from 'react';
import {
  Dimensions,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { PrimaryButton } from '../../components/PrimaryButton';
import { colors, spacing, typography } from '../../theme';
import { heroImages } from '../../data/images';
import { OnboardingStackParamList } from '../../navigation/types';

type OnboardingNavigationProp = NativeStackNavigationProp<
  OnboardingStackParamList,
  'Onboarding'
>;

interface Slide {
  key: string;
  image: string;
  title: string;
  subtitle: string;
}

const SLIDES: ReadonlyArray<Slide> = [
  {
    key: 'welcome',
    image: heroImages.onboarding1,
    title: 'Welcome to Zury Client',
    subtitle: 'The fashion community where style meets identity.',
  },
  {
    key: 'shop',
    image: heroImages.onboarding2,
    title: 'Shop the look',
    subtitle: 'Real people, real outfits, instantly shoppable.',
  },
  {
    key: 'stylist',
    image: heroImages.onboarding3,
    title: 'Your AI stylist',
    subtitle: 'Personalized looks for every moment.',
  },
];

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const OnboardingScreen: React.FC = () => {
  const navigation = useNavigation<OnboardingNavigationProp>();
  const scrollRef = useRef<ScrollView>(null);
  const [index, setIndex] = useState<number>(0);

  const onScroll = useCallback((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const x = e.nativeEvent.contentOffset.x;
    const next = Math.round(x / SCREEN_WIDTH);
    if (next !== index) {
      setIndex(next);
    }
  }, [index]);

  const handlePress = useCallback(() => {
    if (index < SLIDES.length - 1) {
      const target = index + 1;
      scrollRef.current?.scrollTo({ x: target * SCREEN_WIDTH, animated: true });
      setIndex(target);
    } else {
      navigation.replace('Login');
    }
  }, [index, navigation]);

  const isLast = index === SLIDES.length - 1;

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
      >
        {SLIDES.map((slide) => (
          <View key={slide.key} style={styles.slide}>
            <Image
              source={{ uri: slide.image }}
              style={StyleSheet.absoluteFillObject}
              resizeMode="cover"
            />
            <LinearGradient
              colors={['rgba(0,0,0,0.45)', 'rgba(0,0,0,0)', 'rgba(255,255,255,0.0)', 'rgba(255,255,255,0.95)']}
              locations={[0, 0.25, 0.55, 1]}
              style={StyleSheet.absoluteFillObject}
            />
          </View>
        ))}
      </ScrollView>

      <View pointerEvents="box-none" style={styles.topOverlay}>
        <Text style={styles.logo}>ZURY</Text>
      </View>

      <View pointerEvents="box-none" style={styles.bottomOverlay}>
        <View style={styles.bottomCard}>
          <View style={styles.dots}>
            {SLIDES.map((s, i) => (
              <View
                key={s.key}
                style={[styles.dot, i === index && styles.dotActive]}
              />
            ))}
          </View>

          <Text style={styles.title}>{SLIDES[index].title}</Text>
          <Text style={styles.subtitle}>{SLIDES[index].subtitle}</Text>

          <PrimaryButton
            label={isLast ? 'GET STARTED' : 'NEXT'}
            variant="primary"
            size="lg"
            onPress={handlePress}
            style={styles.cta}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.black,
  },
  slide: {
    width: SCREEN_WIDTH,
    height: '100%',
  },
  topOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingTop: spacing.xxl,
    alignItems: 'center',
  },
  logo: {
    ...typography.logo,
    color: colors.white,
  },
  bottomOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  bottomCard: {
    backgroundColor: colors.white,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxl,
    alignItems: 'center',
  },
  dots: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.borderStrong,
  },
  dotActive: {
    width: 22,
    backgroundColor: colors.black,
  },
  title: {
    ...typography.h1,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xl,
    paddingHorizontal: spacing.base,
  },
  cta: {
    width: '100%',
  },
});

export default OnboardingScreen;
