import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { User, Challenge, SocialPost } from '../../types';
import socialService from '../../services/social.service';
import FeedScreen from './FeedScreen';
import UserSearchScreen from './UserSearchScreen';
import ChallengesScreen from './ChallengesScreen';

const { width } = Dimensions.get('window');

interface SocialScreenProps {
  navigation: any;
}

export default function SocialScreen({ navigation }: SocialScreenProps) {
  const [activeTab, setActiveTab] = useState<'feed' | 'search' | 'challenges'>('feed');
  const [stats, setStats] = useState({
    followersCount: 0,
    followingCount: 0,
    postsCount: 0,
    challengesCompleted: 0,
  });
  const [suggestedUsers, setSuggestedUsers] = useState<User[]>([]);
  const [trendingChallenges, setTrendingChallenges] = useState<Challenge[]>([]);
  const [recentPosts, setRecentPosts] = useState<SocialPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSocialData();
  }, []);

  const loadSocialData = async () => {
    try {
      setLoading(true);
      // This would normally fetch user's social stats, but we'll simulate for now
      setStats({
        followersCount: 0,
        followingCount: 0,
        postsCount: 0,
        challengesCompleted: 0,
      });
      
      // Load suggested users and trending challenges for the overview
      const [suggested, trending] = await Promise.all([
        socialService.getSuggestedUsers(3),
        socialService.getTrendingChallenges(3),
      ]);
      
      setSuggestedUsers(suggested);
      setTrendingChallenges(trending);
    } catch (error) {
      console.error('Load social data error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUserPress = (userId: string) => {
    navigation.navigate('UserProfile', { userId });
  };

  const handleWorkoutPress = (workoutId: string) => {
    navigation.navigate('WorkoutDetail', { workoutId });
  };

  const renderTabButton = (
    tab: 'feed' | 'search' | 'challenges',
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
        size={24}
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

  const renderOverview = () => (
    <ScrollView style={styles.overview} showsVerticalScrollIndicator={false}>
      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{stats.followersCount}</Text>
            <Text style={styles.statLabel}>팔로워</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{stats.followingCount}</Text>
            <Text style={styles.statLabel}>팔로잉</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{stats.postsCount}</Text>
            <Text style={styles.statLabel}>게시글</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{stats.challengesCompleted}</Text>
            <Text style={styles.statLabel}>챌린지</Text>
          </View>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActionsContainer}>
        <Text style={styles.sectionTitle}>바로가기</Text>
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.quickActionButton}
            onPress={() => setActiveTab('feed')}
          >
            <View style={styles.quickActionIcon}>
              <Ionicons name="newspaper" size={24} color={Colors.primary} />
            </View>
            <Text style={styles.quickActionText}>피드</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickActionButton}
            onPress={() => setActiveTab('search')}
          >
            <View style={styles.quickActionIcon}>
              <Ionicons name="search" size={24} color={Colors.primary} />
            </View>
            <Text style={styles.quickActionText}>사용자 찾기</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickActionButton}
            onPress={() => setActiveTab('challenges')}
          >
            <View style={styles.quickActionIcon}>
              <Ionicons name="trophy" size={24} color={Colors.primary} />
            </View>
            <Text style={styles.quickActionText}>챌린지</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickActionButton}
            onPress={() => navigation.navigate('CreatePost')}
          >
            <View style={styles.quickActionIcon}>
              <Ionicons name="add-circle" size={24} color={Colors.primary} />
            </View>
            <Text style={styles.quickActionText}>게시하기</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Suggested Users */}
      {suggestedUsers.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>추천 사용자</Text>
            <TouchableOpacity onPress={() => setActiveTab('search')}>
              <Text style={styles.sectionAction}>더보기</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.suggestedUsers}>
            {suggestedUsers.map((user) => (
              <TouchableOpacity
                key={user.userId}
                style={styles.suggestedUser}
                onPress={() => handleUserPress(user.userId)}
              >
                <View style={styles.suggestedUserAvatar}>
                  <Text style={styles.suggestedUserInitial}>
                    {user.username.charAt(0).toUpperCase()}
                  </Text>
                </View>
                <Text style={styles.suggestedUserName} numberOfLines={1}>
                  {user.username}
                </Text>
                <Text style={styles.suggestedUserTier}>{user.userTier}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {/* Trending Challenges */}
      {trendingChallenges.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>인기 챌린지</Text>
            <TouchableOpacity onPress={() => setActiveTab('challenges')}>
              <Text style={styles.sectionAction}>더보기</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.trendingChallenges}>
            {trendingChallenges.map((challenge) => (
              <TouchableOpacity
                key={challenge.challengeId}
                style={styles.trendingChallenge}
                onPress={() => navigation.navigate('ChallengeDetail', { challengeId: challenge.challengeId })}
              >
                <View style={styles.challengeIcon}>
                  <Ionicons name="trophy" size={20} color={Colors.primary} />
                </View>
                <View style={styles.challengeInfo}>
                  <Text style={styles.challengeName} numberOfLines={2}>
                    {challenge.challengeName}
                  </Text>
                  <Text style={styles.challengeParticipants}>
                    {challenge.participantsCount}명 참가 중
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {/* Get Started Section for New Users */}
      {stats.followingCount === 0 && stats.postsCount === 0 && (
        <View style={styles.getStartedSection}>
          <View style={styles.getStartedIcon}>
            <Ionicons name="rocket" size={48} color={Colors.primary} />
          </View>
          <Text style={styles.getStartedTitle}>소셜 기능을 시작해보세요!</Text>
          <Text style={styles.getStartedSubtitle}>
            다른 사용자들과 운동 기록을 공유하고{'\n'}함께 목표를 달성해보세요
          </Text>
          <View style={styles.getStartedActions}>
            <TouchableOpacity
              style={styles.getStartedButton}
              onPress={() => setActiveTab('search')}
            >
              <Text style={styles.getStartedButtonText}>사용자 찾기</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.getStartedButton, styles.getStartedButtonSecondary]}
              onPress={() => setActiveTab('challenges')}
            >
              <Text style={[styles.getStartedButtonText, styles.getStartedButtonTextSecondary]}>
                챌린지 참여
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </ScrollView>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'feed':
        return (
          <FeedScreen
            onUserPress={handleUserPress}
            onWorkoutPress={handleWorkoutPress}
          />
        );
      case 'search':
        return <UserSearchScreen onUserPress={handleUserPress} />;
      case 'challenges':
        return <ChallengesScreen />;
      default:
        return renderOverview();
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>소셜 데이터를 불러오는 중...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Coming Soon Notice */}
      <View style={styles.comingSoonContainer}>
        <Ionicons name="construct" size={64} color={Colors.textSecondary} />
        <Text style={styles.comingSoonTitle}>소셜 기능 준비 중</Text>
        <Text style={styles.comingSoonSubtitle}>
          다른 사용자들과 운동 기록을 공유하고{'\n'}
          함께 목표를 달성할 수 있는 기능이{'\n'}
          곧 추가될 예정입니다!
        </Text>
      </View>
      
      {/* Header - Hidden for now */}
      {/*
      <View style={styles.header}>
        <Text style={styles.headerTitle}>소셜</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => navigation.navigate('Notifications')}
          >
            <Ionicons name="notifications-outline" size={24} color={Colors.text} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => navigation.navigate('Profile')}
          >
            <Ionicons name="person-circle-outline" size={24} color={Colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        {renderTabButton('feed', 'newspaper', '피드')}
        {renderTabButton('search', 'search', '찾기')}
        {renderTabButton('challenges', 'trophy', '챌린지')}
      </View>

      {/* Content */}
      <View style={styles.content}>
        {renderContent()}
      </View>
      */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  comingSoonContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  comingSoonTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
    marginTop: 20,
    marginBottom: 10,
  },
  comingSoonSubtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text,
  },
  headerActions: {
    flexDirection: 'row',
  },
  headerButton: {
    padding: 8,
    marginLeft: 8,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  activeTabButton: {
    borderBottomWidth: 2,
    borderBottomColor: Colors.primary,
  },
  tabLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
    fontWeight: '500',
  },
  activeTabLabel: {
    color: Colors.primary,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  overview: {
    flex: 1,
  },
  statsContainer: {
    padding: 16,
  },
  statsCard: {
    backgroundColor: Colors.surface,
    flexDirection: 'row',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    backgroundColor: Colors.divider,
    marginHorizontal: 8,
  },
  quickActionsContainer: {
    padding: 16,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickActionButton: {
    alignItems: 'center',
    flex: 1,
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  quickActionText: {
    fontSize: 12,
    color: Colors.text,
    fontWeight: '500',
    textAlign: 'center',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
  },
  sectionAction: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '500',
  },
  suggestedUsers: {
    flexDirection: 'row',
    paddingHorizontal: 16,
  },
  suggestedUser: {
    alignItems: 'center',
    marginRight: 16,
    width: 80,
  },
  suggestedUserAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  suggestedUserInitial: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.surface,
  },
  suggestedUserName: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.text,
    textAlign: 'center',
  },
  suggestedUserTier: {
    fontSize: 10,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  trendingChallenges: {
    paddingHorizontal: 16,
  },
  trendingChallenge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  challengeIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  challengeInfo: {
    flex: 1,
  },
  challengeName: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.text,
    marginBottom: 2,
  },
  challengeParticipants: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  getStartedSection: {
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 40,
  },
  getStartedIcon: {
    marginBottom: 16,
  },
  getStartedTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
    textAlign: 'center',
  },
  getStartedSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  getStartedActions: {
    flexDirection: 'row',
    gap: 12,
  },
  getStartedButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
  },
  getStartedButtonSecondary: {
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  getStartedButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.surface,
  },
  getStartedButtonTextSecondary: {
    color: Colors.text,
  },
});