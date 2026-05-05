import React, { useMemo, useState } from 'react';
import {
  Alert,
  Dimensions,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ScreenContainer } from '../../components/ScreenContainer';
import { AppHeader } from '../../components/AppHeader';

import { communityPosts } from '../../data/posts';
import { outfits } from '../../data/outfits';
import { formatCount } from '../../utils/format';

import { CommunityPost } from '../../types';
import { RootStackParamList } from '../../navigation/types';
import { colors, radius, spacing, typography } from '../../theme';

type FeedNavigation = NativeStackNavigationProp<RootStackParamList>;
type FeedTab = 'forYou' | 'following';

const SCREEN_WIDTH = Dimensions.get('window').width;
const POST_IMAGE_HEIGHT = SCREEN_WIDTH * 1.2;
const AVATAR_SIZE = 32;
const FAB_SIZE = 56;

const formatTimeAgo = (iso: string): string => {
  const diffMs = Date.now() - new Date(iso).getTime();
  const minutes = Math.floor(diffMs / (1000 * 60));
  if (minutes < 60) return `${Math.max(1, minutes)}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  const weeks = Math.floor(days / 7);
  return `${weeks}w ago`;
};

interface PostCardProps {
  post: CommunityPost;
  outfitId: string | null;
  onOpenOutfit: (outfitId: string) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, outfitId, onOpenOutfit }) => {
  const [liked, setLiked] = useState<boolean>(!!post.isLiked);
  const [saved, setSaved] = useState<boolean>(!!post.isSaved);

  const likeCount = liked && !post.isLiked
    ? post.likes + 1
    : !liked && post.isLiked
      ? Math.max(0, post.likes - 1)
      : post.likes;

  return (
    <View style={styles.postCard}>
      <View style={styles.postHeader}>
        <Image source={{ uri: post.user.avatar }} style={styles.avatar} />
        <View style={styles.postHeaderText}>
          <Text style={styles.username} numberOfLines={1}>
            {post.user.username}
          </Text>
          <Text style={styles.location} numberOfLines={1}>
            {post.location}
          </Text>
        </View>
        <Pressable hitSlop={8} style={styles.moreBtn} onPress={() => undefined}>
          <Feather name="more-horizontal" size={20} color={colors.black} />
        </Pressable>
      </View>

      <Image source={{ uri: post.image }} style={styles.postImage} />

      <View style={styles.actionsRow}>
        <Pressable
          onPress={() => setLiked((v) => !v)}
          hitSlop={6}
          style={styles.actionItem}
        >
          <Feather
            name="heart"
            size={22}
            color={liked ? colors.red : colors.black}
          />
          <Text style={styles.actionCount}>{formatCount(likeCount)}</Text>
        </Pressable>

        <Pressable hitSlop={6} style={styles.actionItem} onPress={() => undefined}>
          <Feather name="message-circle" size={22} color={colors.black} />
          <Text style={styles.actionCount}>{formatCount(post.comments)}</Text>
        </Pressable>

        <Pressable hitSlop={6} style={styles.actionItem} onPress={() => undefined}>
          <Feather name="send" size={22} color={colors.black} />
        </Pressable>

        <View style={styles.actionsSpacer} />

        <Pressable
          hitSlop={6}
          style={styles.actionItem}
          onPress={() => setSaved((v) => !v)}
        >
          <Feather
            name="bookmark"
            size={22}
            color={saved ? colors.black : colors.black}
            style={{ opacity: saved ? 1 : 0.85 }}
          />
        </Pressable>
      </View>

      <View style={styles.captionBlock}>
        <Text numberOfLines={2} style={styles.captionText}>
          <Text style={styles.captionUsername}>{post.user.username} </Text>
          {post.caption}
        </Text>
        {post.hashtags.length > 0 ? (
          <Text numberOfLines={1} style={styles.hashtags}>
            {post.hashtags.join(' ')}
          </Text>
        ) : null}
        <Text style={styles.timeAgo}>{formatTimeAgo(post.createdAt)}</Text>
      </View>

      {outfitId ? (
        <Pressable
          onPress={() => onOpenOutfit(outfitId)}
          style={styles.shoppableRow}
          hitSlop={6}
        >
          <Text style={styles.shoppableText}>View shoppable look</Text>
          <Feather name="arrow-right" size={16} color={colors.black} />
        </Pressable>
      ) : null}
    </View>
  );
};

export default function CommunityFeedScreen() {
  const navigation = useNavigation<FeedNavigation>();
  const [activeTab, setActiveTab] = useState<FeedTab>('forYou');

  const visiblePosts = useMemo<CommunityPost[]>(() => {
    if (activeTab === 'following') {
      return communityPosts.filter((p) => p.user.isFollowed);
    }
    return communityPosts;
  }, [activeTab]);

  const goToOutfit = (outfitId: string) => {
    navigation.navigate('OutfitDetails', { outfitId });
  };

  const handleAddPost = () => {
    Alert.alert('Share your style', 'Post creation coming soon.');
  };

  const outfitIdForPost = (post: CommunityPost): string | null => {
    if (post.productTags.length === 0) return null;
    const index = communityPosts.findIndex((p) => p.id === post.id);
    if (index < 0) return null;
    const outfit = outfits[index];
    return outfit ? outfit.id : null;
  };

  return (
    <View style={styles.root}>
      <ScreenContainer scroll background="white">
        <AppHeader />

        <View style={styles.tabsRow}>
          <Pressable
            onPress={() => setActiveTab('forYou')}
            style={styles.tabBtn}
            hitSlop={6}
          >
            <Text
              style={[
                styles.tabLabel,
                activeTab === 'forYou' && styles.tabLabelActive,
              ]}
            >
              Pour vous
            </Text>
            <View
              style={[
                styles.tabUnderline,
                activeTab === 'forYou' && styles.tabUnderlineActive,
              ]}
            />
          </Pressable>
          <Pressable
            onPress={() => setActiveTab('following')}
            style={styles.tabBtn}
            hitSlop={6}
          >
            <Text
              style={[
                styles.tabLabel,
                activeTab === 'following' && styles.tabLabelActive,
              ]}
            >
              Abonnements
            </Text>
            <View
              style={[
                styles.tabUnderline,
                activeTab === 'following' && styles.tabUnderlineActive,
              ]}
            />
          </Pressable>
        </View>

        <View style={styles.feed}>
          {visiblePosts.map((post, index) => (
            <View key={post.id} style={styles.postWrapper}>
              <PostCard
                post={post}
                outfitId={outfitIdForPost(post)}
                onOpenOutfit={goToOutfit}
              />
              {index < visiblePosts.length - 1 ? <View style={styles.divider} /> : null}
            </View>
          ))}
        </View>

        <View style={styles.bottomSpacer} />
      </ScreenContainer>

      <Pressable onPress={handleAddPost} style={styles.fab} hitSlop={6}>
        <Feather name="plus" size={26} color={colors.white} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },

  tabsRow: {
    flexDirection: 'row',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  tabBtn: {
    flex: 1,
    alignItems: 'center',
    paddingTop: spacing.sm,
  },
  tabLabel: {
    ...typography.body,
    fontSize: 14,
    fontWeight: '500',
    color: colors.textSecondary,
    paddingBottom: spacing.sm,
  },
  tabLabelActive: {
    color: colors.black,
    fontWeight: '700',
  },
  tabUnderline: {
    height: 2,
    width: '40%',
    backgroundColor: colors.transparent,
  },
  tabUnderlineActive: {
    backgroundColor: colors.red,
  },

  feed: {
    paddingTop: spacing.lg,
  },
  postWrapper: {
    marginBottom: spacing.lg,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
    marginTop: spacing.lg,
  },

  postCard: {
    backgroundColor: colors.white,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
    gap: spacing.sm,
  },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    backgroundColor: colors.cardBackground,
  },
  postHeaderText: {
    flex: 1,
  },
  username: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.black,
    letterSpacing: 0.2,
  },
  location: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 1,
  },
  moreBtn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },

  postImage: {
    width: SCREEN_WIDTH,
    height: POST_IMAGE_HEIGHT,
    backgroundColor: colors.cardBackground,
  },

  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xs,
    gap: spacing.base,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  actionCount: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.black,
  },
  actionsSpacer: {
    flex: 1,
  },

  captionBlock: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xs,
    gap: spacing.xxs,
  },
  captionText: {
    ...typography.body,
    fontSize: 13,
    color: colors.black,
  },
  captionUsername: {
    fontWeight: '700',
    color: colors.black,
  },
  hashtags: {
    fontSize: 12,
    color: colors.red,
    marginTop: spacing.xxs,
  },
  timeAgo: {
    ...typography.caption,
    marginTop: spacing.xxs,
  },

  shoppableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
    marginHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  shoppableText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.black,
    letterSpacing: 0.4,
  },

  bottomSpacer: {
    height: spacing.huge,
  },

  fab: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.xl,
    width: FAB_SIZE,
    height: FAB_SIZE,
    borderRadius: radius.pill,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
