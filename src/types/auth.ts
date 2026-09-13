export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  bio?: string;
  level: string;
  xp: number;
  joinDate: string;
  lastActive: string;
  subscription: SubscriptionTier;
  settings: UserSettings;
}

export type SubscriptionTier = 'free' | 'plus' | 'pro' | 'max';

export interface Session {
  userId: string;
  token: string;
  expiresAt: string;
}

export interface UserSettings {
  notifications: boolean;
  darkMode: boolean;
  language: string;
  dailyGoal: number;
}

export interface AuthError {
  code: string;
  message: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
  language?: string;
}

export interface PasswordResetRequest {
  email: string;
}

export interface PasswordChangeRequest {
  currentPassword: string;
  newPassword: string;
}

export interface ProfileUpdateData {
  name?: string;
  bio?: string;
  avatar?: string;
  settings?: Partial<UserSettings>;
}

export interface AuthState {
  user: User | null;
  session: Session | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: AuthError | null;
}

export interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  loginAsGuest: () => void;
  loginWithOAuth: (provider: 'google' | 'apple' | 'facebook') => Promise<void>;
  updateProfile: (data: ProfileUpdateData) => Promise<void>;
  clearError: () => void;
}
