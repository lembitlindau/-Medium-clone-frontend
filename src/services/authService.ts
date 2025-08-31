import apiClient from './api';
import type {
  LoginRequest,
  LoginResponse,
  User,
  CreateUserRequest,
  UpdateUserRequest,
} from '../types/api';

export const authService = {
  // Login user
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>('/sessions', credentials);
    return response.data;
  },

  // Logout user
  logout: async (): Promise<void> => {
    await apiClient.delete('/sessions');
    localStorage.removeItem('authToken');
  },

  // Register new user
  register: async (userData: CreateUserRequest): Promise<User> => {
    const response = await apiClient.post<User>('/users', userData);
    return response.data;
  },

  // Get current user (if needed)
  getCurrentUser: (): User | null => {
    const userData = localStorage.getItem('currentUser');
    return userData ? JSON.parse(userData) : null;
  },

  // Save user data to localStorage
  saveUserData: (user: User, token: string): void => {
    localStorage.setItem('authToken', token);
    localStorage.setItem('currentUser', JSON.stringify(user));
  },

  // Check if user is authenticated
  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('authToken');
  },
};
