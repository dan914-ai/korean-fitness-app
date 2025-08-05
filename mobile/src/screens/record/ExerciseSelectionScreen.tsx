import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Image,
  Platform,
} from 'react-native';
import { Colors } from '../../constants/colors';
import { RecordStackScreenProps } from '../../navigation/types';
import { Exercise } from '../../types';
import { workoutService } from '../../services/workout.service';
import { exerciseDatabaseService } from '../../services/exerciseDatabase.service';
import { thumbnailService } from '../../services/thumbnail.service';

type ExerciseSelectionScreenProps = RecordStackScreenProps<'ExerciseSelection'>;

const CATEGORIES = [
  { key: 'all', label: '전체' },
  { key: '가슴', label: '가슴' },
  { key: '등', label: '등' },
  { key: '어깨', label: '어깨' },
  { key: '이두근', label: '이두근' },
  { key: '삼두근', label: '삼두근' },
  { key: '대퇴사두근', label: '대퇴사두근' },
  { key: '햄스트링', label: '햄스트링' },
  { key: '둔근', label: '둔근' },
  { key: '복근', label: '복근' },
  { key: '종아리', label: '종아리' },
];

const getMuscleGroupColor = (muscleGroup: string): string => {
  const colorMap: Record<string, string> = {
    '가슴': '#1976d2',     // Blue
    '등': '#7b1fa2',      // Purple
    '어깨': '#f57c00',    // Orange
    '이두근': '#388e3c',  // Green
    '삼두근': '#c2185b',  // Pink
    '대퇴사두근': '#00695c', // Teal
    '햄스트링': '#fbc02d', // Yellow
    '둔근': '#689f38',    // Light Green
    '복근': '#d32f2f',    // Red
    '종아리': '#512da8',  // Deep Purple
    '팔뚝': '#795548',    // Brown
  };
  return colorMap[muscleGroup] || '#757575'; // Default gray
};

export default function ExerciseSelectionScreen({ navigation, route }: ExerciseSelectionScreenProps) {
  console.log('🎯 ExerciseSelectionScreen RENDERED at', new Date().toISOString());
  console.log('🔴 getMuscleGroupColor test:', getMuscleGroupColor('복근'));
  
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [filteredExercises, setFilteredExercises] = useState<Exercise[]>([]);
  const [selectedExercises, setSelectedExercises] = useState<Set<string>>(
    new Set(route.params?.selectedExercises || [])
  );
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  
  // Test that service is accessible
  try {
    const testExercises = exerciseDatabaseService.getAllExercises();
    console.log(`🧪 Database service test: ${testExercises.length} exercises available`);
  } catch (e) {
    console.error('❌ Cannot access database service:', e);
  }

  useEffect(() => {
    console.log('🚀 ExerciseSelectionScreen mounted, loading exercises...');
    loadExercises();
  }, []);

  useEffect(() => {
    filterExercises();
  }, [exercises, selectedCategory, searchQuery]);

  const loadExercises = async (page = 1, append = false) => {
    console.log('🔥 loadExercises called with:', { page, append, selectedCategory });
    try {
      if (!append) {
        setIsLoading(true);
      } else {
        setIsLoadingMore(true);
      }

      // Always use database directly for consistent data
      console.log('📚 Loading exercises from database for category:', selectedCategory);
      const exercisesData = exerciseDatabaseService.getExercisesPaginated({
        page,
        limit: 20,
        muscleGroup: selectedCategory !== 'all' ? selectedCategory : undefined,
      });
      console.log(`✅ Loaded ${exercisesData.exercises.length} exercises from database`);

      // Exercises from database already have imageUrl
      const exercisesWithThumbnails = exercisesData.exercises;
      console.log('=== 🔍 DEBUG: Exercise Data ===');
      console.log('Total exercises:', exercisesWithThumbnails.length);
      if (exercisesWithThumbnails.length > 0) {
        console.log('First exercise full object:', JSON.stringify(exercisesWithThumbnails[0], null, 2));
        console.log('First 3 exercises:');
        exercisesWithThumbnails.slice(0, 3).forEach((ex, i) => {
          console.log(`${i+1}. Name: ${ex.exerciseName}, imageUrl: ${ex.imageUrl}, muscleGroup: ${ex.muscleGroup}`);
        });
        
        // Check getMuscleGroupColor function
        console.log('🎨 Color test for first exercise:', {
          muscleGroup: exercisesWithThumbnails[0].muscleGroup,
          color: getMuscleGroupColor(exercisesWithThumbnails[0].muscleGroup)
        });
      } else {
        console.log('⚠️ WARNING: No exercises returned from database!');
      }

      if (append) {
        setExercises(prev => [...prev, ...exercisesWithThumbnails]);
        setFilteredExercises(prev => [...prev, ...exercisesWithThumbnails]);
      } else {
        setExercises(exercisesWithThumbnails);
        setFilteredExercises(exercisesWithThumbnails);
      }
      
      console.log('✅ Set exercises and filteredExercises, length:', exercisesWithThumbnails.length);

      setHasMore(page < exercisesData.pagination.totalPages);
      setCurrentPage(page);
    } catch (error) {
      console.error('❌ Error loading exercises:', error);
      console.error('Stack trace:', error.stack);
      
      // Use exercises from the database as fallback with proper muscle group filtering
      const muscleGroup = selectedCategory !== 'all' ? selectedCategory : undefined;
      const dbResponse = exerciseDatabaseService.getExercisesPaginated({
        page: 1,
        limit: 20,
        muscleGroup
      });
      const fallbackExercises = dbResponse.exercises;
      
      if (!append) {
        setExercises(fallbackExercises);
        setFilteredExercises(fallbackExercises);
        console.log('✅ Set fallback exercises, length:', fallbackExercises.length);
      }
    } finally {
      setIsLoading(false);
      setIsLoadingMore(false);
    }
  };

  const loadMore = () => {
    if (!isLoadingMore && hasMore) {
      loadExercises(currentPage + 1, true);
    }
  };

  const filterExercises = () => {
    let filtered = exercises;

    if (searchQuery) {
      filtered = exercises.filter(exercise => 
        exercise.exerciseName.includes(searchQuery) ||
        exercise.muscleGroup.includes(searchQuery)
      );
    }

    setFilteredExercises(filtered);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);
    setHasMore(true);
    setExercises([]); // Clear exercises immediately for better UX
    loadExercises(1, false);
  };

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    
    if (query.trim()) {
      // Use database search directly
      const searchResults = exerciseDatabaseService.searchExercises(query);
      console.log(`Search for "${query}" found ${searchResults.length} results`);
      setFilteredExercises(searchResults);
    } else {
      // Show all exercises when search is cleared
      setFilteredExercises(exercises);
    }
  };

  const toggleExerciseSelection = (exerciseId: string) => {
    const newSelected = new Set(selectedExercises);
    if (newSelected.has(exerciseId)) {
      newSelected.delete(exerciseId);
    } else {
      newSelected.add(exerciseId);
    }
    setSelectedExercises(newSelected);
  };

  const handleConfirmSelection = () => {
    const selectedExerciseList = filteredExercises.filter(exercise => 
      selectedExercises.has(exercise.exerciseId)
    );
    
    // Navigate back with the selected exercises
    navigation.navigate('CreateWorkout', { 
      selectedExercises: selectedExerciseList 
    });
  };

  const renderExerciseItem = ({ item }: { item: Exercise }) => {
    const isSelected = selectedExercises.has(item.exerciseId);
    
    // Get thumbnail URL
    let thumbnailUrl: string | null = null;
    if (item.imageUrl) {
      thumbnailUrl = thumbnailService.getStaticThumbnail(item.imageUrl);
    } else {
      console.log('No imageUrl for exercise:', item.exerciseName);
    }
    
    // Debug log - only log first item to avoid spam
    if (filteredExercises.indexOf(item) === 0) {
      console.log('🖼️ First item in render:', {
        exerciseName: item.exerciseName,
        imageUrl: item.imageUrl,
        thumbnailUrl: thumbnailUrl,
        hasImageUrl: !!item.imageUrl,
        muscleGroup: item.muscleGroup,
        color: getMuscleGroupColor(item.muscleGroup)
      });
    }

    return (
      <TouchableOpacity
        style={[styles.exerciseItem, isSelected && styles.exerciseItemSelected]}
        onPress={() => toggleExerciseSelection(item.exerciseId)}
      >
        <View style={styles.exerciseContent}>
          <View style={styles.exerciseInfo}>
            <Text style={styles.exerciseName}>{item.exerciseName}</Text>
            <Text style={styles.exerciseDetails}>
              {`${item.muscleGroup} • ${item.difficulty}`}
            </Text>
            {item.equipment && (
              <Text style={styles.exerciseEquipment}>{item.equipment}</Text>
            )}
          </View>
          
          {/* Thumbnail on the right */}
          {thumbnailUrl ? (
            <Image 
              source={{ uri: thumbnailUrl }} 
              style={styles.exerciseImage}
              onError={(e) => {
                console.log(`Thumbnail load error for ${item.exerciseName}:`, e.nativeEvent.error);
                console.log(`Failed URL: ${thumbnailUrl}`);
              }}
              onLoad={() => console.log(`Thumbnail loaded successfully for ${item.exerciseName}`)}
              resizeMode="cover"
            />
          ) : (
            <View style={[styles.exerciseImage, { 
              backgroundColor: getMuscleGroupColor(item.muscleGroup) || '#FF0000', 
              justifyContent: 'center', 
              alignItems: 'center',
              borderWidth: 2,
              borderColor: '#000000'
            }]}>
              <Text style={{ fontSize: 14, color: '#FFFFFF', fontWeight: 'bold', textAlign: 'center' }}>
                {item.muscleGroup || 'NO MG'}
              </Text>
            </View>
          )}
        </View>
        
        <View style={[styles.selectionIndicator, isSelected && styles.selectionIndicatorSelected]}>
          {isSelected && <Text style={styles.checkmark}>✓</Text>}
        </View>
      </TouchableOpacity>
    );
  };

  const renderCategoryTab = ({ item }: { item: typeof CATEGORIES[0] }) => {
    const isSelected = selectedCategory === item.key;
    
    return (
      <TouchableOpacity
        style={[styles.categoryTab, isSelected && styles.categoryTabSelected]}
        onPress={() => handleCategoryChange(item.key)}
      >
        <Text style={[styles.categoryTabText, isSelected && styles.categoryTabTextSelected]}>
          {item.label}
        </Text>
      </TouchableOpacity>
    );
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>운동을 불러오는 중...</Text>
      </View>
    );
  }
  
  // Debug: Show total exercises count
  console.log('💡 About to render with filteredExercises.length:', filteredExercises.length);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>운동 선택</Text>
        <Text style={styles.subtitle}>
          {selectedExercises.size}개 선택됨
        </Text>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="운동 검색..."
          value={searchQuery}
          onChangeText={handleSearch}
        />
      </View>

      <FlatList
        data={CATEGORIES}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={renderCategoryTab}
        keyExtractor={(item) => item.key}
        style={styles.categoryList}
        contentContainerStyle={styles.categoryListContent}
      />

      <FlatList
        data={filteredExercises}
        renderItem={(props) => {
          if (filteredExercises.length > 0 && filteredExercises.indexOf(props.item) === 0) {
            console.log('🗺 FlatList rendering first item:', props.item.exerciseName, 'imageUrl:', props.item.imageUrl);
          }
          return renderExerciseItem(props);
        }}
        keyExtractor={(item) => item.exerciseId}
        style={styles.exerciseList}
        contentContainerStyle={styles.exerciseListContent}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          isLoadingMore ? (
            <View style={styles.loadingMore}>
              <ActivityIndicator color={Colors.primary} />
            </View>
          ) : null
        }
      />

      {selectedExercises.size > 0 && (
        <View style={styles.footer}>
          <TouchableOpacity style={styles.confirmButton} onPress={handleConfirmSelection}>
            <Text style={styles.confirmButtonText}>
              {selectedExercises.size}개 운동 선택 완료
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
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
    marginTop: 10,
    fontSize: 16,
    color: Colors.textSecondary,
  },
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingBottom: 15,
  },
  searchInput: {
    backgroundColor: Colors.surface,
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  categoryList: {
    maxHeight: 50,
  },
  categoryListContent: {
    paddingHorizontal: 20,
    gap: 10,
  },
  categoryTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  categoryTabSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  categoryTabText: {
    fontSize: 14,
    color: Colors.text,
    fontWeight: '500',
  },
  categoryTabTextSelected: {
    color: '#FFFFFF',
  },
  exerciseList: {
    flex: 1,
    marginTop: 15,
  },
  exerciseListContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  exerciseItem: {
    backgroundColor: Colors.surface,
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  exerciseItemSelected: {
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  exerciseContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  exerciseImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginLeft: 15,
    backgroundColor: Colors.background,
    ...Platform.select({
      web: {
        objectFit: 'cover' as any,
      },
    }),
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 2,
  },
  exerciseSubname: {
    fontSize: 14,
    color: Colors.textLight,
    marginBottom: 4,
  },
  exerciseDetails: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  exerciseEquipment: {
    fontSize: 12,
    color: Colors.textLight,
  },
  selectionIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectionIndicatorSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  loadingMore: {
    padding: 20,
    alignItems: 'center',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  confirmButton: {
    backgroundColor: Colors.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  confirmButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

// Debug: App reload check
console.log('TEST: App reloaded at', new Date().toISOString());
