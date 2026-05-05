import React from 'react';
import { Alert, Image, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';
import { PrimaryButton } from '../../components/PrimaryButton';
import { CountdownTimer } from '../../components/CountdownTimer';

import { groupBuyDeals } from '../../data/groupBuy';
import { formatPrice } from '../../utils/format';

import { colors, radius, shadows, spacing, typography } from '../../theme';

const VISIBLE_AVATARS = 5;

export default function GroupBuyScreen() {
  const deal = groupBuyDeals[0];
  const savings = deal.originalPrice - deal.groupPrice;
  const progress = Math.min(1, deal.currentInterested / deal.targetInterested);
  const remaining = Math.max(0, deal.targetInterested - deal.currentInterested);

  const visible = deal.participants.slice(0, VISIBLE_AVATARS);
  const extra = Math.max(0, deal.participants.length - VISIBLE_AVATARS);

  const handleShare = () => {
    Alert.alert('Link copied', 'Share this link with your friends to unlock the price.');
  };

  return (
    <View style={styles.root}>
      <ScreenContainer scroll background="white">
        <AppHeader variant="titled" title="GROUP BUY" />

        <View style={styles.heroWrap}>
          <LinearGradient
            colors={[colors.black, colors.blackSecondary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.hero}
          >
            <View style={styles.tagRed}>
              <Text style={styles.tagRedText}>GROUP BUY</Text>
            </View>

            <Image source={{ uri: deal.productImage }} style={styles.heroImage} />

            <Text style={styles.productName}>{deal.productName}</Text>

            <View style={styles.priceRow}>
              <Text style={styles.priceOld}>{formatPrice(deal.originalPrice)}</Text>
              <Text style={styles.priceNew}>{formatPrice(deal.groupPrice)}</Text>
            </View>

            <Text style={styles.savings}>
              Save {formatPrice(savings)} with the community
            </Text>
          </LinearGradient>
        </View>

        <View style={styles.section}>
          <Text style={styles.overline}>
            {deal.currentInterested} / {deal.targetInterested} people interested
          </Text>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
          </View>
          <Text style={styles.progressCaption}>
            {remaining} more to unlock the price
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>PARTICIPANTS</Text>
          <View style={styles.avatarsRow}>
            {visible.map((uri, idx) => (
              <Image
                key={`${uri}-${idx}`}
                source={{ uri }}
                style={[styles.avatar, { marginLeft: idx === 0 ? 0 : -spacing.sm }]}
              />
            ))}
            {extra > 0 ? (
              <View style={styles.morePill}>
                <Text style={styles.moreText}>+{extra} more</Text>
              </View>
            ) : null}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ENDS IN</Text>
          <CountdownTimer endsAt={deal.endsAt} variant="light" compact />
        </View>

        <View style={styles.bottomSpacer} />
      </ScreenContainer>

      <View style={styles.stickyBottom}>
        <PrimaryButton
          label="SHARE YOUR LINK"
          variant="primary"
          size="lg"
          onPress={handleShare}
          iconLeft={<Feather name="share-2" size={18} color={colors.white} />}
        />
        <Text style={styles.bottomCaption}>
          Invite more friends to unlock a lower price.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },

  heroWrap: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
  },
  hero: {
    borderRadius: radius.lg,
    padding: spacing.xl,
    ...shadows.premium,
  },
  tagRed: {
    alignSelf: 'flex-start',
    backgroundColor: colors.red,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
    marginBottom: spacing.base,
  },
  tagRedText: {
    ...typography.tag,
    color: colors.white,
  },
  heroImage: {
    width: '100%',
    height: 200,
    borderRadius: radius.md,
    backgroundColor: colors.blackSecondary,
    resizeMode: 'cover',
  },
  productName: {
    ...typography.h2,
    color: colors.white,
    marginTop: spacing.base,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  priceOld: {
    ...typography.body,
    color: colors.textTertiary,
    textDecorationLine: 'line-through',
  },
  priceNew: {
    ...typography.priceLarge,
    color: colors.gold,
    fontSize: 28,
  },
  savings: {
    ...typography.caption,
    color: colors.gold,
    marginTop: spacing.xs,
  },

  section: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    gap: spacing.sm,
  },
  overline: {
    ...typography.overline,
    color: colors.black,
  },
  sectionTitle: {
    ...typography.sectionTitle,
    marginBottom: spacing.sm,
  },
  progressTrack: {
    height: 10,
    borderRadius: radius.pill,
    backgroundColor: colors.cardBackground,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.red,
    borderRadius: radius.pill,
  },
  progressCaption: {
    ...typography.caption,
    color: colors.textSecondary,
  },

  avatarsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    borderWidth: 2,
    borderColor: colors.white,
    backgroundColor: colors.cardBackground,
  },
  morePill: {
    marginLeft: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    backgroundColor: colors.cardBackground,
  },
  moreText: {
    ...typography.label,
    color: colors.black,
  },

  bottomSpacer: {
    height: spacing.massive + spacing.xxl,
  },

  stickyBottom: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.base,
    paddingBottom: spacing.xl,
    backgroundColor: colors.white,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    gap: spacing.sm,
  },
  bottomCaption: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
