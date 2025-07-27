import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet } from 'react-native';
import 'react-native-gesture-handler';
import AppNavigator from './src/navigation/AppNavigator';
import notificationService from './src/services/notification.service';
import { WorkoutProvider } from './src/contexts/WorkoutContext';
import { checkBackendConnection } from './src/utils/apiWrapper';
import networkService from './src/services/network.service';
import OfflineIndicator from './src/components/common/OfflineIndicator';
import LoadingIndicator from './src/components/common/LoadingIndicator';

export default function App() {
  useEffect(() => {
    // Initialize network monitoring first
    networkService.initialize();
    
    // Check backend connection on startup
    checkBackendConnection();
    
    // Initialize notifications
    notificationService.initialize();

    // Add notification listeners
    notificationService.addNotificationListeners(
      (notification) => {
        console.log('Notification received:', notification);
      },
      (response) => {
        console.log('Notification response:', response);
        // Handle notification tap
        const data = response.notification.request.content.data;
        if (data?.type === 'workout_reminder') {
          // Navigate to workout screen
        } else if (data?.type === 'social') {
          // Navigate to social screen
        } else if (data?.type === 'achievement') {
          // Navigate to achievements screen
        }
      }
    );

    // Cleanup function
    return () => {
      networkService.cleanup();
    };
  }, []);

  return (
    <WorkoutProvider>
      <View style={styles.container}>
        <OfflineIndicator position="top" />
        <AppNavigator />
        <LoadingIndicator />
        <StatusBar style="auto" />
      </View>
    </WorkoutProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
