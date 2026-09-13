import { User } from '../../types/auth';

interface OAuthMockData {
  email: string;
  name: string;
  avatar: string;
}

const MOCK_DATA: Record<string, OAuthMockData> = {
  google: {
    email: 'user@gmail.com',
    name: 'Google User',
    avatar: 'https://ui-avatars.com/api/?name=Google+User&background=4285F4&color=fff',
  },
  apple: {
    email: 'user@icloud.com',
    name: 'Apple User',
    avatar: 'https://ui-avatars.com/api/?name=Apple+User&background=000000&color=fff',
  },
  facebook: {
    email: 'user@facebook.com',
    name: 'Facebook User',
    avatar: 'https://ui-avatars.com/api/?name=Facebook+User&background=1877F2&color=fff',
  },
};

export interface OAuthProvider {
  id: string;
  name: string;
  icon: string;
  color: string;
  getAuthUrl: () => string;
  handleCallback: (code: string) => Promise<OAuthMockData>;
}

class OAuthService {
  private providers: Map<string, OAuthProvider> = new Map();

  constructor() {
    this.registerProvider({
      id: 'google',
      name: 'Google',
      icon: 'google',
      color: '#4285F4',
      getAuthUrl: () => 'https://accounts.google.com/o/oauth2/auth',
      handleCallback: async () => MOCK_DATA.google,
    });

    this.registerProvider({
      id: 'apple',
      name: 'Apple',
      icon: 'apple',
      color: '#000000',
      getAuthUrl: () => 'https://appleid.apple.com/auth/authorize',
      handleCallback: async () => MOCK_DATA.apple,
    });

    this.registerProvider({
      id: 'facebook',
      name: 'Facebook',
      icon: 'facebook',
      color: '#1877F2',
      getAuthUrl: () => 'https://www.facebook.com/v18.0/dialog/oauth',
      handleCallback: async () => MOCK_DATA.facebook,
    });
  }

  registerProvider(provider: OAuthProvider) {
    this.providers.set(provider.id, provider);
  }

  getProvider(id: string): OAuthProvider | undefined {
    return this.providers.get(id);
  }

  getMockUserData(provider: string): OAuthMockData {
    return MOCK_DATA[provider] || MOCK_DATA.google;
  }

  getAvailableProviders(): { id: string; name: string; color: string }[] {
    return Array.from(this.providers.values()).map((p) => ({
      id: p.id,
      name: p.name,
      color: p.color,
    }));
  }
}

export const oauthProviders = new OAuthService();
