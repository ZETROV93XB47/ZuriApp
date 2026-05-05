import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather, FontAwesome5 } from '@expo/vector-icons';

import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';
import { EmptyState } from '../../components/EmptyState';

import { notifications as mockNotifications } from '../../data/notifications';
import { AppNotification, NotificationKind } from '../../types';
import { colors, radius, spacing, typography } from '../../theme';

interface KindStyle {
  background: string;
  iconColor: string;
}

const KIND_STYLE: Record<NotificationKind, KindStyle> = {
  restock: { background: colors.redSoft, iconColor: colors.red },
  recommendation: { background: colors.cardBackground, iconColor: colors.black },
  vip: { background: colors.goldSoft, iconColor: colors.gold },
  challenge: { background: colors.red, iconColor: colors.white },
  order: { background: colors.cardBackground, iconColor: colors.black },
  community: { background: colors.cardBackground, iconColor: colors.black },
};

const FEATHER_KIND_ICON: Record<
  Exclude<NotificationKind, 'vip'>,
  keyof typeof Feather.glyphMap
> = {
  restock: 'refresh-cw',
  recommendation: 'star',
  challenge: 'zap',
  order: 'package',
  community: 'users',
};

const formatTimeAgo = (iso: string, nowMs: number): string => {
  const diff = Math.max(0, nowMs - new Date(iso).getTime());
  const minutes = Math.floor(diff / (1000 * 60));
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  const weeks = Math.floor(days / 7);
  return `${weeks}w ago`;
};

interface NotificationRowProps {
  item: AppNotification;
  nowMs: number;
  onPress: (id: string) => void;
}

const NotificationRow: React.FC<NotificationRowProps> = ({ item, nowMs, onPress }) => {
  const style = KIND_STYLE[item.kind];
  return (
    <Pressable
      onPress={() => onPress(item.id)}
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
    >
      <View style={[styles.iconWrap, { backgroundColor: style.background }]}>
        {item.kind === 'vip' ? (
          <FontAwesome5 name="crown" size={16} color={style.iconColor} />
        ) : (
          <Feather
            name={FEATHER_KIND_ICON[item.kind]}
            size={18}
            color={style.iconColor}
          />
        )}
      </View>
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.message} numberOfLines={2}>
          {item.message}
        </Text>
        <Text style={styles.time}>{formatTimeAgo(item.createdAt, nowMs)}</Text>
      </View>
      {!item.read && <View style={styles.unreadDot} />}
    </Pressable>
  );
};

export default function NotificationsScreen() {
  const [items, setItems] = useState<AppNotification[]>(mockNotifications);
  const nowMs = useMemo(() => Date.now(), []);

  const markOneRead = (id: string) => {
    setItems((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  };

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const hasUnread = items.some((n) => !n.read);

  return (
    <ScreenContainer background="white" noPadding>
      <AppHeader variant="titled" title="NOTIFICATIONS" />

      {items.length > 0 && (
        <View style={styles.actionsRow}>
          <Pressable
            onPress={markAllRead}
            disabled={!hasUnread}
            hitSlop={6}
            accessibilityRole="button"
          >
            <Text style={[styles.actionLink, !hasUnread && styles.actionLinkDisabled]}>
              Mark all as read
            </Text>
          </Pressable>
        </View>
      )}

      {items.length === 0 ? (
        <View style={styles.emptyWrap}>
          <EmptyState
            icon="bell"
            title="No notifications"
            message="You're all caught up. We'll let you know when something happens."
          />
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(n) => n.id}
          renderItem={({ item }) => (
            <NotificationRow item={item} nowMs={nowMs} onPress={markOneRead} />
          )}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          showsVerticalScrollIndicator={false}
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  actionsRow: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.base,
    paddingBottom: spacing.sm,
    alignItems: 'flex-end',
  },
  actionLink: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.red,
    letterSpacing: 0.4,
  },
  actionLinkDisabled: {
    color: colors.textTertiary,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.huge,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.base,
    gap: spacing.base,
  },
  rowPressed: {
    opacity: 0.7,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    gap: spacing.xxs,
  },
  title: {
    ...typography.body,
    fontSize: 14,
    fontWeight: '700',
  },
  message: {
    ...typography.caption,
    color: colors.textSecondary,
    fontSize: 12,
    lineHeight: 16,
  },
  time: {
    ...typography.caption,
    color: colors.textTertiary,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.red,
    marginLeft: spacing.sm,
  },
  emptyWrap: {
    flex: 1,
  },
});
