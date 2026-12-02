import { User, Session, AuthError, RegisterData, ProfileUpdateData } from '../../types/auth';
import { sessionManager } from './sessionManager';
import { oauthProviders } from './oauthProviders';

const MOCK_USERS_KEY = 'linguaread_mock_users';
const MOCK_CURRENT_USER_KEY = 'linguaread_user';

function getMockUsers(): Record<string, { user: User; password: string }> {
  const data = localStorage.getItem(MOCK_USERS_KEY);
  return data ? JSON.parse(data) : {};
}

function saveMockUsers(users: Record<string, { user: User; password: string }>) {
  localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users));
}

function generateId(): string {
  return 'user-' + Date.now() + '-' + Math.random().toString(36).substring(2, 9);
}

function createMockUser(email: string, name: string): User {
  return {
    id: generateId(),
    email,
    name,
    level: 'Beginner',
    xp: 0,
    joinDate: new Date().toISOString(),
    lastActive: new Date().toISOString(),
    subscription: 'free',
    settings: {
      notifications: true,
      darkMode: false,
      language: 'en',
      dailyGoal: 5,
    },
  };
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const authService = {
  async login(email: string, password: string): Promise<{ user: User; session: Session }> {
    await delay(800);
    const users = getMockUsers();
    const entry = users[email.toLowerCase()];

    if (!entry) {
      throw { code: 'USER_NOT_FOUND', message: 'No account found with this email.' } as AuthError;
    }
    if (entry.password !== password) {
      throw { code: 'INVALID_PASSWORD', message: 'Incorrect password. Please try again.' } as AuthError;
    }

    entry.user.lastActive = new Date().toISOString();
    users[email.toLowerCase()] = entry;
    saveMockUsers(users);

    const session = sessionManager.createSession(entry.user.id);
    localStorage.setItem(MOCK_CURRENT_USER_KEY, JSON.stringify(entry.user));

    return { user: entry.user, session };
  },

  async register(data: RegisterData): Promise<{ user: User; session: Session }> {
    await delay(1000);
    const users = getMockUsers();

    if (users[data.email.toLowerCase()]) {
      throw { code: 'EMAIL_EXISTS', message: 'An account with this email already exists.' } as AuthError;
    }

    const user = createMockUser(data.email, data.name);
    if (data.language) user.settings.language = data.language;

    users[data.email.toLowerCase()] = { user, password: data.password };
    saveMockUsers(users);

    const session = sessionManager.createSession(user.id);
    localStorage.setItem(MOCK_CURRENT_USER_KEY, JSON.stringify(user));

    return { user, session };
  },

  logout(): void {
    sessionManager.clearSession();
    localStorage.removeItem(MOCK_CURRENT_USER_KEY);
  },

  getCurrentUser(): User | null {
    const data = localStorage.getItem(MOCK_CURRENT_USER_KEY);
    if (!data) return null;
    try {
      return JSON.parse(data) as User;
    } catch (error) {
      console.error('[authService] Could not parse current user:', error);
      return null;
    }
  },

  async updateProfile(data: ProfileUpdateData): Promise<User> {
    await delay(500);
    const user = this.getCurrentUser();
    if (!user) throw { code: 'NOT_AUTHENTICATED', message: 'Not authenticated.' } as AuthError;

    const updated = { ...user, ...data };
    if (data.settings) {
      updated.settings = { ...user.settings, ...data.settings };
    }

    localStorage.setItem(MOCK_CURRENT_USER_KEY, JSON.stringify(updated));

    const users = getMockUsers();
    if (users[user.email]) {
      users[user.email].user = updated;
      saveMockUsers(users);
    }

    return updated;
  },

  async changePassword(data: { currentPassword: string; newPassword: string }): Promise<boolean> {
    await delay(600);
    const user = this.getCurrentUser();
    if (!user) throw { code: 'NOT_AUTHENTICATED', message: 'Not authenticated.' } as AuthError;

    const users = getMockUsers();
    const entry = users[user.email];
    if (!entry || entry.password !== data.currentPassword) {
      throw { code: 'INVALID_PASSWORD', message: 'Current password is incorrect.' } as AuthError;
    }

    entry.password = data.newPassword;
    saveMockUsers(users);
    return true;
  },

  async changeEmail(currentEmail: string, newEmail: string): Promise<boolean> {
    await delay(600);
    const users = getMockUsers();
    if (users[newEmail.toLowerCase()]) {
      throw { code: 'EMAIL_EXISTS', message: 'Email already in use.' } as AuthError;
    }
    const entry = users[currentEmail.toLowerCase()];
    if (!entry) {
      throw { code: 'USER_NOT_FOUND', message: 'User not found.' } as AuthError;
    }

    users[newEmail.toLowerCase()] = entry;
    delete users[currentEmail.toLowerCase()];
    entry.user.email = newEmail;
    saveMockUsers(users);

    localStorage.setItem(MOCK_CURRENT_USER_KEY, JSON.stringify(entry.user));
    return true;
  },

  async resetPassword(email: string): Promise<boolean> {
    await delay(800);
    const users = getMockUsers();
    if (!users[email.toLowerCase()]) {
      throw { code: 'USER_NOT_FOUND', message: 'No account found with this email.' } as AuthError;
    }
    return true;
  },

  /**
   * Reissue a verification code. The bundled backend is a local demo, so this
   * records the request timestamp instead of sending real email.
   */
  async resendVerification(): Promise<boolean> {
    await delay(400);
    const user = this.getCurrentUser();
    if (!user) {
      throw { code: 'NOT_AUTHENTICATED', message: 'No active account to verify.' } as AuthError;
    }
    localStorage.setItem('linguaread_verification_sent_at', new Date().toISOString());
    return true;
  },

  async verifyEmail(code: string): Promise<boolean> {
    await delay(600);
    if (code === '000000' || code.length === 6) return true;
    throw { code: 'INVALID_CODE', message: 'Invalid verification code.' } as AuthError;
  },

  async loginWithOAuth(provider: 'google' | 'apple' | 'facebook'): Promise<{ user: User; session: Session }> {
    await delay(1200);
    const mockData = oauthProviders.getMockUserData(provider);
    const user = createMockUser(mockData.email, mockData.name);
    user.avatar = mockData.avatar;

    const users = getMockUsers();
    users[user.email] = { user, password: '' };
    saveMockUsers(users);

    const session = sessionManager.createSession(user.id);
    localStorage.setItem(MOCK_CURRENT_USER_KEY, JSON.stringify(user));

    return { user, session };
  },
};
