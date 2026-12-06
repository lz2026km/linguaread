import { Session } from '../../types/auth';

const SESSION_KEY = 'linguaread_session';
const SESSION_DURATION_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

function generateToken(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const length = 64;
  const cryptoObj = typeof globalThis.crypto !== 'undefined' ? globalThis.crypto : null;

  if (cryptoObj?.getRandomValues) {
    // Rejection sampling keeps the character distribution uniform (256 % 62 != 0).
    const max = 256 - (256 % chars.length);
    const bytes = new Uint8Array(length);
    let token = '';
    while (token.length < length) {
      cryptoObj.getRandomValues(bytes);
      for (const byte of bytes) {
        if (byte >= max) continue;
        token += chars.charAt(byte % chars.length);
        if (token.length === length) break;
      }
    }
    return token;
  }

  // Non-secure context fallback (local demo only).
  let token = '';
  for (let i = 0; i < length; i++) {
    token += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return token;
}

export const sessionManager = {
  createSession(userId: string): Session {
    const session: Session = {
      userId,
      token: generateToken(),
      expiresAt: new Date(Date.now() + SESSION_DURATION_MS).toISOString(),
    };
    this.saveSession(session);
    return session;
  },

  saveSession(session: Session): void {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  },

  getSession(): Session | null {
    const data = localStorage.getItem(SESSION_KEY);
    if (!data) return null;
    try {
      return JSON.parse(data) as Session;
    } catch {
      return null;
    }
  },

  clearSession(): void {
    localStorage.removeItem(SESSION_KEY);
  },

  isExpired(session: Session): boolean {
    return new Date(session.expiresAt) < new Date();
  },

  isValid(): boolean {
    const session = this.getSession();
    if (!session) return false;
    if (this.isExpired(session)) {
      this.clearSession();
      return false;
    }
    return true;
  },

  refreshSession(): Session | null {
    const session = this.getSession();
    if (!session || this.isExpired(session)) return null;
    const refreshed: Session = {
      ...session,
      expiresAt: new Date(Date.now() + SESSION_DURATION_MS).toISOString(),
    };
    this.saveSession(refreshed);
    return refreshed;
  },

  getTimeUntilExpiry(): number {
    const session = this.getSession();
    if (!session) return 0;
    const expiry = new Date(session.expiresAt).getTime();
    return Math.max(0, expiry - Date.now());
  },
};
