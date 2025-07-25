import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { Challenge } from '../../types';
import socialService from '../../services/social.service';
import ChallengeCard from '../../components/social/ChallengeCard';
import LeaderboardModal from '../../components/social/LeaderboardModal';

export default function ChallengesScreen() {
  const [activeTab, setActiveTab] = useState<'active' | 'upcoming' | 'completed'>('active');
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [trendingChallenges, setTrendingChallenges] = useState<Challenge[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  // Leaderboard modal state
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  const [leaderboardVisible, setLeaderboardVisible] = useState(false);

  useEffect(() => {
    loadChallenges();
    loadTrendingChallenges();
  }, [activeTab]);

  const loadChallenges = async () => {
    setIsLoading(true);
    try {
      const result = await socialService.getChallenges(activeTab);
      setChallenges(result.challenges);
    } catch (error) {
      Alert.alert('오류', '챌린지를 불러오는 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const loadTrendingChallenges = async () => {
    try {
      const trending = await socialService.getTrendingChallenges(5);
      setTrendingChallenges(trending);
    } catch (error) {
      console.error('Failed to load trending challenges:', error);
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await Promise.all([loadChallenges(), loadTrendingChallenges()]);
    setIsRefreshing(false);
  };

  const handleChallengePress = (challengeId: string) => {
    const challenge = challenges.find(c => c.challengeId === challengeId) ||
                    trendingChallenges.find(c => c.challengeId === challengeId);
    
    if (challenge) {
      setSelectedChallenge(challenge);
      setLeaderboardVisible(true);
    }
  };

  const handleJoinToggle = (challengeId: string, isParticipating: boolean) => {
    setChallenges(prev =>
      prev.map(challenge =>
        challenge.challengeId === challengeId
          ? {
              ...challenge,
              isParticipating,
              participantsCount: challenge.participantsCount + (isParticipating ? 1 : -1)
            }
          : challenge
      )
    );

    setTrendingChallenges(prev =>
      prev.map(challenge =>
        challenge.challengeId === challengeId
          ? {
              ...challenge,
              isParticipating,
              participantsCount: challenge.participantsCount + (isParticipating ? 1 : -1)
            }
          : challenge
      )
    );
  };

  const renderChallenge = ({ item }: { item: Challenge }) => (
    <ChallengeCard
      challenge={item}
      onPress={handleChallengePress}
      onJoinToggle={handleJoinToggle}
    />
  );

  const renderTrendingChallenge = ({ item }: { item: Challenge }) => (
    <View style={styles.trendingItem}>
      <ChallengeCard
        challenge={item}
        onPress={handleChallengePress}
        onJoinToggle={handleJoinToggle}
      />
    </View>
  );

  const renderHeader = () => (
    <View>
      {/* Trending Section */}
      {trendingChallenges.length > 0 && (
        <View style={styles.trendingSection}>
          <View style={styles.sectionHeader}>
            <Ionicons name="trending-up" size={20} color={Colors.primary} />
            <Text style={styles.sectionTitle}>인기 챌린지</Text>
          </View>
          <FlatList
            data={trendingChallenges}
            renderItem={renderTrendingChallenge}
            keyExtractor={(item) => `trending-${item.challengeId}`}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.trendingList}
          />
        </View>
      )}

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        {[
          { key: 'active', label: '진행 중', icon: 'play-circle' },
          { key: 'upcoming', label: '예정됨', icon: 'time' },
          { key: 'completed', label: '완료됨', icon: 'checkmark-circle' },
        ].map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[
              styles.tab,
              activeTab === tab.key && styles.activeTab
            ]}
            onPress={() => setActiveTab(tab.key as any)}
          >
            <Ionicons
              name={tab.icon as any}
              size={16}
              color={activeTab === tab.key ? Colors.primary : Colors.textSecondary}
              style={styles.tabIcon}
            />
            <Text style={[
              styles.tabText,
              activeTab === tab.key && styles.activeTabText
            ]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyState}>
      <Ionicons
        name={
          activeTab === 'active' ? 'trophy-outline' :
          activeTab === 'upcoming' ? 'time-outline' :
          'checkmark-circle-outline'
        }
        size={64}
        color={Colors.textLight}
      />
      <Text style={styles.emptyTitle}>
        {activeTab === 'active' && '진행 중인 챌린지가 없습니다'}
        {activeTab === 'upcoming' && '예정된 챌린지가 없습니다'}
        {activeTab === 'completed' && '완료된 챌린지가 없습니다'}
      </Text>
      <Text style={styles.emptySubtitle}>
        {activeTab === 'active' && '새로운 챌린지에 참가해보세요!'}
        {activeTab === 'upcoming' && '곧 새로운 챌린지가 시작됩니다'}
        {activeTab === 'completed' && '챌린지를 완료하면 여기에 표시됩니다'}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={challenges}
        renderItem={renderChallenge}
        keyExtractor={(item) => item.challengeId}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={!isLoading ? renderEmpty : null}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            tintColor={Colors.primary}
            colors={[Colors.primary]}
          />
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />

      <LeaderboardModal
        visible={leaderboardVisible}
        challenge={selectedChallenge}
        onClose={() => setLeaderboardVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  listContent: {
    paddingBottom: 20,
  },
  trendingSection: {
    backgroundColor: Colors.surface,
    paddingVertical: 16,
    marginBottom: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginLeft: 8,
  },
  trendingList: {
    paddingLeft: 16,
  },
  trendingItem: {
    width: 300,
    marginRight: 12,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 20,
  },
  activeTab: {
    backgroundColor: Colors.primary + '15',
  },
  tabIcon: {
    marginRight: 4,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  activeTabText: {
    color: Colors.primary,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
});