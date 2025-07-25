import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { User } from '../../types';
import socialService from '../../services/social.service';
import UserCard from '../../components/social/UserCard';

interface UserSearchScreenProps {
  onUserPress?: (userId: string) => void;
}

export default function UserSearchScreen({ onUserPress }: UserSearchScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<User[]>([]);
  const [suggestedUsers, setSuggestedUsers] = useState<User[]>([]);
  const [popularUsers, setPopularUsers] = useState<User[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    const delayedSearch = setTimeout(() => {
      if (searchQuery.trim()) {
        performSearch(searchQuery.trim());
      } else {
        setSearchResults([]);
      }
    }, 300);

    return () => clearTimeout(delayedSearch);
  }, [searchQuery]);

  const loadInitialData = async () => {
    setIsLoading(true);
    try {
      const [suggested, popular] = await Promise.all([
        socialService.getSuggestedUsers(10),
        socialService.getPopularUsers(10),
      ]);
      
      setSuggestedUsers(suggested);
      setPopularUsers(popular);
    } catch (error) {
      Alert.alert('오류', '사용자 정보를 불러오는 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const performSearch = async (query: string) => {
    if (isSearching) return;

    setIsSearching(true);
    try {
      const result = await socialService.searchUsers(query);
      setSearchResults(result.users);
    } catch (error) {
      Alert.alert('오류', '검색 중 오류가 발생했습니다.');
    } finally {
      setIsSearching(false);
    }
  };

  const handleFollowToggle = (userId: string, isFollowing: boolean) => {
    // Update follow status in all user lists
    const updateUserInList = (users: User[]) =>
      users.map(user =>
        user.userId === userId
          ? { ...user, isFollowing, followersCount: (user.followersCount || 0) + (isFollowing ? 1 : -1) }
          : user
      );

    setSearchResults(prev => updateUserInList(prev));
    setSuggestedUsers(prev => updateUserInList(prev));
    setPopularUsers(prev => updateUserInList(prev));
  };

  const renderUser = ({ item }: { item: User }) => (
    <UserCard
      user={item}
      onPress={onUserPress}
      onFollowToggle={handleFollowToggle}
    />
  );

  const renderSectionHeader = (title: string) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
  );

  const renderContent = () => {
    if (searchQuery.trim()) {
      // Show search results
      return (
        <FlatList
          data={searchResults}
          renderItem={renderUser}
          keyExtractor={(item) => item.userId}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={() => renderSectionHeader(`"${searchQuery}" 검색 결과`)}
          ListEmptyComponent={
            !isSearching ? (
              <View style={styles.emptyState}>
                <Ionicons name="search-outline" size={48} color={Colors.textLight} />
                <Text style={styles.emptyText}>검색 결과가 없습니다</Text>
                <Text style={styles.emptySubtext}>
                  다른 키워드로 검색해보세요
                </Text>
              </View>
            ) : null
          }
        />
      );
    }

    // Show discovery content
    return (
      <FlatList
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={() => (
          <View>
            {suggestedUsers.length > 0 && (
              <>
                {renderSectionHeader('추천 사용자')}
                <FlatList
                  data={suggestedUsers}
                  renderItem={renderUser}
                  keyExtractor={(item) => `suggested-${item.userId}`}
                  scrollEnabled={false}
                />
              </>
            )}
            
            {popularUsers.length > 0 && (
              <>
                {renderSectionHeader('인기 사용자')}
                <FlatList
                  data={popularUsers}
                  renderItem={renderUser}
                  keyExtractor={(item) => `popular-${item.userId}`}
                  scrollEnabled={false}
                />
              </>
            )}
          </View>
        )}
        ListEmptyComponent={
          !isLoading ? (
            <View style={styles.emptyState}>
              <Ionicons name="people-outline" size={48} color={Colors.textLight} />
              <Text style={styles.emptyText}>사용자를 찾을 수 없습니다</Text>
              <Text style={styles.emptySubtext}>
                나중에 다시 시도해보세요
              </Text>
            </View>
          ) : null
        }
      />
    );
  };

  return (
    <View style={styles.container}>
      {/* Search Header */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Ionicons
            name="search"
            size={20}
            color={Colors.textSecondary}
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="사용자 검색..."
            placeholderTextColor={Colors.textLight}
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
            autoCorrect={false}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearchQuery('')}
              style={styles.clearButton}
            >
              <Ionicons name="close-circle" size={20} color={Colors.textSecondary} />
            </TouchableOpacity>
          )}
        </View>
        
        {isSearching && (
          <View style={styles.searchingIndicator}>
            <Text style={styles.searchingText}>검색 중...</Text>
          </View>
        )}
      </View>

      {/* Content */}
      {renderContent()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  searchContainer: {
    backgroundColor: Colors.surface,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: 24,
    paddingHorizontal: 16,
    height: 44,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.text,
  },
  clearButton: {
    padding: 4,
  },
  searchingIndicator: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  searchingText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  listContent: {
    paddingVertical: 8,
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
    paddingHorizontal: 32,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
});