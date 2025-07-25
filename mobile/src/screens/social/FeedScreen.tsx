import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { SocialPost, PostComment } from '../../types';
import socialService from '../../services/social.service';
import FeedPost from '../../components/social/FeedPost';
import CommentModal from '../../components/social/CommentModal';

interface FeedScreenProps {
  onUserPress?: (userId: string) => void;
  onWorkoutPress?: (workoutId: string) => void;
}

export default function FeedScreen({ onUserPress, onWorkoutPress }: FeedScreenProps) {
  const [posts, setPosts] = useState<SocialPost[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  
  // Comment modal state
  const [selectedPost, setSelectedPost] = useState<SocialPost | null>(null);
  const [commentModalVisible, setCommentModalVisible] = useState(false);

  useEffect(() => {
    loadFeed(1, true);
  }, []);

  const loadFeed = async (pageNum: number = 1, refresh: boolean = false) => {
    if (isLoading && !refresh) return;

    setIsLoading(true);
    try {
      const result = await socialService.getFeed(pageNum, 10);
      
      if (refresh) {
        setPosts(result.posts);
      } else {
        setPosts(prev => [...prev, ...result.posts]);
      }
      
      setHasMore(result.hasMore);
      setPage(pageNum);
    } catch (error) {
      Alert.alert('오류', '피드를 불러오는 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
      if (refresh) setIsRefreshing(false);
    }
  };

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    loadFeed(1, true);
  }, []);

  const handleLoadMore = () => {
    if (!isLoading && hasMore) {
      loadFeed(page + 1);
    }
  };

  const handleLike = (postId: string, isLiked: boolean, likesCount: number) => {
    setPosts(prev =>
      prev.map(post =>
        post.postId === postId
          ? { ...post, isLiked, likesCount }
          : post
      )
    );
  };

  const handleComment = (post: SocialPost) => {
    setSelectedPost(post);
    setCommentModalVisible(true);
  };

  const handleCommentAdded = (comment: PostComment) => {
    setPosts(prev =>
      prev.map(post =>
        post.postId === comment.postId
          ? { ...post, commentsCount: post.commentsCount + 1 }
          : post
      )
    );
  };

  const renderPost = ({ item }: { item: SocialPost }) => (
    <FeedPost
      post={item}
      onLike={handleLike}
      onComment={handleComment}
      onUserPress={onUserPress}
      onWorkoutPress={onWorkoutPress}
    />
  );

  const renderFooter = () => {
    if (!isLoading || isRefreshing) return null;
    
    return (
      <View style={styles.loadingFooter}>
        <Text style={styles.loadingText}>로딩 중...</Text>
      </View>
    );
  };

  const renderEmpty = () => (
    <View style={styles.emptyState}>
      <Ionicons name="people-outline" size={64} color={Colors.textLight} />
      <Text style={styles.emptyTitle}>피드가 비어있습니다</Text>
      <Text style={styles.emptySubtitle}>
        친구들을 팔로우하여 피드를 채워보세요!
      </Text>
      <TouchableOpacity style={styles.exploreButton}>
        <Ionicons name="search" size={16} color={Colors.surface} />
        <Text style={styles.exploreButtonText}>사용자 찾기</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={posts}
        renderItem={renderPost}
        keyExtractor={(item) => item.postId}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            tintColor={Colors.primary}
            colors={[Colors.primary]}
          />
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.3}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={!isLoading ? renderEmpty : null}
        showsVerticalScrollIndicator={false}
        style={styles.feedList}
      />

      <CommentModal
        visible={commentModalVisible}
        post={selectedPost}
        onClose={() => setCommentModalVisible(false)}
        onCommentAdded={handleCommentAdded}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  feedList: {
    flex: 1,
  },
  loadingFooter: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingVertical: 64,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  exploreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
  },
  exploreButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.surface,
    marginLeft: 8,
  },
});