import { SubscriptionTier } from './auth';

export interface Plan {
  id: string;
  name: string;
  tier: SubscriptionTier;
  monthlyPrice: number;
  yearlyPrice: number;
  features: string[];
  articleLimit: number | null;
  dailyArticles: number;
  exportEnabled: boolean;
  prioritySupport: boolean;
}

export interface Subscription {
  id: string;
  userId: string;
  planId: string;
  tier: SubscriptionTier;
  status: SubscriptionStatus;
  billingCycle: 'monthly' | 'yearly';
  currentPeriodStart: string;
  currentPeriodEnd: string;
  trialEndsAt?: string;
  canceledAt?: string;
}

export type SubscriptionStatus = 'active' | 'trialing' | 'past_due' | 'canceled' | 'expired';

export interface Coupon {
  id: string;
  code: string;
  discountPercent: number;
  validUntil: string;
  maxUses: number;
  usedCount: number;
  applicableTiers: SubscriptionTier[];
}

export interface Invoice {
  id: string;
  subscriptionId: string;
  amount: number;
  currency: string;
  status: 'paid' | 'pending' | 'failed';
  date: string;
  description: string;
}

export interface PaymentMethod {
  id: string;
  type: 'visa' | 'mastercard' | 'amex' | 'paypal';
  last4: string;
  expiryMonth: number;
  expiryYear: number;
  isDefault: boolean;
}

export interface SubscriptionContextType {
  subscription: Subscription | null;
  currentPlan: Plan | null;
  invoices: Invoice[];
  paymentMethods: PaymentMethod[];
  isLoading: boolean;
  upgrade: (tier: SubscriptionTier, billingCycle: 'monthly' | 'yearly') => Promise<void>;
  downgrade: (tier: SubscriptionTier) => Promise<void>;
  cancelSubscription: () => Promise<void>;
  applyCoupon: (code: string) => Promise<Coupon>;
  addPaymentMethod: (method: Omit<PaymentMethod, 'id'>) => Promise<PaymentMethod>;
  removePaymentMethod: (id: string) => Promise<void>;
  setDefaultPaymentMethod: (id: string) => Promise<void>;
  hasFeature: (feature: string) => boolean;
  canAccessTier: (tier: SubscriptionTier) => boolean;
}
