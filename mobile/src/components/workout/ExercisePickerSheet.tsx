import React, { useState } from 'react';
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
  Image,
  SectionList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Colors } from '../../constants/colors';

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

// Mock exercise database - replace with actual API
const exerciseDatabase: Exercise[] = [
  // Chest exercises
  { id: 'ex1', name: '벤치프레스', targetMuscles: ['가슴', '어깨', '삼두'], category: '가슴', gifUrl: 'https://media.giphy.com/media/3o7TKMt1VjsNMc3OK4/giphy.gif' },
  { id: 'ex2', name: '인클라인 벤치프레스', targetMuscles: ['가슴', '어깨'], category: '가슴', gifUrl: 'https://media.giphy.com/media/3o7TKMt1VjsNMc3OK4/giphy.gif' },
  { id: 'ex3', name: '인클라인 덤벨 프레스', targetMuscles: ['가슴', '어깨'], category: '가슴', gifUrl: 'https://media.giphy.com/media/3o7TKMt1VjsNMc3OK4/giphy.gif' },
  { id: 'ex4', name: '덤벨 플라이', targetMuscles: ['가슴'], category: '가슴', gifUrl: 'https://media.giphy.com/media/3o7TKMt1VjsNMc3OK4/giphy.gif' },
  { id: 'ex5', name: '케이블 크로스오버', targetMuscles: ['가슴'], category: '가슴' },
  { id: 'ex6', name: '푸시업', targetMuscles: ['가슴', '삼두'], category: '가슴' },
  
  // Back exercises
  { id: 'ex7', name: '풀업', targetMuscles: ['등', '이두'], category: '등' },
  { id: 'ex8', name: '랫 풀다운', targetMuscles: ['등', '이두'], category: '등' },
  { id: 'ex9', name: '바벨 로우', targetMuscles: ['등'], category: '등' },
  { id: 'ex10', name: '시티드 로우', targetMuscles: ['등'], category: '등' },
  { id: 'ex11', name: '데드리프트', targetMuscles: ['등', '허벅지', '엉덩이'], category: '등' },
  { id: 'ex12', name: '루마니안 데드리프트', targetMuscles: ['다리', '둔근', '등'], category: '등' },
  
  // Shoulder exercises
  { id: 'ex13', name: '숄더프레스', targetMuscles: ['어깨'], category: '어깨' },
  { id: 'ex14', name: '사이드 레터럴 레이즈', targetMuscles: ['어깨'], category: '어깨' },
  { id: 'ex15', name: '프론트 레이즈', targetMuscles: ['어깨'], category: '어깨' },
  { id: 'ex16', name: '리어 델토이드 플라이', targetMuscles: ['어깨'], category: '어깨' },
  
  // Leg exercises
  { id: 'ex17', name: '스쿼트', targetMuscles: ['허벅지', '엉덩이'], category: '다리' },
  { id: 'ex18', name: '레그프레스', targetMuscles: ['다리'], category: '다리' },
  { id: 'ex19', name: '레그컬', targetMuscles: ['다리'], category: '다리' },
  { id: 'ex20', name: '레그 익스텐션', targetMuscles: ['다리'], category: '다리' },
  { id: 'ex21', name: '카프 레이즈', targetMuscles: ['종아리'], category: '다리' },
  
  // Arm exercises
  { id: 'ex22', name: '바벨 컬', targetMuscles: ['이두'], category: '팔' },
  { id: 'ex23', name: '바이셉 컬', targetMuscles: ['이두'], category: '팔' },
  { id: 'ex24', name: '해머 컬', targetMuscles: ['이두'], category: '팔' },
  { id: 'ex25', name: '트라이셉 익스텐션', targetMuscles: ['삼두'], category: '팔' },
  { id: 'ex26', name: '케이블 푸시다운', targetMuscles: ['삼두'], category: '팔' },
];

export default function ExercisePickerSheet({
  visible,
  onClose,
  onSelectExercises,
  selectedExercises = [],
}: ExercisePickerSheetProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>(selectedExercises);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Group exercises by category
  const groupedExercises = exerciseDatabase.reduce((acc, exercise) => {
    const category = exercise.category;
    if (!acc[category]) {
      acc[category] = [];
    }
    
    // Filter by search query
    if (searchQuery && !exercise.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return acc;
    }
    
    // Filter by selected category
    if (selectedCategory && exercise.category !== selectedCategory) {
      return acc;
    }
    
    acc[category].push(exercise);
    return acc;
  }, {} as Record<string, Exercise[]>);

  // Convert to section list format
  const sections = Object.entries(groupedExercises)
    .filter(([_, exercises]) => exercises.length > 0)
    .map(([category, exercises]) => ({
      title: category,
      data: exercises,
    }));

  const categories = Array.from(new Set(exerciseDatabase.map(ex => ex.category)));

  const toggleExercise = (exerciseId: string) => {
    setSelectedIds(prev => 
      prev.includes(exerciseId)
        ? prev.filter(id => id !== exerciseId)
        : [...prev, exerciseId]
    );
  };

  const handleConfirm = () => {
    const selectedExerciseObjects = exerciseDatabase.filter(ex => 
      selectedIds.includes(ex.id)
    );
    onSelectExercises(selectedExerciseObjects);
    onClose();
  };

  const renderExerciseItem = ({ item }: { item: Exercise }) => {
    const isSelected = selectedIds.includes(item.id);
    
    return (
      <TouchableOpacity
        style={[styles.exerciseItem, isSelected && styles.exerciseItemSelected]}
        onPress={() => toggleExercise(item.id)}
      >
        {item.gifUrl && (
          <Image 
            source={{ uri: item.gifUrl }}
            style={styles.exerciseGif}
            resizeMode="cover"
          />
        )}
        
        <View style={styles.exerciseInfo}>
          <Text style={styles.exerciseName}>{item.name}</Text>
          <View style={styles.muscleTagsContainer}>
            {item.targetMuscles.map((muscle, index) => (
              <View key={index} style={styles.muscleTag}>
                <Text style={styles.muscleTagText}>{muscle}</Text>
              </View>
            ))}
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
        <SectionList
          sections={sections}
          keyExtractor={(item) => item.id}
          renderItem={renderExerciseItem}
          renderSectionHeader={({ section: { title } }) => (
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{title}</Text>
            </View>
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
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
  exerciseGif: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: Colors.border,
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
    gap: 6,
  },
  muscleTag: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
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
});