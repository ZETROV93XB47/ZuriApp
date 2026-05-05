import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';
import { ProfileMenuItem } from '../../components/ProfileMenuItem';

import { useAuth } from '../../context/AuthContext';
import { colors, radius, spacing, typography } from '../../theme';

export default function SettingsScreen() {
  const { logout, resetOnboarding } = useAuth();
  const [pushEnabled, setPushEnabled] = useState<boolean>(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState<boolean>(false);

  const showMockAlert = (title: string) => {
    Alert.alert(title, 'This action is mocked for the MVP.');
  };

  const handleResetOnboarding = () => {
    void resetOnboarding().then(() => {
      Alert.alert('Onboarding reset', 'Restart the app to see onboarding.');
    });
  };

  const handleLogout = () => {
    void logout();
  };

  return (
    <ScreenContainer scroll background="white">
      <AppHeader variant="titled" title="SETTINGS" />

      {/* ACCOUNT */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>ACCOUNT</Text>
        <View style={styles.card}>
          <ProfileMenuItem
            icon="user"
            label="Account information"
            onPress={() => showMockAlert('Account information')}
          />
          <ProfileMenuItem
            icon="shield"
            label="Privacy & Security"
            onPress={() => showMockAlert('Privacy & Security')}
          />
        </View>
      </View>

      {/* PREFERENCES */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>PREFERENCES</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Push notifications</Text>
            <Switch
              value={pushEnabled}
              onValueChange={setPushEnabled}
              trackColor={{ false: colors.borderStrong, true: colors.red }}
              thumbColor={colors.white}
            />
          </View>

          <Pressable
            onPress={() => showMockAlert('Language')}
            style={({ pressed }) => [styles.row, pressed && styles.pressed]}
          >
            <Text style={styles.rowLabel}>Language</Text>
            <View style={styles.rowRight}>
              <Text style={styles.rowValue}>English</Text>
              <Feather name="chevron-right" size={18} color={colors.textSecondary} />
            </View>
          </Pressable>

          <Pressable
            onPress={() => showMockAlert('Currency')}
            style={({ pressed }) => [styles.row, pressed && styles.pressed]}
          >
            <Text style={styles.rowLabel}>Currency</Text>
            <View style={styles.rowRight}>
              <Text style={styles.rowValue}>EUR (€)</Text>
              <Feather name="chevron-right" size={18} color={colors.textSecondary} />
            </View>
          </Pressable>

          <View style={[styles.row, styles.rowLast]}>
            <Text style={styles.rowLabel}>Dark mode</Text>
            <Switch
              value={darkModeEnabled}
              onValueChange={setDarkModeEnabled}
              trackColor={{ false: colors.borderStrong, true: colors.red }}
              thumbColor={colors.white}
            />
          </View>
        </View>
      </View>

      {/* ABOUT */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>ABOUT</Text>
        <View style={styles.card}>
          <ProfileMenuItem
            icon="info"
            label="About Zury"
            onPress={() => showMockAlert('About Zury')}
          />
          <ProfileMenuItem
            icon="file-text"
            label="Terms & Conditions"
            onPress={() => showMockAlert('Terms & Conditions')}
          />
          <ProfileMenuItem
            icon="lock"
            label="Privacy Policy"
            onPress={() => showMockAlert('Privacy Policy')}
          />
        </View>
      </View>

      {/* DEVELOPER */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>DEVELOPER</Text>
        <View style={styles.card}>
          <ProfileMenuItem
            icon="refresh-ccw"
            label="Reset onboarding"
            onPress={handleResetOnboarding}
          />
        </View>
      </View>

      {/* LOGOUT */}
      <View style={styles.logoutWrap}>
        <Pressable
          onPress={handleLogout}
          style={({ pressed }) => [styles.logoutBtn, pressed && styles.pressed]}
          accessibilityRole="button"
        >
          <Text style={styles.logoutLabel}>LOG OUT</Text>
        </Pressable>
      </View>

      <View style={styles.footer}>
        <Text style={styles.version}>Zury Client v1.0.0</Text>
      </View>

      <View style={styles.bottomSpacer} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xl,
  },
  sectionTitle: {
    ...typography.sectionTitle,
    fontSize: 12,
    letterSpacing: 1.4,
    marginBottom: spacing.sm,
  },
  card: {
    backgroundColor: colors.cardBackground,
    borderRadius: radius.md,
    paddingHorizontal: spacing.base,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.base,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  rowLast: {
    borderBottomWidth: 0,
  },
  rowLabel: {
    ...typography.body,
    fontSize: 15,
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  rowValue: {
    ...typography.body,
    fontSize: 14,
    color: colors.textSecondary,
  },
  pressed: {
    opacity: 0.6,
  },
  logoutWrap: {
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xl,
  },
  logoutBtn: {
    height: 58,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.red,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutLabel: {
    ...typography.buttonLarge,
    color: colors.red,
    letterSpacing: 1.4,
  },
  footer: {
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  version: {
    ...typography.caption,
    color: colors.textTertiary,
  },
  bottomSpacer: {
    height: spacing.huge,
  },
});
