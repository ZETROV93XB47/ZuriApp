import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';
import { SearchBar } from '../../components/SearchBar';
import { Accordion } from '../../components/Accordion';
import { PrimaryButton } from '../../components/PrimaryButton';

import { colors, radius, spacing, typography } from '../../theme';

interface QuickLink {
  key: string;
  label: string;
  icon: keyof typeof Feather.glyphMap;
}

interface FaqItem {
  question: string;
  answer: string;
}

interface ContactRow {
  key: string;
  icon: keyof typeof Feather.glyphMap;
  label: string;
  value?: string;
  online?: boolean;
  onPress: () => void;
}

const QUICK_LINKS: QuickLink[] = [
  { key: 'track', label: 'Track my order', icon: 'package' },
  { key: 'returns', label: 'Returns & refunds', icon: 'refresh-cw' },
  { key: 'shipping', label: 'Shipping info', icon: 'truck' },
  { key: 'size', label: 'Size guide', icon: 'maximize-2' },
];

const FAQ: FaqItem[] = [
  {
    question: 'How do I track my order?',
    answer: 'You can track your order from the Orders section in your profile.',
  },
  {
    question: 'What is your return policy?',
    answer: 'Returns are free within 30 days.',
  },
  {
    question: 'How long does shipping take?',
    answer: 'Standard delivery takes 3-5 business days.',
  },
  {
    question: 'How do I become a VIP?',
    answer: 'Earn 500 points to reach Silver, 1000 for Gold, 2000 for Elite.',
  },
];

export default function HelpSupportScreen() {
  const [search, setSearch] = useState<string>('');

  const handleQuickLink = (link: QuickLink) => {
    Alert.alert(link.label, 'This help section is mocked for the MVP.');
  };

  const handleStartChat = () => {
    Alert.alert('Live chat', 'Connecting you to an agent (mock).');
  };

  const contactRows: ContactRow[] = [
    {
      key: 'chat',
      icon: 'message-circle',
      label: 'Live chat',
      online: true,
      onPress: handleStartChat,
    },
    {
      key: 'email',
      icon: 'mail',
      label: 'Email us',
      value: 'support@zury.com',
      onPress: () => Alert.alert('Email', 'Opening mailto:support@zury.com (mock).'),
    },
  ];

  return (
    <ScreenContainer scroll background="white">
      <AppHeader variant="titled" title="HELP & SUPPORT" />

      <View style={styles.searchWrap}>
        <SearchBar
          placeholder="Search help"
          value={search}
          onChange={setSearch}
          onClear={() => setSearch('')}
        />
      </View>

      {/* QUICK LINKS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>QUICK LINKS</Text>
        <View style={styles.grid}>
          {QUICK_LINKS.map((link) => (
            <Pressable
              key={link.key}
              onPress={() => handleQuickLink(link)}
              style={({ pressed }) => [styles.gridCard, pressed && styles.pressed]}
            >
              <Feather name={link.icon} size={24} color={colors.red} />
              <Text style={styles.gridLabel}>{link.label}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* FAQ */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>FAQ</Text>
        <View style={styles.faqWrap}>
          {FAQ.map((item) => (
            <Accordion key={item.question} title={item.question}>
              <Text style={styles.faqAnswer}>{item.answer}</Text>
            </Accordion>
          ))}
        </View>
      </View>

      {/* CONTACT */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>CONTACT</Text>
        <View style={styles.contactCard}>
          {contactRows.map((row, idx) => (
            <Pressable
              key={row.key}
              onPress={row.onPress}
              style={({ pressed }) => [
                styles.contactRow,
                idx === contactRows.length - 1 && styles.contactRowLast,
                pressed && styles.pressed,
              ]}
            >
              <View style={styles.contactLeft}>
                <Feather name={row.icon} size={18} color={colors.black} />
                <Text style={styles.contactLabel}>{row.label}</Text>
              </View>
              <View style={styles.contactRight}>
                {row.online ? (
                  <View style={styles.onlineCluster}>
                    <View style={styles.onlineDot} />
                    <Text style={styles.onlineText}>Online</Text>
                  </View>
                ) : null}
                {row.value ? <Text style={styles.contactValue}>{row.value}</Text> : null}
                <Feather name="chevron-right" size={18} color={colors.textSecondary} />
              </View>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.cta}>
        <PrimaryButton
          label="START LIVE CHAT"
          variant="red"
          size="lg"
          iconLeft={<Feather name="message-circle" size={18} color={colors.white} />}
          onPress={handleStartChat}
        />
      </View>

      <View style={styles.bottomSpacer} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  searchWrap: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  section: {
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xl,
  },
  sectionTitle: {
    ...typography.sectionTitle,
    fontSize: 12,
    letterSpacing: 1.4,
    marginBottom: spacing.base,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.base,
  },
  gridCard: {
    flexBasis: '48%',
    flexGrow: 1,
    height: 100,
    backgroundColor: colors.cardBackground,
    borderRadius: radius.md,
    padding: spacing.base,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  gridLabel: {
    ...typography.sectionTitle,
    fontSize: 11,
    letterSpacing: 1.2,
    textAlign: 'center',
  },
  faqWrap: {
    backgroundColor: colors.cardBackground,
    borderRadius: radius.md,
    paddingHorizontal: spacing.base,
  },
  faqAnswer: {
    ...typography.body,
    color: colors.textSecondary,
  },
  contactCard: {
    backgroundColor: colors.cardBackground,
    borderRadius: radius.md,
    paddingHorizontal: spacing.base,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.base,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  contactRowLast: {
    borderBottomWidth: 0,
  },
  contactLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.base,
  },
  contactLabel: {
    ...typography.body,
    fontSize: 15,
  },
  contactRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  contactValue: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  onlineCluster: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.success,
  },
  onlineText: {
    ...typography.caption,
    color: colors.success,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.6,
  },
  cta: {
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xl,
  },
  bottomSpacer: {
    height: spacing.huge,
  },
});
