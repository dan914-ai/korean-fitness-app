import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import 'react-native-gesture-handler';
import AppNavigator from './src/navigation/AppNavigator';
import notificationService from './src/services/notification.service';

export default function App() {
  useEffect(() => {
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
  }, []);

  return (
    <>
      <AppNavigator />
      <StatusBar style="auto" />
    </>
  );
}
