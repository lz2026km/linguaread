import { User, Session, AuthError, RegisterData, ProfileUpdateData } from '../../types/auth';
import { sessionManager } from './sessionManager';
import { oauthProviders } from './oauthProviders';

const MOCK_USERS_KEY = 'linguaread_mock_users';
const MOCK_CURRENT_USER_KEY = 'linguaread_user';

/**
 * Honest labels shared by the auth UI. The service below is a local mock:
 * accounts never leave this browser and no real service verifies them.
 */
export const LOCAL_DEMO_ACCOUNT_LABEL = '本地演示账号';
export const LOCAL_DEMO_ACCOUNT_NOTE = '本应用没有在线账号服务，账号资料仅保存在当前浏览器，不是真实注册账户。';

/**
 * Demo credential storage.
 *
 * Passwords are hashed with SHA-256 (crypto.subtle) before they touch
 * localStorage. Legacy plaintext entries are upgraded on the next successful
 * login. Without a secure context (`crypto.subtle` unavailable) a clearly
 * marked, non-cryptographic demo encoding is used instead; this is a local mock
 * backend, not a production auth server.
 */
let warnedAboutWeakCrypto = false;

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

async function hashPassword(password: string): Promise<string> {
  if (!password) return '';
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) {
    if (!warnedAboutWeakCrypto) {
      warnedAboutWeakCrypto = true;
      console.warn('[authService] crypto.subtle unavailable; using demo-only password encoding');
    }
    return `demo:${btoa(unescape(encodeURIComponent(password)))}`;
  }
  const digest = await subtle.digest('SHA-256', new TextEncoder().encode(`linguaread:${password}`));
  return `sha256:${toHex(digest)}`;
}

async function verifyPassword(stored: string, candidate: string): Promise<boolean> {
  if (stored.startsWith('sha256:') || stored.startsWith('demo:')) {
    return stored === (await hashPassword(candidate));
  }
  // Legacy plaintext entry.
  return stored === candidate;
}

function needsRehash(stored: string): boolean {
  return Boolean(stored) && !stored.startsWith('sha256:') && !stored.startsWith('demo:');
}

function getMockUsers(): Record<string, { user: User; password: string }> {
  const data = localStorage.getItem(MOCK_USERS_KEY);
  if (!data) return {};
  let parsed: Record<string, { user: User; password: string }>;
  try {
    parsed = JSON.parse(data);
  } catch (error) {
    console.error('[authService] Corrupt account store, starting empty:', error);
    return {};
  }
  // Migrate legacy mixed-case keys so every lookup uses `.toLowerCase()`.
  const normalized: Record<string, { user: User; password: string }> = {};
  let changed = false;
  for (const [key, value] of Object.entries(parsed)) {
    const lower = key.toLowerCase();
    if (lower !== key) changed = true;
    normalized[lower] = value;
  }
  if (changed) saveMockUsers(normalized);
  return normalized;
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

/**
 * Local demo auth. No network request is made; users and sessions live only in
 * localStorage. UI surfaces must display LOCAL_DEMO_ACCOUNT_LABEL / _NOTE.
 */
export const authService = {
  async login(email: string, password: string): Promise<{ user: User; session: Session }> {
    await delay(800);
    const users = getMockUsers();
    const key = email.toLowerCase();
    const entry = users[key];

    if (!entry) {
      throw { code: 'USER_NOT_FOUND', message: 'No account found with this email.' } as AuthError;
    }
    if (!(await verifyPassword(entry.password, password))) {
      throw { code: 'INVALID_PASSWORD', message: 'Incorrect password. Please try again.' } as AuthError;
    }
    if (needsRehash(entry.password)) {
      entry.password = await hashPassword(password);
    }

    entry.user.lastActive = new Date().toISOString();
    users[key] = entry;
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

    users[data.email.toLowerCase()] = { user, password: await hashPassword(data.password) };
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
    const key = user.email.toLowerCase();
    if (users[key]) {
      users[key].user = updated;
      saveMockUsers(users);
    }

    return updated;
  },

  async changePassword(data: { currentPassword: string; newPassword: string }): Promise<boolean> {
    await delay(600);
    const user = this.getCurrentUser();
    if (!user) throw { code: 'NOT_AUTHENTICATED', message: 'Not authenticated.' } as AuthError;

    const users = getMockUsers();
    const key = user.email.toLowerCase();
    const entry = users[key];
    if (!entry || !(await verifyPassword(entry.password, data.currentPassword))) {
      throw { code: 'INVALID_PASSWORD', message: 'Current password is incorrect.' } as AuthError;
    }

    entry.password = await hashPassword(data.newPassword);
    saveMockUsers(users);
    return true;
  },

  /**
   * Change the account email after verifying ownership with both the current
   * email and the current password.
   */
  async changeEmail(currentEmail: string, newEmail: string, password: string): Promise<boolean> {
    await delay(600);
    const user = this.getCurrentUser();
    if (!user) throw { code: 'NOT_AUTHENTICATED', message: 'Not authenticated.' } as AuthError;

    const users = getMockUsers();
    const currentKey = currentEmail.toLowerCase();
    if (user.email.toLowerCase() !== currentKey) {
      throw { code: 'EMAIL_MISMATCH', message: 'Current email does not match the signed-in account.' } as AuthError;
    }
    if (users[newEmail.toLowerCase()]) {
      throw { code: 'EMAIL_EXISTS', message: 'Email already in use.' } as AuthError;
    }
    const entry = users[currentKey];
    if (!entry || !(await verifyPassword(entry.password, password))) {
      throw { code: 'INVALID_PASSWORD', message: 'Current password is incorrect.' } as AuthError;
    }

    entry.user.email = newEmail;
    users[newEmail.toLowerCase()] = entry;
    delete users[currentKey];
    saveMockUsers(users);

    localStorage.setItem(MOCK_CURRENT_USER_KEY, JSON.stringify(entry.user));
    return true;
  },

  /**
   * Delete the signed-in local account after verifying the password. Aborts
   * when there is no valid session.
   */
  async deleteAccount(password: string): Promise<boolean> {
    await delay(400);
    const user = this.getCurrentUser();
    if (!user) throw { code: 'NOT_AUTHENTICATED', message: 'Not authenticated.' } as AuthError;

    const users = getMockUsers();
    const key = user.email.toLowerCase();
    const entry = users[key];
    if (!entry) throw { code: 'USER_NOT_FOUND', message: 'User not found.' } as AuthError;
    if (!(await verifyPassword(entry.password, password))) {
      throw { code: 'INVALID_PASSWORD', message: 'Password is incorrect.' } as AuthError;
    }

    delete users[key];
    saveMockUsers(users);
    this.logout();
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
    users[user.email.toLowerCase()] = { user, password: '' };
    saveMockUsers(users);

    const session = sessionManager.createSession(user.id);
    localStorage.setItem(MOCK_CURRENT_USER_KEY, JSON.stringify(user));

    return { user, session };
  },
};
