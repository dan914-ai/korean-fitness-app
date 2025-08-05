import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  TextInput,
  ScrollView,
  SafeAreaView,
  Pressable,
  SectionList,
  ActivityIndicator,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Colors } from '../../constants/colors';
import { exerciseDatabaseService, ExerciseWithDetails } from '../../services/exerciseDatabase.service';
import { thumbnailService } from '../../services/thumbnail.service';

interface Exercise {
  id: string;
  name: string;
  targetMuscles: string[];
  category: string;
  gifUrl?: string;
}

interface ExercisePickerSheetProps {
  visible: boolean;
  onClose: () => void;
  onSelectExercises: (exercises: Exercise[]) => void;
  selectedExercises?: string[];
}

// Get color for muscle group
const getMuscleGroupColor = (muscleGroup: string): string => {
  const colorMap: Record<string, string> = {
    '가슴': '#FF6B6B',      // Red
    '등': '#4ECDC4',        // Teal
    '어깨': '#FFE66D',      // Yellow
    '이두근': '#95E1D3',    // Mint
    '삼두근': '#F38181',    // Pink
    '대퇴사두근': '#AA96DA', // Purple
    '햄스트링': '#FCBAD3',  // Light Pink
    '둔근': '#A8E6CF',      // Light Green
    '복근': '#FFD93D',      // Gold
    '종아리': '#6BCB77',    // Green
    '팔뚝': '#FF8B94',      // Coral
  };
  
  return colorMap[muscleGroup] || '#E0E0E0';
};

export default function ExercisePickerSheet({
  visible,
  onClose,
  onSelectExercises,
  selectedExercises = [],
}: ExercisePickerSheetProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>(selectedExercises);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [exercises, setExercises] = useState<ExerciseWithDetails[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load exercises when component mounts or becomes visible
  useEffect(() => {
    if (visible) {
      loadExercises();
    }
  }, [visible]);

  const loadExercises = () => {
    setIsLoading(true);
    try {
      const allExercises = exerciseDatabaseService.getAllExercisesWithDetails();
      setExercises(allExercises);
    } catch (error) {
      console.error('Error loading exercises:', error);
    } finally {
      setIsLoading(false);
    }
  };


  // Filter exercises based on search and category
  const filteredExercises = exercises.filter(exercise => {
    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesSearch = 
        exercise.koreanName.includes(searchQuery) ||
        exercise.targetMuscles.primary.some(muscle => muscle.includes(searchQuery));
      
      if (!matchesSearch) return false;
    }
    
    // Filter by selected category
    if (selectedCategory && exercise.muscleGroup !== selectedCategory) {
      return false;
    }
    
    return true;
  });

  // Group exercises by muscle group
  const groupedExercises = filteredExercises.reduce((acc, exercise) => {
    const category = exercise.muscleGroup;
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(exercise);
    return acc;
  }, {} as Record<string, ExerciseWithDetails[]>);

  // Convert to section list format
  const sections = Object.entries(groupedExercises)
    .filter(([_, exercises]) => exercises.length > 0)
    .map(([category, exercises]) => ({
      title: category,
      data: exercises,
    }));

  // Get unique muscle groups for category filter
  const categories = exerciseDatabaseService.getMuscleGroups();

  const toggleExercise = (exerciseId: string) => {
    setSelectedIds(prev => 
      prev.includes(exerciseId)
        ? prev.filter(id => id !== exerciseId)
        : [...prev, exerciseId]
    );
  };

  const handleConfirm = () => {
    const selectedExerciseObjects = exercises
      .filter(ex => selectedIds.includes(ex.exerciseId))
      .map(ex => ({
        id: ex.exerciseId,
        name: ex.koreanName,
        targetMuscles: ex.targetMuscles.primary,
        category: ex.muscleGroup,
        gifUrl: ex.gifUrl,
      }));
    onSelectExercises(selectedExerciseObjects);
    onClose();
  };

  // Thumbnail Display Component
  const ThumbnailDisplay = ({ exercise }: { exercise: ExerciseWithDetails }) => {
    const [imageLoaded, setImageLoaded] = useState(false);
    const [imageError, setImageError] = useState(false);
    
    // Get static thumbnail URL instead of animated GIF
    const originalUrl = exercise.imageUrl || exercise.gifUrl;
    const thumbnailUrl = originalUrl ? thumbnailService.getStaticThumbnail(originalUrl) : null;
    
    const muscleGroupColor = getMuscleGroupColor(exercise.muscleGroup);
    
    // Use thumbnail if available, otherwise show placeholder
    const hasValidUrl = !!thumbnailUrl;
    const currentUrl = thumbnailUrl || '';
    
    const handleImageError = () => {
      setImageError(true);
    };
    
    const handleImageLoad = () => {
      setImageLoaded(true);
    };
    
    return (
      <View style={styles.exerciseThumbnail}>
        {hasValidUrl && !imageError ? (
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: currentUrl }}
              style={styles.thumbnailImage}
              resizeMode="cover"
              onLoad={handleImageLoad}
              onError={handleImageError}
            />
            {!imageLoaded && (
              <View style={styles.imagePlaceholder}>
                <ActivityIndicator size="small" color={Colors.primary} />
              </View>
            )}
          </View>
        ) : (
          <View style={[styles.placeholderContainer, { backgroundColor: muscleGroupColor }]}>
            <Text style={styles.placeholderText}>
              {exercise.muscleGroup ? exercise.muscleGroup.charAt(0) : '?'}
            </Text>
          </View>
        )}
      </View>
    );
  };

  const renderExerciseItem = ({ item }: { item: ExerciseWithDetails }) => {
    const isSelected = selectedIds.includes(item.exerciseId);
    
    return (
      <TouchableOpacity
        style={[styles.exerciseItem, isSelected && styles.exerciseItemSelected]}
        onPress={() => toggleExercise(item.exerciseId)}
      >
        <ThumbnailDisplay 
          exercise={item}
        />
        
        <View style={styles.exerciseInfo}>
          <Text style={styles.exerciseName}>{item.koreanName}</Text>
          <View style={styles.muscleTagsContainer}>
            {item.targetMuscles.primary.map((muscle, index) => (
              <View key={index} style={styles.muscleTag}>
                <Text style={styles.muscleTagText}>{muscle}</Text>
              </View>
            ))}
          </View>
          <View style={styles.equipmentContainer}>
            <Icon name="fitness-center" size={12} color={Colors.textSecondary} />
            <Text style={styles.equipmentText}>{item.equipment}</Text>
          </View>
        </View>
        
        <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
          {isSelected && <Icon name="check" size={16} color="#FFFFFF" />}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Icon name="close" size={24} color={Colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>운동 추가</Text>
          <TouchableOpacity 
            onPress={handleConfirm}
            style={[styles.confirmButton, selectedIds.length === 0 && styles.confirmButtonDisabled]}
            disabled={selectedIds.length === 0}
          >
            <Text style={[styles.confirmButtonText, selectedIds.length === 0 && styles.confirmButtonTextDisabled]}>
              완료 ({selectedIds.length})
            </Text>
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Icon name="search" size={20} color={Colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="운동 검색..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={Colors.textSecondary}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Icon name="close" size={20} color={Colors.textSecondary} />
            </TouchableOpacity>
          )}
        </View>

        {/* Categories */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesContainer}
          contentContainerStyle={styles.categoriesContent}
        >
          <TouchableOpacity
            style={[
              styles.categoryChip,
              !selectedCategory && styles.categoryChipActive,
            ]}
            onPress={() => setSelectedCategory(null)}
          >
            <Text style={[
              styles.categoryText,
              !selectedCategory && styles.categoryTextActive,
            ]}>전체</Text>
          </TouchableOpacity>
          {categories.map(category => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryChip,
                selectedCategory === category && styles.categoryChipActive,
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text style={[
                styles.categoryText,
                selectedCategory === category && styles.categoryTextActive,
              ]}>{category}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Exercise List */}
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={Colors.primary} />
            <Text style={styles.loadingText}>운동 목록 불러오는 중...</Text>
          </View>
        ) : (
          <SectionList
            sections={sections}
            keyExtractor={(item) => item.exerciseId}
            renderItem={renderExerciseItem}
            renderSectionHeader={({ section: { title } }) => (
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>{title}</Text>
              </View>
            )}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>
                  {searchQuery ? '검색 결과가 없습니다' : '운동이 없습니다'}
                </Text>
              </View>
            }
          />
        )}
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  closeButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  confirmButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: Colors.primary,
    borderRadius: 20,
  },
  confirmButtonDisabled: {
    backgroundColor: Colors.border,
  },
  confirmButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  confirmButtonTextDisabled: {
    color: Colors.textSecondary,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    margin: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.text,
  },
  categoriesContainer: {
    maxHeight: 50,
    marginBottom: 8,
  },
  categoriesContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: Colors.surface,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  categoryChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  categoryText: {
    fontSize: 14,
    color: Colors.text,
    fontWeight: '500',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  listContent: {
    paddingBottom: 20,
  },
  sectionHeader: {
    backgroundColor: Colors.background,
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
    textTransform: 'uppercase',
  },
  separator: {
    height: 1,
    backgroundColor: Colors.border,
    marginHorizontal: 20,
  },
  exerciseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: Colors.surface,
  },
  exerciseItemSelected: {
    backgroundColor: Colors.primaryLight,
  },
  exerciseThumbnail: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: Colors.border,
    overflow: 'hidden',
  },
  placeholderContainer: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primaryLight,
  },
  placeholderText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  imageContainer: {
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  imagePlaceholder: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primaryLight,
    borderRadius: 8,
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  muscleTagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 4,
  },
  muscleTag: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 6,
    marginBottom: 4,
  },
  muscleTagText: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: '500',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  exerciseSubname: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  equipmentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 4,
  },
  equipmentText: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: Colors.textSecondary,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
});