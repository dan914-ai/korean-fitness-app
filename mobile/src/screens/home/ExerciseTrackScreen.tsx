import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  TextInput,
  Alert,
  Platform,
  Image,
  ActivityIndicator,
  Modal,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Colors } from '../../constants/colors';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { HomeStackParamList } from '../../navigation/types';
import { useWorkout, WorkoutSet, SetType } from '../../contexts/WorkoutContext';
import { routinesService } from '../../services/routines.service';
import { gifService } from '../../services/gif.service';
import { exerciseService } from '../../services/exercise.service';
import { ExerciseData } from '../../data/exerciseDatabase';
import ProgressionIndicator from '../../components/widgets/ProgressionIndicator';
import storageService from '../../services/storage.service';
import { saveWorkoutToHistory, getExerciseHistory, ExerciseHistoryRecord } from '../../utils/workoutHistory';
import progressionService from '../../services/progression.service';
import { supabase } from '../../config/supabase';
import { exerciseDatabaseService } from '../../services/exerciseDatabase.service';
import { thumbnailService } from '../../services/thumbnail.service';

const { width } = Dimensions.get('window');

// Fixed GIF Display Component - prevents loading state reset on re-renders
const ExerciseGifDisplay = React.memo(({ exerciseId }: { exerciseId: string }) => {
  const [currentGifIndex, setCurrentGifIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isReady, setIsReady] = useState(false);
  
  // Track which URL was successfully loaded to prevent unnecessary resets
  const loadedUrlRef = useRef<string | null>(null);
  const isInitialLoad = useRef(true);
  
  // Get exercise data from database service
  const exerciseData = exerciseDatabaseService.getExerciseById(exerciseId);
  
  // Get GIF URLs
  let gifUrls: string[] = [];
  
  if (exerciseData && exerciseData.imageUrl) {
    // Use the imageUrl from the database
    gifUrls = [exerciseData.imageUrl];
  } else {
    // Fallback to trying different URL patterns
    gifUrls = gifService.getGifUrlWithFallback(exerciseId);
  }
  const currentGifUrl = gifUrls[currentGifIndex];
  
  // Debug log
  console.log(`[GIF] URLs for ${exerciseId}:`, gifUrls);
  console.log(`[GIF] Current URL (${currentGifIndex}):`, currentGifUrl);
  
  // Only reset state when exerciseId actually changes
  useEffect(() => {
    console.log(`[GIF] Exercise changed to: ${exerciseId}`);
    setCurrentGifIndex(0);
    setIsLoading(true);
    setHasError(false);
    setIsReady(false);
    loadedUrlRef.current = null;
    isInitialLoad.current = true;
  }, [exerciseId]);
  
  const handleLoadStart = () => {
    // Only show loading if this is a genuinely new image load
    if (loadedUrlRef.current !== currentGifUrl) {
      console.log(`[GIF] Load start: ${currentGifUrl}`);
      setIsLoading(true);
      setIsReady(false);
    }
  };
  
  const handleLoadEnd = () => {
    console.log(`[GIF] Load end: ${currentGifUrl}`);
    loadedUrlRef.current = currentGifUrl;
    setIsLoading(false);
    setIsReady(true);
    setHasError(false);
    isInitialLoad.current = false;
  };
  
  const handleError = (error: any) => {
    console.log(`[GIF] Load error: ${currentGifUrl}`, error?.nativeEvent?.error);
    setIsLoading(false);
    setIsReady(false);
    
    // Try next fallback URL if available
    if (currentGifIndex < gifUrls.length - 1) {
      console.log(`[GIF] Trying fallback ${currentGifIndex + 1}/${gifUrls.length}`);
      setCurrentGifIndex(prev => prev + 1);
      setIsLoading(true);
      loadedUrlRef.current = null;
    } else {
      // All URLs failed
      console.log(`[GIF] All URLs failed for exercise: ${exerciseId}`);
      console.log(`[GIF] Tried URLs:`, gifUrls);
      setHasError(true);
    }
  };
  
  // Show placeholder if no GIF URLs or all failed
  if (gifUrls.length === 0 || hasError) {
    return (
      <View style={styles.gifContainer}>
        <View style={styles.placeholderContainer}>
          <Icon name="fitness-center" size={48} color={Colors.textSecondary} />
          <Text style={styles.placeholderText}>운동 동작</Text>
        </View>
      </View>
    );
  }
  
  // Determine if we should show loading overlay
  const shouldShowLoading = isLoading && !isReady && loadedUrlRef.current !== currentGifUrl;
  
  return (
    <View style={styles.gifContainer}>
      <Image
        source={{ uri: currentGifUrl }}
        style={styles.exerciseGif}
        resizeMode="contain"
        onLoadStart={handleLoadStart}
        onLoadEnd={handleLoadEnd}
        onError={handleError}
        onLoad={() => console.log(`[GIF] Image onLoad fired for: ${currentGifUrl}`)}
        defaultSource={{ uri: 'https://via.placeholder.com/300x300/333/fff?text=Loading...' }}
      />
      
      {/* Loading overlay - only show when genuinely loading a new image */}
      {shouldShowLoading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.loadingText}>운동 영상 로딩 중...</Text>
        </View>
      )}
      
      {/* Debug info */}
      {__DEV__ && (
        <View style={styles.debugInfo}>
          <Text style={styles.debugText}>
            {`GIF ${currentGifIndex + 1}/${gifUrls.length} | Ready: ${isReady ? 'Yes' : 'No'}`}
          </Text>
        </View>
      )}
    </View>
  );
});

export default function ExerciseTrackScreen() {
  const navigation = useNavigation<StackNavigationProp<HomeStackParamList>>();
  const route = useRoute<RouteProp<HomeStackParamList, 'ExerciseTrack'>>();
  const { exerciseId, exerciseName, routineId } = route.params;
  const workout = useWorkout();
  
  // Get thumbnail URL for the exercise
  const exercise = exerciseDatabaseService.getExerciseById(exerciseId);
  let thumbnailUrl: string | null = null;
  
  if (exercise && exercise.imageUrl) {
    thumbnailUrl = thumbnailService.getStaticThumbnail(exercise.imageUrl);
  }
  
  // Simple default sets
  const getDefaultSets = (): WorkoutSet[] => {
    return [
      { id: '1', weight: '', reps: '12', completed: false, type: 'Warmup' },
      { id: '2', weight: '', reps: '10', completed: false, type: 'Normal' },
      { id: '3', weight: '', reps: '8', completed: false, type: 'Normal' },
    ];
  };
  
  const [sets, setSets] = useState<WorkoutSet[]>(getDefaultSets());
  const [restTimer, setRestTimer] = useState<number | null>(null);
  const [isResting, setIsResting] = useState(false);
  const [showRestComplete, setShowRestComplete] = useState(false);
  const [expandedSets, setExpandedSets] = useState<Set<string>>(new Set());
  const [showExplanations, setShowExplanations] = useState(false);
  const [exerciseData, setExerciseData] = useState<ExerciseData | null>(null);
  const [routineExercises, setRoutineExercises] = useState<any[]>([]);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [exerciseHistory, setExerciseHistory] = useState<ExerciseHistoryRecord[]>([]);
  const [historyPage, setHistoryPage] = useState(0);

  // Load routine data and find current exercise index
  useEffect(() => {
    const loadRoutineData = async () => {
      try {
        console.log('🔍 Loading routine data for routineId:', routineId);
        
        // Get routine data from routines service
        const routine = await routinesService.getRoutineById(routineId);
        console.log('📦 Routine found:', !!routine);
        
        if (routine && routine.exercises) {
          console.log('✅ Routine loaded successfully:', {
            name: routine.name,
            exerciseCount: routine.exercises.length,
            exercises: routine.exercises.map((ex: any) => ({ id: ex.id, name: ex.name }))
          });
          
          setRoutineExercises(routine.exercises);
          const currentIndex = routine.exercises.findIndex((ex: any) => ex.id === exerciseId);
          console.log('📍 Current exercise index:', currentIndex, 'for exerciseId:', exerciseId);
          setCurrentExerciseIndex(currentIndex !== -1 ? currentIndex : 0);
        } else {
          console.log('❌ No routine data found for routineId:', routineId);
          alert('ERROR: No routine data found! routineId=' + routineId);
        }
      } catch (error) {
        console.error('Error loading routine data:', error);
        alert('ERROR loading routine: ' + (error instanceof Error ? error.message : String(error)));
      }
    };
    
    loadRoutineData();
  }, [routineId, exerciseId]);

  // Initialize exercise in workout context
  useEffect(() => {
    const initializeExerciseWithProgression = async () => {
      workout.setCurrentExercise(exerciseId);
      
      const savedExerciseData = workout.getExerciseData(exerciseId);
      if (savedExerciseData) {
        setSets(savedExerciseData.sets);
      } else {
        const defaultSets = getDefaultSets();
        
        // Try to get progression suggestion
        let progressionSuggestion = undefined;
        try {
          const { data: { user } } = await supabase.auth.getUser();
          if (user) {
            console.log('Fetching progression suggestion for exercise:', exerciseId);
            
            // Get last workout weight for this exercise
            const { data: exerciseHistory } = await supabase
              .from('workout_exercise_sets')
              .select('weight')
              .eq('exercise_id', exerciseId)
              .eq('user_id', user.id)
              .order('created_at', { ascending: false })
              .limit(1);
            
            const lastWeight = exerciseHistory && exerciseHistory.length > 0 
              ? parseFloat(exerciseHistory[0].weight) 
              : 0;
            
            console.log('Last weight for exercise:', lastWeight);
            
            // Get progression suggestion
            console.log('Calling progressionService.getProgressionSuggestion with:', {
              userId: user.id,
              lastWeight,
              exerciseType: 'compound'
            });
            
            const suggestion = await progressionService.getProgressionSuggestion(
              user.id,
              lastWeight,
              'compound' // You might want to determine this based on exercise data
            );
            
            console.log('Raw suggestion response:', suggestion);
            
            if (suggestion && suggestion.suggested_load !== undefined) {
              progressionSuggestion = {
                originalWeight: lastWeight,
                suggestedWeight: suggestion.suggested_load,
                reason: suggestion.reason || '',
                readiness: suggestion.readiness_index || 0.5
              };
              console.log('Created progressionSuggestion object:', progressionSuggestion);
              
              // Update default sets with suggested weight
              if (suggestion.suggested_load > 0) {
                defaultSets.forEach(set => {
                  if (set.type !== 'Warmup') {
                    set.weight = suggestion.suggested_load.toString();
                  }
                });
              }
            }
          }
        } catch (error) {
          console.error('Error fetching progression suggestion:', error);
        }
        
        workout.initializeExercise(exerciseId, exerciseName, defaultSets, progressionSuggestion);
        setSets(defaultSets);
      }
    };
    
    initializeExerciseWithProgression();
  }, [exerciseId, exerciseName]);

  // Fetch detailed exercise data for explanations
  useEffect(() => {
    const fetchExerciseData = async () => {
      try {
        console.log('🔍 Attempting to fetch exercise data for ID:', exerciseId);
        const data = exerciseService.getExerciseById(exerciseId);
        if (data) {
          setExerciseData(data);
          console.log('📚 Exercise data loaded:', data.name.korean);
        } else {
          console.warn('⚠️ No detailed exercise data found for ID:', exerciseId);
          // Try with alternative IDs (handle underscore/hyphen variations)
          const alternativeId = exerciseId.includes('_') 
            ? exerciseId.replace(/_/g, '-') 
            : exerciseId.replace(/-/g, '_');
          console.log('🔄 Trying alternative ID:', alternativeId);
          const altData = exerciseService.getExerciseById(alternativeId);
          if (altData) {
            setExerciseData(altData);
            console.log('📚 Exercise data loaded with alternative ID:', altData.name.korean);
          }
        }
      } catch (error) {
        console.error('💥 Error fetching exercise data:', error);
      }
    };

    fetchExerciseData();
  }, [exerciseId]);

  // Save sets whenever they change
  useEffect(() => {
    workout.updateExerciseSets(exerciseId, sets);
  }, [sets, exerciseId]);

  // Load exercise history
  useEffect(() => {
    const loadHistory = async () => {
      const history = await getExerciseHistory(exerciseId);
      setExerciseHistory(history);
      setHistoryPage(0);
    };
    loadHistory();
  }, [exerciseId]);

  // Handle navigation to next exercise (NOT completion)
  const handleNextExercise = () => {
    const nextIndex = currentExerciseIndex + 1;
    
    // Navigate to next exercise
    if (nextIndex < routineExercises.length) {
      const nextExercise = routineExercises[nextIndex];
      navigation.navigate('ExerciseTrack', {
        exerciseId: nextExercise.id,
        exerciseName: nextExercise.name,
        routineId: routineId,
      });
    } else {
      // Shouldn't happen since this button only shows for non-last exercises
      console.warn('handleNextExercise called on last exercise');
    }
  };

  // SEPARATE function to handle workout completion - EXACT SAME AS 운동 종료 BUTTON
  const handleCompleteWorkout = async () => {
    console.log('🏁 COMPLETE WORKOUT button pressed!');
    
    try {
      // Save workout first
      const workoutData = await saveWorkoutToHistory(workout.state);
      // Then end workout and navigate to completion screen
      workout.endWorkout();
      if (workoutData && workoutData.id) {
        navigation.navigate('WorkoutComplete', { workoutId: workoutData.id });
      } else {
        navigation.navigate('HomeScreen');
      }
    } catch (error) {
      console.error('Error ending workout:', error);
      // Even if save fails, still end and navigate
      workout.endWorkout();
      navigation.navigate('HomeScreen');
    }
  };

  // Handle navigation to previous exercise
  const handlePreviousExercise = () => {
    const prevIndex = currentExerciseIndex - 1;
    
    if (prevIndex >= 0) {
      // Navigate to previous exercise
      const prevExercise = routineExercises[prevIndex];
      navigation.navigate('ExerciseTrack', {
        exerciseId: prevExercise.id,
        exerciseName: prevExercise.name,
        routineId: routineId,
      });
    } else {
      // This is the first exercise, go back to routine
      navigation.goBack();
    }
  };

  const updateSet = (setId: string, field: 'weight' | 'reps' | 'rpe' | 'notes', value: string | number) => {
    setSets(prevSets => 
      prevSets.map(set => 
        set.id === setId ? { ...set, [field]: value } : set
      )
    );
  };

  const toggleSetExpansion = (setId: string) => {
    setExpandedSets(prev => {
      const newSet = new Set(prev);
      if (newSet.has(setId)) {
        newSet.delete(setId);
      } else {
        newSet.add(setId);
      }
      return newSet;
    });
  };

  const toggleSetComplete = (setId: string) => {
    setSets(prevSets => 
      prevSets.map(set => {
        if (set.id === setId) {
          const isCompleting = !set.completed;
          if (isCompleting) {
            // Start rest timer when completing a set
            setRestTimer(120); // 2 minutes
            setIsResting(true);
            setShowRestComplete(false);
          }
          return { ...set, completed: isCompleting };
        }
        return set;
      })
    );
  };

  // Rest timer effect
  useEffect(() => {
    if (restTimer === null || !isResting) return;
    
    const interval = setInterval(() => {
      setRestTimer(prev => {
        if (prev === null || prev <= 1) {
          setIsResting(false);
          setShowRestComplete(true);
          setTimeout(() => setShowRestComplete(false), 3000);
          return null;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => clearInterval(interval);
  }, [restTimer, isResting]);

  const addSet = () => {
    const newSetId = (sets.length + 1).toString();
    const lastSet = sets[sets.length - 1];
    setSets(prev => [...prev, {
      id: newSetId,
      weight: lastSet?.weight || '0',
      reps: lastSet?.reps || '0',
      completed: false,
      type: 'Normal',
    }]);
  };

  const removeSet = (setId: string) => {
    if (sets.length > 1) {
      setSets(prev => prev.filter(set => set.id !== setId));
    }
  };

  const adjustWeight = (setId: string, increment: number) => {
    setSets(prevSets => 
      prevSets.map(set => {
        if (set.id === setId) {
          const currentWeight = parseFloat(set.weight) || 0;
          const newWeight = Math.max(0, currentWeight + increment);
          return { ...set, weight: newWeight.toString() };
        }
        return set;
      })
    );
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getSetTypeColor = (type: SetType) => {
    switch (type) {
      case 'Warmup': return Colors.warning;
      case 'Drop': return Colors.info;
      case 'Failure': return Colors.error;
      default: return Colors.primary;
    }
  };

  const getSetTypeLabel = (type: SetType) => {
    switch (type) {
      case 'Warmup': return '웜업';
      case 'Drop': return '드롭';
      case 'Failure': return '한계';
      default: return '일반';
    }
  };

  const updateSetType = (setId: string, newType: SetType) => {
    setSets(prevSets => 
      prevSets.map(set => 
        set.id === setId ? { ...set, type: newType } : set
      )
    );
  };

  // Calculate enhanced workout statistics
  const completedSets = sets.filter(set => set.completed);
  const totalVolume = completedSets.reduce((total, set) => {
    const weight = parseFloat(set.weight) || 0;
    const reps = parseInt(set.reps) || 0;
    return total + (weight * reps);
  }, 0);

  // Calculate 1RM using Brzycki formula: Weight × (36 / (37 - Reps))
  const estimatedOneRM = completedSets.length > 0 ? Math.max(...completedSets.map(set => {
    const weight = parseFloat(set.weight) || 0;
    const reps = parseInt(set.reps) || 0;
    if (reps === 1) return weight;
    if (reps >= 37) return weight; // Avoid division by zero/negative
    return weight * (36 / (37 - reps));
  })) : 0;

  // Calculate max weight lifted
  const maxWeight = completedSets.length > 0 ? Math.max(...completedSets.map(set => 
    parseFloat(set.weight) || 0
  )) : 0;

  // Calculate average RPE
  const setsWithRPE = completedSets.filter(set => set.rpe);
  const averageRPE = setsWithRPE.length > 0 ? 
    setsWithRPE.reduce((total, set) => total + (set.rpe || 0), 0) / setsWithRPE.length : 0;

  return (
    <SafeAreaView style={styles.container}>
      {/* Rest Complete Message */}
      {showRestComplete && (
        <View style={styles.restCompleteBanner}>
          <Icon name="check-circle" size={24} color="#FFFFFF" />
          <Text style={styles.restCompleteText}>휴식 완료! 다음 세트를 시작하세요!</Text>
        </View>
      )}
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="close" size={24} color={Colors.text} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>{exerciseName}</Text>
          <Text style={styles.headerSubtitle}>
            {currentExerciseIndex + 1}/{routineExercises.length}
          </Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity 
            style={styles.explanationButton}
            onPress={() => setShowExplanations(true)}
            disabled={!exerciseData}
          >
            <Icon name="info-outline" size={24} color={exerciseData ? Colors.primary : Colors.textSecondary} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.helpButton}>
            <Icon name="help-outline" size={24} color={Colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Enhanced Workout Statistics */}
        <View style={styles.statsSection}>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>총 볼륨</Text>
              <Text style={styles.statValue}>{totalVolume.toFixed(0)}kg</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>예상 1RM</Text>
              <Text style={styles.statValue}>{estimatedOneRM.toFixed(0)}kg</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>최대 중량</Text>
              <Text style={styles.statValue}>{maxWeight.toFixed(0)}kg</Text>
            </View>
          </View>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>완료 세트</Text>
              <Text style={styles.statValue}>{completedSets.length}/{sets.length}</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>평균 RPE</Text>
              <Text style={styles.statValue}>{averageRPE > 0 ? averageRPE.toFixed(1) : '-'}</Text>
            </View>
          </View>
        </View>

        {(() => {
          const exerciseData = workout.getExerciseData(exerciseId);
          console.log('ExerciseTrackScreen - Checking progression data:', {
            exerciseId,
            hasExerciseData: !!exerciseData,
            hasProgressionSuggestion: !!(exerciseData?.progressionSuggestion),
            progressionSuggestion: exerciseData?.progressionSuggestion
          });
          
          if (!exerciseData || !exerciseData.progressionSuggestion) {
            console.log('No progression suggestion to display');
            return null;
          }
          const { originalWeight, suggestedWeight, reason, readiness } = exerciseData.progressionSuggestion;
          console.log('Rendering ProgressionIndicator with:', {
            originalWeight,
            suggestedWeight,
            reason,
            readiness
          });
          return (
            <ProgressionIndicator
              originalWeight={originalWeight}
              suggestedWeight={suggestedWeight}
              reason={reason}
              readiness={readiness}
            />
          );
        })()}

        {/* Sets Table */}
        <View style={styles.setsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>세트</Text>
            {isResting && restTimer && (
              <View style={styles.restTimer}>
                <Icon name="timer" size={16} color={Colors.warning} />
                <Text style={styles.restTimerText}>{formatTime(restTimer)}</Text>
              </View>
            )}
          </View>

          {/* Table Header */}
          <View style={styles.tableHeader}>
            <Text style={styles.tableHeaderText}>세트</Text>
            <Text style={styles.tableHeaderText}>타입</Text>
            <Text style={styles.tableHeaderText}>이전</Text>
            <Text style={styles.tableHeaderText}>중량(kg)</Text>
            <Text style={styles.tableHeaderText}>횟수</Text>
            <Text style={styles.tableHeaderText}>완료</Text>
            <Text style={styles.tableHeaderText}>상세</Text>
          </View>

          {/* Sets */}
          {sets.map((set, index) => (
            <React.Fragment key={set.id}>
              <View style={styles.setRow}>
                <Text style={styles.setNumber}>{index + 1}</Text>
                
                {/* Interactive Set Type Selector */}
                <TouchableOpacity 
                  style={[styles.setTypeButton, { backgroundColor: getSetTypeColor(set.type) }]}
                  onPress={() => {
                    // Cycle through set types
                    const types: SetType[] = ['Normal', 'Warmup', 'Drop', 'Failure'];
                    const currentIndex = types.indexOf(set.type);
                    const nextIndex = (currentIndex + 1) % types.length;
                    updateSetType(set.id, types[nextIndex]);
                  }}
                >
                  <Text style={styles.setTypeButtonText}>{getSetTypeLabel(set.type)}</Text>
                </TouchableOpacity>
                
                <View style={styles.previousData}>
                  <Text style={styles.previousText}>
                    {exerciseHistory.length > 0 && exerciseHistory[0].sets[index] 
                      ? `${exerciseHistory[0].sets[index].weight}kg × ${exerciseHistory[0].sets[index].reps}회`
                      : '-'}
                  </Text>
                </View>

                {/* Enhanced Weight Input with Quick Adjustments */}
                <View style={styles.weightInputContainer}>
                  <TouchableOpacity 
                    style={styles.quickAdjustButton}
                    onPress={() => adjustWeight(set.id, -2.5)}
                    disabled={set.completed}
                  >
                    <Icon name="remove" size={12} color={set.completed ? Colors.textSecondary : Colors.primary} />
                  </TouchableOpacity>
                  <TextInput
                    style={[styles.input, styles.weightInput, set.completed && styles.inputCompleted]}
                    value={set.weight}
                    onChangeText={(value) => updateSet(set.id, 'weight', value)}
                    keyboardType="numeric"
                    placeholder="0"
                    editable={!set.completed}
                  />
                  <TouchableOpacity 
                    style={styles.quickAdjustButton}
                    onPress={() => adjustWeight(set.id, 2.5)}
                    disabled={set.completed}
                  >
                    <Icon name="add" size={12} color={set.completed ? Colors.textSecondary : Colors.primary} />
                  </TouchableOpacity>
                </View>

                <View style={styles.repsInputContainer}>
                  <TextInput
                    style={[styles.input, styles.repsInput, set.completed && styles.inputCompleted]}
                    value={set.reps}
                    onChangeText={(value) => updateSet(set.id, 'reps', value)}
                    keyboardType="numeric"
                    placeholder="0"
                    editable={!set.completed}
                  />
                </View>

                <TouchableOpacity
                  style={[styles.checkbox, set.completed && styles.checkboxCompleted]}
                  onPress={() => toggleSetComplete(set.id)}
                >
                  {set.completed && <Icon name="check" size={16} color="#FFFFFF" />}
                </TouchableOpacity>

                {/* Expand/Collapse Button */}
                <TouchableOpacity
                  style={styles.expandButton}
                  onPress={() => toggleSetExpansion(set.id)}
                >
                  <Icon 
                    name={expandedSets.has(set.id) ? "expand-less" : "expand-more"} 
                    size={20} 
                    color={Colors.textSecondary} 
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.removeSetButton}
                  onPress={() => removeSet(set.id)}
                >
                  <Icon name="remove" size={16} color={Colors.error} />
                </TouchableOpacity>
              </View>

              {/* Expandable Set Details */}
              {expandedSets.has(set.id) && (
                <View style={styles.expandedSetDetails}>
                  {/* Set Type Section */}
                  <View style={styles.setTypeSection}>
                    <Text style={styles.detailLabel}>세트 타입</Text>
                    <View style={styles.setTypeOptions}>
                      {(['Normal', 'Warmup', 'Drop', 'Failure'] as SetType[]).map(type => (
                        <TouchableOpacity
                          key={type}
                          style={[
                            styles.setTypeOptionButton,
                            { backgroundColor: set.type === type ? getSetTypeColor(type) : Colors.surface },
                            { borderColor: getSetTypeColor(type) }
                          ]}
                          onPress={() => updateSetType(set.id, type)}
                        >
                          <Text style={[
                            styles.setTypeOptionText,
                            { color: set.type === type ? '#FFFFFF' : getSetTypeColor(type) }
                          ]}>
                            {getSetTypeLabel(type)}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>

                  {/* RPE Section */}
                  <View style={styles.rpeSection}>
                    <Text style={styles.detailLabel}>RPE (자각운동강도)</Text>
                    <View style={styles.rpeButtons}>
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(rpe => (
                        <TouchableOpacity
                          key={rpe}
                          style={[
                            styles.rpeButton,
                            set.rpe === rpe && styles.rpeButtonActive
                          ]}
                          onPress={() => updateSet(set.id, 'rpe', rpe)}
                        >
                          <Text style={[
                            styles.rpeButtonText,
                            set.rpe === rpe && styles.rpeButtonTextActive
                          ]}>
                            {rpe}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>

                  {/* Notes Section */}
                  <View style={styles.notesSection}>
                    <Text style={styles.detailLabel}>메모</Text>
                    <TextInput
                      style={styles.notesInput}
                      value={set.notes || ''}
                      onChangeText={(value) => updateSet(set.id, 'notes', value)}
                      placeholder="세트에 대한 메모를 입력하세요... (예: 폼 체크, 개인 기록, 느낌 등)"
                      multiline
                      numberOfLines={2}
                    />
                  </View>
                </View>
              )}
            </React.Fragment>
          ))}

          <View style={styles.setActionsContainer}>
            <TouchableOpacity style={styles.addSetButton} onPress={addSet}>
              <Icon name="add" size={20} color={Colors.primary} />
              <Text style={styles.addSetText}>세트추가</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Exercise GIF */}
        <View style={styles.mediaSection}>
          <Text style={styles.sectionTitle}>운동 동작</Text>
          <ExerciseGifDisplay exerciseId={exerciseId} />
        </View>

        {/* Previous Records Section */}
        {exerciseHistory.length > 0 && (
          <View style={styles.historySection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>이전 기록</Text>
              <View style={styles.historyPagination}>
                <TouchableOpacity
                  style={[styles.pageButton, historyPage === 0 && styles.pageButtonDisabled]}
                  onPress={() => setHistoryPage(Math.max(0, historyPage - 1))}
                  disabled={historyPage === 0}
                >
                  <Icon name="chevron-left" size={20} color={historyPage === 0 ? Colors.textSecondary : Colors.primary} />
                </TouchableOpacity>
                <Text style={styles.pageText}>{historyPage + 1} / {exerciseHistory.length}</Text>
                <TouchableOpacity
                  style={[styles.pageButton, historyPage >= exerciseHistory.length - 1 && styles.pageButtonDisabled]}
                  onPress={() => setHistoryPage(Math.min(exerciseHistory.length - 1, historyPage + 1))}
                  disabled={historyPage >= exerciseHistory.length - 1}
                >
                  <Icon name="chevron-right" size={20} color={historyPage >= exerciseHistory.length - 1 ? Colors.textSecondary : Colors.primary} />
                </TouchableOpacity>
              </View>
            </View>

            {exerciseHistory[historyPage] && (
              <View style={styles.historyCard}>
                <View style={styles.historyHeader}>
                  <Text style={styles.historyDate}>
                    {new Date(exerciseHistory[historyPage].date).toLocaleDateString('ko-KR', { 
                      month: 'long', 
                      day: 'numeric',
                      weekday: 'short'
                    })}
                  </Text>
                  <Text style={styles.historyWorkout}>{exerciseHistory[historyPage].workoutName}</Text>
                </View>
                
                <View style={styles.historyStats}>
                  <View style={styles.historyStatItem}>
                    <Text style={styles.historyStatLabel}>최대 중량</Text>
                    <Text style={styles.historyStatValue}>{exerciseHistory[historyPage].maxWeight}kg</Text>
                  </View>
                  <View style={styles.historyStatItem}>
                    <Text style={styles.historyStatLabel}>총 볼륨</Text>
                    <Text style={styles.historyStatValue}>{exerciseHistory[historyPage].totalVolume.toLocaleString()}kg</Text>
                  </View>
                </View>

                <View style={styles.historySets}>
                  {exerciseHistory[historyPage].sets.map((set, index) => (
                    <View key={index} style={styles.historySet}>
                      <Text style={styles.historySetNumber}>세트 {index + 1}</Text>
                      <Text style={styles.historySetData}>
                        {set.weight}kg × {set.reps}회
                        {set.type !== 'Normal' && ` (${getSetTypeLabel(set.type as SetType)})`}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            )}
          </View>
        )}
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity 
          style={[styles.navButton, currentExerciseIndex === 0 && styles.navButtonDisabled]}
          onPress={handlePreviousExercise}
          disabled={currentExerciseIndex === 0}
        >
          <Icon name="chevron-left" size={24} color={currentExerciseIndex === 0 ? Colors.textSecondary : Colors.text} />
          <Text style={[styles.navButtonText, currentExerciseIndex === 0 && styles.navButtonTextDisabled]}>이전 운동</Text>
        </TouchableOpacity>

        <View style={styles.navCenter}>
          <Text style={styles.navCenterText}>
            {completedSets.length}/{sets.length} 세트 완료
          </Text>
          <Text style={styles.navCenterSubtext}>
            {currentExerciseIndex + 1}/{routineExercises.length} 운동
          </Text>
        </View>

        {currentExerciseIndex >= routineExercises.length - 1 && routineExercises.length > 0 ? (
          // SEPARATE 완료 BUTTON - Only appears on last exercise
          <TouchableOpacity 
            style={[styles.navButton, styles.completeButton]}
            onPress={handleCompleteWorkout}
            activeOpacity={0.7}
          >
            <Text style={[styles.navButtonText, styles.completeButtonText]}>완료</Text>
            <Icon name="check-circle" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        ) : (
          // REGULAR 다음 운동 BUTTON - For navigation between exercises
          <TouchableOpacity 
            style={styles.navButton}
            onPress={handleNextExercise}
            activeOpacity={0.7}
          >
            <Text style={styles.navButtonText}>다음 운동</Text>
            <Icon name="chevron-right" size={24} color={Colors.text} />
          </TouchableOpacity>
        )}
      </View>

      {/* Exercise Explanation Modal */}
      {exerciseData && (
        <Modal
          visible={showExplanations}
          animationType="slide"
          presentationStyle="pageSheet"
          onRequestClose={() => setShowExplanations(false)}
        >
          <SafeAreaView style={styles.modalContainer}>
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <TouchableOpacity 
                onPress={() => setShowExplanations(false)} 
                style={styles.modalCloseButton}
              >
                <Icon name="close" size={24} color={Colors.text} />
              </TouchableOpacity>
              <Text style={styles.modalHeaderTitle}>운동 설명</Text>
              <View style={styles.modalPlaceholder} />
            </View>

            <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
              {/* Exercise Title */}
              <View style={styles.modalTitleSection}>
                <Text style={styles.modalExerciseName}>{exerciseData.name.korean}</Text>
                <Text style={styles.modalExerciseEnglish}>{exerciseData.name.english}</Text>
              </View>

              {/* Exercise Info */}
              <View style={styles.modalInfoSection}>
                <View style={styles.modalInfoGrid}>
                  <View style={styles.modalInfoItem}>
                    <Text style={styles.modalInfoLabel}>분류</Text>
                    <Text style={styles.modalInfoValue}>
                      {exerciseData.category === 'compound' ? '복합운동' : '고립운동'}
                    </Text>
                  </View>
                  <View style={styles.modalInfoItem}>
                    <Text style={styles.modalInfoLabel}>난이도</Text>
                    <Text style={styles.modalInfoValue}>
                      {exerciseData.difficulty === 'beginner' ? '초급자' : 
                       exerciseData.difficulty === 'intermediate' ? '중급자' : '고급자'}
                    </Text>
                  </View>
                </View>
              </View>

              {/* Description */}
              <View style={styles.modalSection}>
                <Text style={styles.modalSectionTitle}>운동 설명</Text>
                <Text style={styles.modalDescription}>{exerciseData.description.korean}</Text>
              </View>

              {/* Target Muscles */}
              <View style={styles.modalSection}>
                <Text style={styles.modalSectionTitle}>타겟 근육</Text>
                <View style={styles.modalMuscleSection}>
                  <Text style={styles.modalMuscleLabel}>주동근:</Text>
                  <Text style={styles.modalMuscleValue}>
                    {exerciseData.targetMuscles.primary.join(', ')}
                  </Text>
                </View>
                {exerciseData.targetMuscles.secondary.length > 0 && (
                  <View style={styles.modalMuscleSection}>
                    <Text style={styles.modalMuscleLabel}>보조근:</Text>
                    <Text style={styles.modalMuscleValue}>
                      {exerciseData.targetMuscles.secondary.join(', ')}
                    </Text>
                  </View>
                )}
              </View>

              {/* Equipment */}
              <View style={styles.modalSection}>
                <Text style={styles.modalSectionTitle}>필요 장비</Text>
                <Text style={styles.modalEquipment}>{exerciseData.equipment.join(', ')}</Text>
              </View>

              {/* Instructions */}
              <View style={styles.modalSection}>
                <Text style={styles.modalSectionTitle}>운동 방법</Text>
                {exerciseData.instructions.korean.map((instruction, index) => (
                  <View key={index} style={styles.modalInstructionItem}>
                    <Text style={styles.modalInstructionNumber}>{`${index + 1}.`}</Text>
                    <Text style={styles.modalInstructionText}>{instruction}</Text>
                  </View>
                ))}
              </View>

              {/* Tips */}
              {exerciseData.tips && exerciseData.tips.korean.length > 0 && (
                <View style={styles.modalSection}>
                  <Text style={styles.modalSectionTitle}>운동 팁</Text>
                  {exerciseData.tips.korean.map((tip, index) => (
                    <View key={index} style={styles.modalTipItem}>
                      <Text style={styles.modalTipBullet}>💡</Text>
                      <Text style={styles.modalTipText}>{tip}</Text>
                    </View>
                  ))}
                </View>
              )}

              {/* Sets & Reps Recommendations */}
              <View style={styles.modalSection}>
                <Text style={styles.modalSectionTitle}>권장 세트 & 반복수</Text>
                <View style={styles.modalSetsRepsGrid}>
                  <View style={styles.modalSetsRepsItem}>
                    <Text style={styles.modalSetsRepsLabel}>초급자</Text>
                    <Text style={styles.modalSetsRepsValue}>
                      {exerciseData.sets.beginner} × {exerciseData.reps.beginner}
                    </Text>
                  </View>
                  <View style={styles.modalSetsRepsItem}>
                    <Text style={styles.modalSetsRepsLabel}>중급자</Text>
                    <Text style={styles.modalSetsRepsValue}>
                      {exerciseData.sets.intermediate} × {exerciseData.reps.intermediate}
                    </Text>
                  </View>
                  <View style={styles.modalSetsRepsItem}>
                    <Text style={styles.modalSetsRepsLabel}>고급자</Text>
                    <Text style={styles.modalSetsRepsValue}>
                      {exerciseData.sets.advanced} × {exerciseData.reps.advanced}
                    </Text>
                  </View>
                </View>
              </View>
            </ScrollView>
          </SafeAreaView>
        </Modal>
      )}
    </SafeAreaView>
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
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backButton: {
    padding: 8,
    marginRight: 8,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  headerSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  explanationButton: {
    padding: 8,
    marginRight: 8,
  },
  helpButton: {
    padding: 8,
    marginLeft: 8,
  },
  statsSection: {
    backgroundColor: Colors.surface,
    margin: 16,
    marginBottom: 0,
    padding: 16,
    borderRadius: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  setsSection: {
    backgroundColor: Colors.surface,
    margin: 16,
    padding: 20,
    borderRadius: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  restTimer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.warning + '20',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  restTimerText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.warning,
  },
  tableHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: Colors.border,
    marginBottom: 8,
  },
  tableHeaderText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.textSecondary,
    textAlign: 'center',
    flex: 1,
  },
  setRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    minHeight: 48,
  },
  setNumber: {
    flex: 0.5,
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
    textAlign: 'center',
  },
  setTypeButton: {
    flex: 1,
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  setTypeButtonText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  previousData: {
    flex: 1,
    alignItems: 'center',
  },
  previousText: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  input: {
    height: 36,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 6,
    paddingHorizontal: 4,
    textAlign: 'center',
    fontSize: 14,
    backgroundColor: Colors.background,
  },
  inputCompleted: {
    backgroundColor: Colors.success + '20',
    borderColor: Colors.success,
  },
  checkbox: {
    flex: 0.5,
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 8,
  },
  checkboxCompleted: {
    backgroundColor: Colors.success,
    borderColor: Colors.success,
  },
  removeSetButton: {
    padding: 8,
  },
  setActionsContainer: {
    marginTop: 16,
  },
  addSetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: Colors.primary,
    borderStyle: 'dashed',
    borderRadius: 8,
    gap: 4,
  },
  addSetText: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  mediaSection: {
    backgroundColor: Colors.surface,
    margin: 16,
    padding: 20,
    borderRadius: 16,
  },
  historySection: {
    backgroundColor: Colors.surface,
    margin: 16,
    marginTop: 0,
    padding: 20,
    borderRadius: 16,
  },
  historyPagination: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  pageButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: Colors.background,
  },
  pageButtonDisabled: {
    opacity: 0.5,
  },
  pageText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  historyCard: {
    marginTop: 16,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  historyDate: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  historyWorkout: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  historyStats: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  historyStatItem: {
    flex: 1,
  },
  historyStatLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  historyStatValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  historySets: {
    gap: 8,
  },
  historySet: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: Colors.background,
    borderRadius: 8,
  },
  historySetNumber: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  historySetData: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.text,
  },
  gifContainer: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: Colors.background,
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 12,
    position: 'relative',
  },
  exerciseGif: {
    width: '100%',
    height: '100%',
  },
  placeholderContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 8,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.background + 'E6', // Semi-transparent
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 8,
  },
  debugInfo: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: Colors.surface + 'CC',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  debugText: {
    fontSize: 10,
    color: Colors.textSecondary,
  },
  expandButton: {
    flex: 0.5,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 4,
  },
  expandedSetDetails: {
    backgroundColor: Colors.background,
    marginHorizontal: 16,
    marginBottom: 8,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  setTypeSection: {
    marginBottom: 16,
  },
  setTypeOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  setTypeOptionButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  setTypeOptionText: {
    fontSize: 14,
    fontWeight: '600',
  },
  rpeSection: {
    marginBottom: 16,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
  },
  rpeButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  rpeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rpeButtonActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  rpeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  rpeButtonTextActive: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  notesSection: {
    marginBottom: 0,
  },
  notesInput: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: Colors.text,
    minHeight: 60,
    textAlignVertical: 'top',
  },
  weightInputContainer: {
    flex: 1.5,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 4,
    gap: 2,
  },
  weightInput: {
    flex: 1,
    minWidth: 50,
  },
  repsInputContainer: {
    flex: 1,
    marginHorizontal: 4,
  },
  repsInput: {
    flex: 1,
    minWidth: 40,
  },
  quickAdjustButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },

  bottomNavigation: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 4,
  },
  navButtonText: {
    fontSize: 16,
    color: Colors.text,
    fontWeight: '600',
  },
  navButtonDisabled: {
    opacity: 0.5,
  },
  navButtonTextDisabled: {
    color: Colors.textSecondary,
    opacity: 0.5,
  },
  navCenter: {
    flex: 1,
    alignItems: 'center',
  },
  navCenterText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  navCenterSubtext: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '400',
    marginTop: 2,
  },
  completeButton: {
    backgroundColor: Colors.success,
    elevation: 3,
    shadowColor: Colors.success,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  completeButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  finishButton: {
    backgroundColor: Colors.success,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginTop: 4,
  },
  finishButtonDisabled: {
    backgroundColor: Colors.textSecondary,
    opacity: 0.6,
  },
  finishButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  finishButtonTextDisabled: {
    color: '#CCCCCC',
  },
  restCompleteBanner: {
    position: 'absolute',
    top: 100,
    left: 20,
    right: 20,
    backgroundColor: Colors.success,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 8,
    zIndex: 1000,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  restCompleteText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },

  // Modal Styles
  modalContainer: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  modalCloseButton: {
    padding: 8,
    marginRight: 8,
  },
  modalHeaderTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    textAlign: 'center',
  },
  modalPlaceholder: {
    width: 40,
  },
  modalContent: {
    flex: 1,
    paddingHorizontal: 20,
  },
  modalTitleSection: {
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    alignItems: 'center',
  },
  modalExerciseName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
    textAlign: 'center',
    marginBottom: 8,
  },
  modalExerciseEnglish: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  modalInfoSection: {
    paddingVertical: 16,
  },
  modalInfoGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  modalInfoItem: {
    alignItems: 'center',
    flex: 1,
  },
  modalInfoLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  modalInfoValue: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  modalSection: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  modalSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 12,
  },
  modalDescription: {
    fontSize: 16,
    color: Colors.text,
    lineHeight: 24,
  },
  modalMuscleSection: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  modalMuscleLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
    width: 60,
  },
  modalMuscleValue: {
    fontSize: 14,
    color: Colors.text,
    flex: 1,
  },
  modalEquipment: {
    fontSize: 16,
    color: Colors.text,
    lineHeight: 24,
  },
  modalInstructionItem: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  modalInstructionNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
    width: 24,
  },
  modalInstructionText: {
    fontSize: 16,
    color: Colors.text,
    flex: 1,
    lineHeight: 24,
  },
  modalTipItem: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  modalTipBullet: {
    fontSize: 16,
    marginRight: 8,
  },
  modalTipText: {
    fontSize: 16,
    color: Colors.text,
    flex: 1,
    lineHeight: 24,
  },
  modalSetsRepsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  modalSetsRepsItem: {
    alignItems: 'center',
    flex: 1,
    backgroundColor: Colors.surface,
    padding: 12,
    borderRadius: 8,
    marginHorizontal: 4,
  },
  modalSetsRepsLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  modalSetsRepsValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
  },

});