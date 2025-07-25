import AsyncStorage from '@react-native-async-storage/async-storage';
import api from './api';
import { API_ENDPOINTS } from '../constants/api';
import { AuthResponse, User } from '../types';
import notificationService from './notification.service';

class AuthService {
  private authStateChangeListeners: Array<(isAuthenticated: boolean) => void> = [];
  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>(API_ENDPOINTS.AUTH.LOGIN, {
      email,
      password,
    });
    
    await AsyncStorage.setItem('authToken', response.data.token);
    await AsyncStorage.setItem('user', JSON.stringify(response.data.user));
    
    // Initialize notifications after login
    await notificationService.initialize();
    
    // Notify listeners
    this.notifyAuthStateChange(true);
    
    return response.data;
  }

  async register(username: string, email: string, password: string): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>(API_ENDPOINTS.AUTH.REGISTER, {
      username,
      email,
      password,
    });
    
    await AsyncStorage.setItem('authToken', response.data.token);
    await AsyncStorage.setItem('user', JSON.stringify(response.data.user));
    
    // Initialize notifications after registration
    await notificationService.initialize();
    
    // Notify listeners
    this.notifyAuthStateChange(true);
    
    return response.data;
  }

  async logout(): Promise<void> {
    try {
      // Cancel all notifications
      await notificationService.cancelAllNotifications();
      
      // Clear all user data
      await AsyncStorage.multiRemove([
        'authToken',
        'user',
        'notificationSettings',
        'unitSettings',
        'appLanguage',
        'privacySettings',
        'expoPushToken'
      ]);
      
      // Clear any cached API data
      // await this.clearCachedData();
      
      // Notify listeners
      this.notifyAuthStateChange(false);
    } catch (error) {
      console.error('Error during logout:', error);
      // Still clear essential data even if other operations fail
      await AsyncStorage.multiRemove(['authToken', 'user']);
      this.notifyAuthStateChange(false);
    }
  }

  async getCurrentUser(): Promise<User | null> {
    const userStr = await AsyncStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  async isAuthenticated(): Promise<boolean> {
    const token = await AsyncStorage.getItem('authToken');
    return !!token;
  }

  // Auth state change listeners
  addAuthStateChangeListener(listener: (isAuthenticated: boolean) => void): void {
    this.authStateChangeListeners.push(listener);
  }

  removeAuthStateChangeListener(listener: (isAuthenticated: boolean) => void): void {
    this.authStateChangeListeners = this.authStateChangeListeners.filter(l => l !== listener);
  }

  private notifyAuthStateChange(isAuthenticated: boolean): void {
    this.authStateChangeListeners.forEach(listener => listener(isAuthenticated));
  }

  // Validate token and refresh if needed
  async validateToken(): Promise<boolean> {
    try {
      const token = await AsyncStorage.getItem('authToken');
      if (!token) return false;

      // This would make an API call to validate the token
      // const response = await api.get('/auth/validate');
      // return response.status === 200;
      
      // For now, just check if token exists
      return true;
    } catch (error) {
      console.error('Token validation failed:', error);
      await this.logout();
      return false;
    }
  }

  // Update user profile
  async updateProfile(updates: Partial<User>): Promise<User> {
    try {
      const response = await api.put<User>('/users/profile', updates);
      await AsyncStorage.setItem('user', JSON.stringify(response.data));
      return response.data;
    } catch (error) {
      console.error('Profile update failed:', error);
      throw error;
    }
  }

  // Change password
  async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    try {
      await api.put('/auth/change-password', {
        currentPassword,
        newPassword,
      });
    } catch (error) {
      console.error('Password change failed:', error);
      throw error;
    }
  }

  // Forgot password
  async forgotPassword(email: string): Promise<void> {
    try {
      await api.post('/auth/forgot-password', { email });
    } catch (error) {
      console.error('Forgot password failed:', error);
      throw error;
    }
  }

  // Reset password
  async resetPassword(token: string, newPassword: string): Promise<void> {
    try {
      await api.post('/auth/reset-password', { token, newPassword });
    } catch (error) {
      console.error('Password reset failed:', error);
      throw error;
    }
  }
}

export default new AuthService();