import React, { useState, useEffect, useCallback } from 'react';
import {
  User,
  Session,
  AuthError,
  LoginCredentials,
  RegisterData,
  ProfileUpdateData,
} from '../types/auth';
import { authService } from '../services/auth/authService';
import { sessionManager } from '../services/auth/sessionManager';
import { safeGet, safeSet, safeRemove } from '../utils/storage';
import { AuthContext } from './AuthContextObject';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<AuthError | null>(null);

  useEffect(() => {
    const savedSession = sessionManager.getSession();
    if (savedSession && !sessionManager.isExpired(savedSession)) {
      const savedUser = authService.getCurrentUser();
      if (savedUser) {
        setUser(savedUser);
        setSession(savedSession);
      }
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (credentials: LoginCredentials) => {
    try {
      setIsLoading(true);
      setError(null);
      const result = await authService.login(credentials.email, credentials.password);
      setUser(result.user);
      setSession(result.session);
      sessionManager.saveSession(result.session);
      safeSet('linguaread_user', result.user);
    } catch (err) {
      setError(err as AuthError);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const register = useCallback(async (data: RegisterData) => {
    try {
      setIsLoading(true);
      setError(null);
      const result = await authService.register(data);
      setUser(result.user);
      setSession(result.session);
      sessionManager.saveSession(result.session);
      safeSet('linguaread_user', result.user);
    } catch (err) {
      setError(err as AuthError);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    sessionManager.clearSession();
    setUser(null);
    setSession(null);
    safeRemove('linguaread_user');
  }, []);

  const loginAsGuest = useCallback(() => {
    const guestUser: User = {
      id: 'guest-' + Date.now(),
      email: '',
      name: 'Guest User',
      level: 'Beginner',
      xp: 0,
      joinDate: new Date().toISOString(),
      lastActive: new Date().toISOString(),
      subscription: 'free',
      settings: {
        notifications: false,
        darkMode: false,
        language: 'en',
        dailyGoal: 5,
      },
    };
    const guestSession: Session = {
      token: '',
      userId: guestUser.id,
      expiresAt: '',
    };
    setUser(guestUser);
    setSession(guestSession);
    sessionManager.saveSession(guestSession);
    safeSet('linguaread_user', guestUser);
  }, []);

  const loginWithOAuth = useCallback(async (provider: 'google' | 'apple' | 'facebook') => {
    try {
      setIsLoading(true);
      setError(null);
      const result = await authService.loginWithOAuth(provider);
      setUser(result.user);
      setSession(result.session);
      sessionManager.saveSession(result.session);
      safeSet('linguaread_user', result.user);
    } catch (err) {
      setError(err as AuthError);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateProfile = useCallback(async (data: ProfileUpdateData) => {
    try {
      setIsLoading(true);
      setError(null);
      const updatedUser = await authService.updateProfile(data);
      setUser(updatedUser);
      safeSet('linguaread_user', updatedUser);
    } catch (err) {
      setError(err as AuthError);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearError = useCallback(() => setError(null), []);

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        isAuthenticated: !!user,
        isLoading,
        error,
        login,
        register,
        logout,
        loginAsGuest,
        loginWithOAuth,
        updateProfile,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export { AuthContext };
