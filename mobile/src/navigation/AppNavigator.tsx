import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, ActivityIndicator } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

import { RootStackParamList, MainTabParamList, AuthStackParamList, HomeStackParamList, RecordStackParamList, StatsStackParamList, SocialStackParamList, MenuStackParamList } from './types';
import { Colors } from '../constants/colors';
import authService from '../services/auth.service';

// Import screens
import LoginScreen from '../screens/auth/LoginScreen';
import HomeScreen from '../screens/home/HomeScreen';
import RoutineDetailScreen from '../screens/home/RoutineDetailScreen';
import CreateRoutineScreen from '../screens/home/CreateRoutineScreen';
import RoutineManagementScreen from '../screens/home/RoutineManagementScreen';
import ExerciseTrackScreen from '../screens/home/ExerciseTrackScreen';
import WorkoutSessionScreen from '../screens/home/WorkoutSessionScreen';
import WorkoutCompleteScreen from '../screens/home/WorkoutCompleteScreen';
import RecordScreen from '../screens/record/RecordScreen';
import CreateWorkoutScreen from '../screens/record/CreateWorkoutScreen';
import ExerciseSelectionScreen from '../screens/record/ExerciseSelectionScreen';
import ActiveWorkoutScreen from '../screens/record/ActiveWorkoutScreen';
import WorkoutHistoryScreen from '../screens/record/WorkoutHistoryScreen';
import WorkoutDetailScreen from '../screens/record/WorkoutDetailScreen';
import WorkoutSummaryScreen from '../screens/record/WorkoutSummaryScreen';
import ExerciseHistoryScreen from '../screens/record/ExerciseHistoryScreen';
import ProgressPhotosScreen from '../screens/record/ProgressPhotosScreen';
import BodyMeasurementsScreen from '../screens/record/BodyMeasurementsScreen';
import InBodyScreen from '../screens/record/InBodyScreen';
import AddInBodyRecordScreen from '../screens/record/AddInBodyRecordScreen';
import InBodySuccessScreen from '../screens/record/InBodySuccessScreen';
import StatsScreen from '../screens/stats/StatsScreen';
import WorkoutAnalyticsScreen from '../screens/stats/WorkoutAnalyticsScreen';
import StrengthProgressScreen from '../screens/stats/StrengthProgressScreen';
import BodyMeasurementsScreenStats from '../screens/stats/BodyMeasurementsScreen';
import ProgressPhotosScreenStats from '../screens/stats/ProgressPhotosScreen';
import AchievementsScreen from '../screens/stats/AchievementsScreen';
import DataExportScreen from '../screens/stats/DataExportScreen';
import SocialScreen from '../screens/social/SocialScreen';
import FeedScreen from '../screens/social/FeedScreen';
import UserSearchScreen from '../screens/social/UserSearchScreen';
import ChallengesScreen from '../screens/social/ChallengesScreen';
import UserProfileScreen from '../screens/social/UserProfileScreen';
import NotificationsScreen from '../screens/social/NotificationsScreen';
import MenuScreen from '../screens/menu/MenuScreen';
import ProfileScreen from '../screens/menu/ProfileScreen';
import SettingsScreen from '../screens/menu/SettingsScreen';
import NotificationSettingsScreen from '../screens/menu/NotificationSettingsScreen';
import LanguageSettingsScreen from '../screens/menu/LanguageSettingsScreen';
import UnitSettingsScreen from '../screens/menu/UnitSettingsScreen';
import PrivacySettingsScreen from '../screens/menu/PrivacySettingsScreen';
import AboutScreen from '../screens/menu/AboutScreen';
import HelpScreen from '../screens/menu/HelpScreen';
import WorkoutProgramsScreen from '../screens/menu/WorkoutProgramsScreen';
import OneRMCalculatorScreen from '../screens/calculators/OneRMCalculatorScreen';
import CalorieCalculatorScreen from '../screens/calculators/CalorieCalculatorScreen';
import MacroCalculatorScreen from '../screens/calculators/MacroCalculatorScreen';
import { ExerciseTestScreen } from '../screens/ExerciseTestScreen';
// Temporarily commented out for testing
// import RecoveryDashboardScreen from '../screens/home/RecoveryDashboardScreen';
// import DOMSSurveyScreen from '../screens/home/DOMSSurveyScreen';
// import RecoveryHistoryScreen from '../screens/home/RecoveryHistoryScreen';

const RootStack = createStackNavigator<RootStackParamList>();
const AuthStack = createStackNavigator<AuthStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();
const HomeStack = createStackNavigator<HomeStackParamList>();
const RecordStack = createStackNavigator<RecordStackParamList>();
const StatsStack = createStackNavigator<StatsStackParamList>();
const SocialStack = createStackNavigator<SocialStackParamList>();
const MenuStack = createStackNavigator<MenuStackParamList>();

function AuthNavigator() {
  return (
    <AuthStack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <AuthStack.Screen name="Login" component={LoginScreen} />
    </AuthStack.Navigator>
  );
}

function HomeStackNavigator() {
  return (
    <HomeStack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: Colors.surface,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: Colors.border,
        },
        headerTintColor: Colors.text,
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 18,
        },
      }}
    >
      <HomeStack.Screen 
        name="HomeScreen" 
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <HomeStack.Screen 
        name="RoutineDetail" 
        component={RoutineDetailScreen}
        options={{ headerShown: false }}
      />
      <HomeStack.Screen 
        name="CreateRoutine" 
        component={CreateRoutineScreen}
        options={{ headerShown: false }}
      />
      <HomeStack.Screen 
        name="RoutineManagement" 
        component={RoutineManagementScreen}
        options={{ headerShown: false }}
      />
      <HomeStack.Screen 
        name="ExerciseTrack" 
        component={ExerciseTrackScreen}
        options={{ headerShown: false }}
      />
      <HomeStack.Screen 
        name="WorkoutSession" 
        component={WorkoutSessionScreen}
        options={{ headerShown: false }}
      />
      <HomeStack.Screen 
        name="WorkoutComplete" 
        component={WorkoutCompleteScreen}
        options={{ headerShown: false }}
      />
      {/* Temporarily commented out for testing */}
      {/*<HomeStack.Screen 
        name="RecoveryDashboard" 
        component={RecoveryDashboardScreen}
        options={{ headerShown: false }}
      />
      <HomeStack.Screen 
        name="DOMSSurvey" 
        component={DOMSSurveyScreen}
        options={{ headerShown: false }}
      />
      <HomeStack.Screen 
        name="RecoveryHistory" 
        component={RecoveryHistoryScreen}
        options={{ headerShown: false }}
      />*/}
    </HomeStack.Navigator>
  );
}

function RecordStackNavigator() {
  return (
    <RecordStack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: Colors.surface,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: Colors.border,
        },
        headerTintColor: Colors.text,
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 18,
        },
      }}
    >
      <RecordStack.Screen 
        name="RecordMain" 
        component={RecordScreen}
        options={{ headerShown: false }}
      />
      <RecordStack.Screen 
        name="CreateWorkout" 
        component={CreateWorkoutScreen}
        options={{ title: '새 운동' }}
      />
      <RecordStack.Screen 
        name="ExerciseSelection" 
        component={ExerciseSelectionScreen}
        options={{ title: '운동 선택' }}
      />
      <RecordStack.Screen 
        name="ActiveWorkout" 
        component={ActiveWorkoutScreen}
        options={{ 
          title: '운동 중',
          headerLeft: () => null, // Prevent going back during workout
          gestureEnabled: false,
        }}
      />
      <RecordStack.Screen 
        name="WorkoutComplete" 
        component={WorkoutCompleteScreen}
        options={{ 
          title: '운동 완료',
          headerLeft: () => null,
          gestureEnabled: false,
        }}
      />
      <RecordStack.Screen 
        name="WorkoutHistory" 
        component={WorkoutHistoryScreen}
        options={{ headerShown: false }}
      />
      <RecordStack.Screen 
        name="WorkoutDetail" 
        component={WorkoutDetailScreen}
        options={{ title: '운동 상세' }}
      />
      <RecordStack.Screen 
        name="WorkoutSummary" 
        component={WorkoutSummaryScreen}
        options={{ headerShown: false }}
      />
      <RecordStack.Screen 
        name="ExerciseHistory" 
        component={ExerciseHistoryScreen}
        options={{ headerShown: false }}
      />
      <RecordStack.Screen 
        name="ProgressPhotos" 
        component={ProgressPhotosScreen}
        options={{ title: '진행 사진' }}
      />
      <RecordStack.Screen 
        name="BodyMeasurements" 
        component={BodyMeasurementsScreen}
        options={{ title: '신체 측정' }}
      />
      <RecordStack.Screen 
        name="InBodyScreen" 
        component={InBodyScreen}
        options={{ headerShown: false }}
      />
      <RecordStack.Screen 
        name="AddInBodyRecord" 
        component={AddInBodyRecordScreen}
        options={{ title: '인바디 기록 추가' }}
      />
      <RecordStack.Screen 
        name="InBodySuccess" 
        component={InBodySuccessScreen}
        options={{ headerShown: false }}
      />
    </RecordStack.Navigator>
  );
}

function StatsStackNavigator() {
  return (
    <StatsStack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: Colors.surface,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: Colors.border,
        },
        headerTintColor: Colors.text,
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 18,
        },
      }}
    >
      <StatsStack.Screen 
        name="StatsMain" 
        component={StatsScreen}
        options={{ headerShown: false }}
      />
      <StatsStack.Screen 
        name="WorkoutAnalytics" 
        component={WorkoutAnalyticsScreen}
        options={{ headerShown: false }}
      />
      <StatsStack.Screen 
        name="StrengthProgress" 
        component={StrengthProgressScreen}
        options={{ headerShown: false }}
      />
      <StatsStack.Screen 
        name="BodyMeasurements" 
        component={BodyMeasurementsScreenStats}
        options={{ headerShown: false }}
      />
      <StatsStack.Screen 
        name="ProgressPhotos" 
        component={ProgressPhotosScreenStats}
        options={{ headerShown: false }}
      />
      <StatsStack.Screen 
        name="Achievements" 
        component={AchievementsScreen}
        options={{ headerShown: false }}
      />
      <StatsStack.Screen 
        name="DataExport" 
        component={DataExportScreen}
        options={{ headerShown: false }}
      />
    </StatsStack.Navigator>
  );
}

function SocialStackNavigator() {
  return (
    <SocialStack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: Colors.surface,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: Colors.border,
        },
        headerTintColor: Colors.text,
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 18,
        },
      }}
    >
      <SocialStack.Screen 
        name="SocialMain" 
        component={SocialScreen}
        options={{ headerShown: false }}
      />
      <SocialStack.Screen 
        name="Feed" 
        component={FeedScreen}
        options={{ title: '피드' }}
      />
      <SocialStack.Screen 
        name="UserSearch" 
        component={UserSearchScreen}
        options={{ title: '사용자 찾기' }}
      />
      <SocialStack.Screen 
        name="Challenges" 
        component={ChallengesScreen}
        options={{ title: '챌린지' }}
      />
      <SocialStack.Screen 
        name="UserProfile" 
        component={UserProfileScreen}
        options={{ headerShown: false }}
      />
      <SocialStack.Screen 
        name="Notifications" 
        component={NotificationsScreen}
        options={{ headerShown: false }}
      />
    </SocialStack.Navigator>
  );
}

function MenuStackNavigator() {
  return (
    <MenuStack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: Colors.surface,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: Colors.border,
        },
        headerTintColor: Colors.text,
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 18,
        },
      }}
    >
      <MenuStack.Screen 
        name="MenuMain" 
        component={MenuScreen}
        options={{ headerShown: false }}
      />
      <MenuStack.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{ headerShown: false }}
      />
      <MenuStack.Screen 
        name="Settings" 
        component={SettingsScreen}
        options={{ headerShown: false }}
      />
      <MenuStack.Screen 
        name="NotificationSettings" 
        component={NotificationSettingsScreen}
        options={{ headerShown: false }}
      />
      <MenuStack.Screen 
        name="LanguageSettings" 
        component={LanguageSettingsScreen}
        options={{ headerShown: false }}
      />
      <MenuStack.Screen 
        name="UnitSettings" 
        component={UnitSettingsScreen}
        options={{ headerShown: false }}
      />
      <MenuStack.Screen 
        name="PrivacySettings" 
        component={PrivacySettingsScreen}
        options={{ headerShown: false }}
      />
      <MenuStack.Screen 
        name="About" 
        component={AboutScreen}
        options={{ headerShown: false }}
      />
      <MenuStack.Screen 
        name="Help" 
        component={HelpScreen}
        options={{ headerShown: false }}
      />
      <MenuStack.Screen 
        name="WorkoutPrograms" 
        component={WorkoutProgramsScreen}
        options={{ headerShown: false }}
      />
      <MenuStack.Screen 
        name="ExerciseTest" 
        component={ExerciseTestScreen}
        options={{ title: '운동 GIF 테스트' }}
      />
      <MenuStack.Screen 
        name="OneRMCalculator" 
        component={OneRMCalculatorScreen}
        options={{ title: '1RM 계산기' }}
      />
      <MenuStack.Screen 
        name="CalorieCalculator" 
        component={CalorieCalculatorScreen}
        options={{ title: '칼로리 계산기' }}
      />
      <MenuStack.Screen 
        name="MacroCalculator" 
        component={MacroCalculatorScreen}
        options={{ title: '매크로 계산기' }}
      />
    </MenuStack.Navigator>
  );
}

function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: string;

          switch (route.name) {
            case '홈':
              iconName = 'home';
              break;
            case '기록':
              iconName = 'edit-note';
              break;
            case '통계':
              iconName = 'bar-chart';
              break;
            case '메뉴':
              iconName = 'menu';
              break;
            default:
              iconName = 'home';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: Colors.tabBarActive,
        tabBarInactiveTintColor: Colors.tabBarInactive,
        tabBarStyle: {
          backgroundColor: Colors.surface,
          borderTopWidth: 1,
          borderTopColor: Colors.border,
          paddingBottom: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
        },
      })}
    >
      <Tab.Screen 
        name="홈" 
        component={HomeStackNavigator} 
        options={{ headerShown: false }}
      />
      <Tab.Screen 
        name="기록" 
        component={RecordStackNavigator} 
        options={{ headerShown: false }}
      />
      <Tab.Screen 
        name="통계" 
        component={StatsStackNavigator} 
        options={{ headerShown: false }}
      />
      <Tab.Screen 
        name="메뉴" 
        component={MenuStackNavigator} 
        options={{ headerShown: false }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(true); // Bypass login for testing

  // Commented out for now - will re-enable when backend is ready
  /*
  useEffect(() => {
    checkAuthStatus();
    
    // Listen for auth state changes
    const handleAuthStateChange = (authenticated: boolean) => {
      setIsAuthenticated(authenticated);
    };
    
    authService.addAuthStateChangeListener(handleAuthStateChange);
    
    // Cleanup listener on unmount
    return () => {
      authService.removeAuthStateChangeListener(handleAuthStateChange);
    };
  }, []);

  const checkAuthStatus = async () => {
    try {
      const authenticated = await authService.validateToken();
      setIsAuthenticated(authenticated);
    } catch (error) {
      console.error('Auth check error:', error);
      setIsAuthenticated(false);
    } finally {
      setIsLoading(false);
    }
  };
  */

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated ? (
          <RootStack.Screen name="Main" component={MainTabNavigator} />
        ) : (
          <RootStack.Screen name="Auth" component={AuthNavigator} />
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
}