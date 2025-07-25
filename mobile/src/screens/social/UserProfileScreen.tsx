import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { User, UserStats, SocialPost } from '../../types';
import socialService from '../../services/social.service';
import FeedPost from '../../components/social/FeedPost';

interface UserProfileScreenProps {
  route: any;
  navigation: any;
}

export default function UserProfileScreen({ route, navigation }: UserProfileScreenProps) {
  const { userId } = route.params;
  const [user, setUser] = useState<User | null>(null);
  const [userStats, setUserStats] = useState<UserStats | null>(null);
  const [userPosts, setUserPosts] = useState<SocialPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [followLoading, setFollowLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'posts' | 'workouts' | 'stats'>('posts');

  useEffect(() => {
    loadUserProfile();
  }, [userId]);

  const loadUserProfile = async () => {
    try {
      setLoading(true);
      const [userProfile, stats] = await Promise.all([
        socialService.getUserProfile(userId),
        socialService.getUserStats(userId),
      ]);
      
      setUser(userProfile);
      setUserStats(stats);
    } catch (error) {
      console.error('Load user profile error:', error);
      Alert.alert('오류', '사용자 프로필을 불러오는 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadUserProfile();
    setRefreshing(false);
  };

  const handleFollowToggle = async () => {
    if (!user || followLoading) return;

    setFollowLoading(true);
    try {
      if (user.isFollowing) {
        await socialService.unfollowUser(userId);
        setUser(prev => prev ? { 
          ...prev, 
          isFollowing: false,
          followersCount: (prev.followersCount || 0) - 1
        } : null);
      } else {
        await socialService.followUser(userId);
        setUser(prev => prev ? { 
          ...prev, 
          isFollowing: true,
          followersCount: (prev.followersCount || 0) + 1
        } : null);
      }
    } catch (error) {
      Alert.alert('오류', '팔로우 처리 중 오류가 발생했습니다.');
    } finally {
      setFollowLoading(false);
    }
  };

  const handleFollowersPress = () => {
    navigation.navigate('Followers', { userId });
  };

  const handleFollowingPress = () => {
    navigation.navigate('Following', { userId });
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case '브론즈': return Colors.bronze;
      case '실버': return Colors.silver;
      case '골드': return Colors.gold;
      case '플래티넘': return Colors.platinum;
      case '다이아몬드': return Colors.diamond;
      case '챌린저': return Colors.challenger;
      default: return Colors.bronze;
    }
  };

  const renderTabButton = (
    tab: 'posts' | 'workouts' | 'stats',
    icon: string,
    label: string
  ) => (
    <TouchableOpacity
      style={[
        styles.tabButton,
        activeTab === tab && styles.activeTabButton
      ]}
      onPress={() => setActiveTab(tab)}
    >
      <Ionicons
        name={icon as any}
        size={20}
        color={activeTab === tab ? Colors.primary : Colors.textSecondary}
      />
      <Text style={[
        styles.tabLabel,
        activeTab === tab && styles.activeTabLabel
      ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  const renderUserStats = () => (
    <View style={styles.statsGrid}>
      <View style={styles.statCard}>
        <Text style={styles.statNumber}>{userStats?.workoutsCount || 0}</Text>
        <Text style={styles.statLabel}>운동</Text>
      </View>
      <View style={styles.statCard}>
        <Text style={styles.statNumber}>
          {Math.floor((userStats?.totalWorkoutTime || 0) / 60)}
        </Text>
        <Text style={styles.statLabel}>시간</Text>
      </View>
      <View style={styles.statCard}>
        <Text style={styles.statNumber}>
          {(userStats?.totalCalories || 0).toLocaleString()}
        </Text>
        <Text style={styles.statLabel}>칼로리</Text>
      </View>
      <View style={styles.statCard}>
        <Text style={styles.statNumber}>{userStats?.currentStreak || 0}</Text>
        <Text style={styles.statLabel}>연속</Text>
      </View>
    </View>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'posts':
        return (
          <View style={styles.postsContent}>
            {userPosts.length > 0 ? (
              userPosts.map((post) => (
                <FeedPost
                  key={post.postId}
                  post={post}
                  onLike={() => {}}
                  onComment={() => {}}
                  onUserPress={() => {}}
                  onWorkoutPress={() => {}}
                />
              ))
            ) : (
              <View style={styles.emptyState}>
                <Ionicons name="document-text-outline" size={48} color={Colors.textLight} />
                <Text style={styles.emptyText}>게시글이 없습니다</Text>
              </View>
            )}
          </View>
        );
      case 'workouts':
        return (
          <View style={styles.workoutsContent}>
            <View style={styles.emptyState}>
              <Ionicons name="fitness-outline" size={48} color={Colors.textLight} />
              <Text style={styles.emptyText}>운동 기록이 없습니다</Text>
            </View>
          </View>
        );
      case 'stats':
        return (
          <View style={styles.statsContent}>
            {renderUserStats()}
            <View style={styles.additionalStats}>
              <View style={styles.statRow}>
                <Text style={styles.statRowLabel}>최대 연속 운동</Text>
                <Text style={styles.statRowValue}>
                  {userStats?.maxStreak || 0}일
                </Text>
              </View>
              <View style={styles.statRow}>
                <Text style={styles.statRowLabel}>완료한 챌린지</Text>
                <Text style={styles.statRowValue}>
                  {userStats?.challengesCompleted || 0}개
                </Text>
              </View>
              <View style={styles.statRow}>
                <Text style={styles.statRowLabel}>획득한 업적</Text>
                <Text style={styles.statRowValue}>
                  {userStats?.achievementsCount || 0}개
                </Text>
              </View>
            </View>
          </View>
        );
      default:
        return null;
    }
  };

  if (loading || !user) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>프로필을 불러오는 중...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{user.username}</Text>
        <TouchableOpacity style={styles.moreButton}>
          <Ionicons name="ellipsis-horizontal" size={24} color={Colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[Colors.primary]}
            tintColor={Colors.primary}
          />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Info */}
        <View style={styles.profileSection}>
          <View style={styles.profileHeader}>
            <Image
              source={{
                uri: user.profileImageUrl || 'https://via.placeholder.com/80'
              }}
              style={styles.profileImage}
            />
            <View style={styles.profileStats}>
              <TouchableOpacity 
                style={styles.statButton}
                onPress={handleFollowersPress}
              >
                <Text style={styles.statNumber}>
                  {user.followersCount?.toLocaleString() || '0'}
                </Text>
                <Text style={styles.statLabel}>팔로워</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.statButton}
                onPress={handleFollowingPress}
              >
                <Text style={styles.statNumber}>
                  {user.followingCount?.toLocaleString() || '0'}
                </Text>
                <Text style={styles.statLabel}>팔로잉</Text>
              </TouchableOpacity>
              <View style={styles.statButton}>
                <Text style={styles.statNumber}>
                  {user.totalPoints.toLocaleString()}
                </Text>
                <Text style={styles.statLabel}>포인트</Text>
              </View>
            </View>
          </View>

          <View style={styles.profileDetails}>
            <View style={styles.nameRow}>
              <Text style={styles.displayName}>{user.username}</Text>
              <View
                style={[
                  styles.tierBadge,
                  { backgroundColor: getTierColor(user.userTier) }
                ]}
              >
                <Text style={styles.tierText}>{user.userTier}</Text>
              </View>
            </View>
            
            {user.bio && (
              <Text style={styles.bio}>{user.bio}</Text>
            )}

            {/* Follow Button */}
            <TouchableOpacity
              style={[
                styles.followButton,
                user.isFollowing && styles.followingButton
              ]}
              onPress={handleFollowToggle}
              disabled={followLoading}
            >
              <Text style={[
                styles.followButtonText,
                user.isFollowing && styles.followingButtonText
              ]}>
                {followLoading 
                  ? '처리 중...' 
                  : user.isFollowing 
                    ? '팔로잉' 
                    : '팔로우'
                }
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabContainer}>
          {renderTabButton('posts', 'document-text', '게시글')}
          {renderTabButton('workouts', 'fitness', '운동')}
          {renderTabButton('stats', 'stats-chart', '통계')}
        </View>

        {/* Content */}
        {renderContent()}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  loadingText: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backButton: {
    padding: 8,
    marginLeft: -8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
  },
  moreButton: {
    padding: 8,
    marginRight: -8,
  },
  content: {
    flex: 1,
  },
  profileSection: {
    backgroundColor: Colors.surface,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 16,
  },
  profileStats: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-around',
  },
  statButton: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  profileDetails: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  displayName: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text,
    marginRight: 12,
  },
  tierBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  tierText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.surface,
  },
  bio: {
    fontSize: 14,
    color: Colors.text,
    lineHeight: 20,
    marginBottom: 16,
  },
  followButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 20,
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  followingButton: {
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  followButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.surface,
  },
  followingButtonText: {
    color: Colors.text,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  tabButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  activeTabButton: {
    borderBottomWidth: 2,
    borderBottomColor: Colors.primary,
  },
  tabLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginLeft: 6,
    fontWeight: '500',
  },
  activeTabLabel: {
    color: Colors.primary,
    fontWeight: '600',
  },
  postsContent: {
    flex: 1,
  },
  workoutsContent: {
    flex: 1,
    padding: 16,
  },
  statsContent: {
    flex: 1,
    padding: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 24,
  },
  statCard: {
    width: '50%',
    backgroundColor: Colors.surface,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  additionalStats: {
    backgroundColor: Colors.surface,
    borderRadius: 8,
    padding: 16,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  statRowLabel: {
    fontSize: 14,
    color: Colors.text,
  },
  statRowValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.textLight,
    marginTop: 12,
  },
});