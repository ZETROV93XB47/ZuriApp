import React, { useCallback, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { PrimaryButton } from '../../components/PrimaryButton';
import { useAuth } from '../../context/AuthContext';
import { colors, radius, spacing, typography } from '../../theme';
import { OnboardingStackParamList } from '../../navigation/types';

type LoginNavigationProp = NativeStackNavigationProp<OnboardingStackParamList, 'Login'>;

const LOADING_DELAY_MS = 600;

const LoginScreen: React.FC = () => {
  const navigation = useNavigation<LoginNavigationProp>();
  const { login } = useAuth();
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleSignIn = useCallback(async (): Promise<void> => {
    if (loading) return;
    setLoading(true);
    await new Promise<void>((resolve) => setTimeout(resolve, LOADING_DELAY_MS));
    try {
      await login(email, password);
    } finally {
      setLoading(false);
    }
  }, [email, password, login, loading]);

  const handleSignUp = useCallback(async (): Promise<void> => {
    await login(email, password);
  }, [email, password, login]);

  const handleBack = useCallback((): void => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  }, [navigation]);

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.headerRow}>
            <Pressable
              onPress={handleBack}
              hitSlop={12}
              style={styles.backButton}
              accessibilityRole="button"
              accessibilityLabel="Go back"
            >
              <Ionicons name="chevron-back" size={24} color={colors.black} />
            </Pressable>
            <Text style={styles.logo}>ZURY</Text>
            <View style={styles.backButton} />
          </View>

          <View style={styles.intro}>
            <Text style={styles.title}>Welcome back</Text>
            <Text style={styles.subtitle}>Sign in to continue your journey.</Text>
          </View>

          <View style={styles.form}>
            <View style={styles.inputWrap}>
              <Feather
                name="mail"
                size={18}
                color={colors.textSecondary}
                style={styles.inputIcon}
              />
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="Email address"
                placeholderTextColor={colors.textSecondary}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                style={styles.input}
              />
            </View>

            <View style={styles.inputWrap}>
              <Feather
                name="lock"
                size={18}
                color={colors.textSecondary}
                style={styles.inputIcon}
              />
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Password"
                placeholderTextColor={colors.textSecondary}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                style={styles.input}
              />
            </View>

            <Pressable style={styles.forgotWrap} hitSlop={8}>
              <Text style={styles.forgot}>Forgot password?</Text>
            </Pressable>

            <PrimaryButton
              label="SIGN IN"
              variant="primary"
              size="lg"
              loading={loading}
              onPress={handleSignIn}
              style={styles.signIn}
            />
          </View>

          <View style={styles.separatorRow}>
            <View style={styles.separator} />
            <Text style={styles.separatorLabel}>OR</Text>
            <View style={styles.separator} />
          </View>

          <View style={styles.socials}>
            <PrimaryButton
              label="Continue with Apple"
              variant="primary"
              size="lg"
              onPress={handleSignIn}
              iconLeft={<Ionicons name="logo-apple" size={18} color={colors.white} />}
            />
            <PrimaryButton
              label="Continue with Google"
              variant="secondary"
              size="lg"
              onPress={handleSignIn}
              iconLeft={<Ionicons name="logo-google" size={18} color={colors.black} />}
            />
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Don&apos;t have an account? </Text>
            <Pressable onPress={handleSignUp} hitSlop={8}>
              <Text style={styles.footerLink}>Sign up</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.white,
  },
  flex: {
    flex: 1,
  },
  scroll: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    ...typography.logo,
  },
  intro: {
    marginTop: spacing.xl,
    marginBottom: spacing.xxl,
  },
  title: {
    ...typography.h1,
    fontSize: 30,
    lineHeight: 34,
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
  form: {
    gap: spacing.md,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    borderRadius: radius.sm,
    height: 52,
    paddingHorizontal: spacing.base,
  },
  inputIcon: {
    marginRight: spacing.md,
  },
  input: {
    flex: 1,
    height: '100%',
    fontSize: 14,
    color: colors.black,
    padding: 0,
  },
  forgotWrap: {
    alignSelf: 'flex-end',
    paddingVertical: spacing.xs,
  },
  forgot: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.red,
    letterSpacing: 0.3,
  },
  signIn: {
    marginTop: spacing.base,
  },
  separatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.xl,
    gap: spacing.md,
  },
  separator: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  separatorLabel: {
    ...typography.overline,
    color: colors.textSecondary,
    letterSpacing: 2,
  },
  socials: {
    gap: spacing.md,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.xxl,
  },
  footerText: {
    ...typography.body,
    color: colors.textSecondary,
  },
  footerLink: {
    ...typography.body,
    color: colors.red,
    fontWeight: '700',
  },
});

export default LoginScreen;
