import { SubscriptionTier } from '../../types/auth';
import { Subscription, Plan, Invoice, Coupon } from '../../types/subscription';

const SUBSCRIPTION_KEY = 'linguaread_subscription';
const INVOICES_KEY = 'linguaread_invoices';

const PLANS: Plan[] = [
  {
    id: 'plan_free', name: 'Free', tier: 'free', monthlyPrice: 0, yearlyPrice: 0,
    features: ['5 articles per day', 'Basic vocabulary tools', 'Community access'],
    articleLimit: 5, dailyArticles: 5, exportEnabled: false, prioritySupport: false,
  },
  {
    id: 'plan_plus', name: 'Plus', tier: 'plus', monthlyPrice: 9.99, yearlyPrice: 95.88,
    features: ['Unlimited articles', 'Advanced vocabulary', 'Offline reading', 'Export highlights', 'Priority support'],
    articleLimit: null, dailyArticles: -1, exportEnabled: true, prioritySupport: true,
  },
  {
    id: 'plan_pro', name: 'Pro', tier: 'pro', monthlyPrice: 19.99, yearlyPrice: 191.88,
    features: ['Everything in Plus', 'AI translations', 'Custom learning paths', 'Grammar explanations', 'Audio pronunciation', 'API access'],
    articleLimit: null, dailyArticles: -1, exportEnabled: true, prioritySupport: true,
  },
  {
    id: 'plan_max', name: 'Max', tier: 'max', monthlyPrice: 29.99, yearlyPrice: 287.88,
    features: ['Everything in Pro', 'Unlimited AI tutor', 'Custom article creation', 'Team workspace', 'Advanced analytics', 'White-label options'],
    articleLimit: null, dailyArticles: -1, exportEnabled: true, prioritySupport: true,
  },
];

const FEATURE_MAP: Record<SubscriptionTier, string[]> = {
  free: ['basic-vocabulary', 'community-access'],
  plus: ['basic-vocabulary', 'community-access', 'unlimited-articles', 'offline-reading', 'export-highlights', 'advanced-vocabulary'],
  pro: ['basic-vocabulary', 'community-access', 'unlimited-articles', 'offline-reading', 'export-highlights', 'advanced-vocabulary', 'ai-translations', 'grammar-explanations', 'audio-pronunciation', 'custom-learning-paths', 'api-access'],
  max: ['basic-vocabulary', 'community-access', 'unlimited-articles', 'offline-reading', 'export-highlights', 'advanced-vocabulary', 'ai-translations', 'grammar-explanations', 'audio-pronunciation', 'custom-learning-paths', 'api-access', 'ai-tutor', 'team-workspace', 'custom-articles', 'advanced-analytics'],
};

function generateId(): string {
  return 'sub_' + Date.now() + '_' + Math.random().toString(36).substring(2, 8);
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const subscriptionManager = {
  getPlanById(planId: string): Plan {
    return PLANS.find((p) => p.id === planId) || PLANS[0];
  },

  getPlanByTier(tier: SubscriptionTier): Plan {
    return PLANS.find((p) => p.tier === tier) || PLANS[0];
  },

  getSubscription(): Subscription | null {
    const data = localStorage.getItem(SUBSCRIPTION_KEY);
    return data ? JSON.parse(data) : null;
  },

  saveSubscription(sub: Subscription): void {
    localStorage.setItem(SUBSCRIPTION_KEY, JSON.stringify(sub));
  },

  getInvoices(subscriptionId: string): Invoice[] {
    const data = localStorage.getItem(INVOICES_KEY);
    const all: Invoice[] = data ? JSON.parse(data) : [];
    return all.filter((inv) => inv.subscriptionId === subscriptionId);
  },

  getPaymentMethods() {
    const data = localStorage.getItem('linguaread_payment_methods');
    return data ? JSON.parse(data) : [];
  },

  async upgrade(tier: SubscriptionTier, billingCycle: 'monthly' | 'yearly'): Promise<Subscription> {
    await delay(1200);
    const plan = this.getPlanByTier(tier);
    const now = new Date();
    const periodEnd = new Date(now);
    if (billingCycle === 'monthly') periodEnd.setMonth(periodEnd.getMonth() + 1);
    else periodEnd.setFullYear(periodEnd.getFullYear() + 1);

    const sub: Subscription = {
      id: generateId(),
      userId: 'current-user',
      planId: plan.id,
      tier,
      status: 'active',
      billingCycle,
      currentPeriodStart: now.toISOString(),
      currentPeriodEnd: periodEnd.toISOString(),
      trialEndsAt: new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    };

    this.saveSubscription(sub);

    const invoice: Invoice = {
      id: 'inv_' + Date.now(),
      subscriptionId: sub.id,
      amount: billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice,
      currency: 'USD',
      status: 'paid',
      date: now.toISOString(),
      description: `${plan.name} - ${billingCycle === 'monthly' ? 'Monthly' : 'Yearly'}`,
    };
    const existingInvoices = this.getInvoices(sub.id);
    localStorage.setItem(INVOICES_KEY, JSON.stringify([...existingInvoices, invoice]));

    return sub;
  },

  async downgrade(tier: SubscriptionTier): Promise<Subscription> {
    await delay(800);
    const existing = this.getSubscription();
    if (!existing) throw new Error('No active subscription');
    const plan = this.getPlanByTier(tier);
    const updated: Subscription = { ...existing, tier, planId: plan.id };
    this.saveSubscription(updated);
    return updated;
  },

  async cancel(): Promise<Subscription> {
    await delay(800);
    const existing = this.getSubscription();
    if (!existing) throw new Error('No active subscription');
    const updated: Subscription = {
      ...existing,
      status: 'canceled',
      canceledAt: new Date().toISOString(),
    };
    this.saveSubscription(updated);
    return updated;
  },

  async applyCoupon(code: string): Promise<Coupon> {
    await delay(500);
    const validCodes: Record<string, number> = { SAVE20: 20, LAUNCH50: 50, STUDENT: 30 };
    const discount = validCodes[code.toUpperCase()];
    if (!discount) throw new Error('Invalid coupon code');
    return {
      id: 'coupon_' + Date.now(),
      code: code.toUpperCase(),
      discountPercent: discount,
      validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      maxUses: 100,
      usedCount: 0,
      applicableTiers: ['plus', 'pro', 'max'],
    };
  },

  checkFeatureAccess(tier: SubscriptionTier, feature: string): boolean {
    const features = FEATURE_MAP[tier] || [];
    return features.includes(feature);
  },

  getTrialDaysRemaining(): number {
    const sub = this.getSubscription();
    if (!sub?.trialEndsAt) return 0;
    const end = new Date(sub.trialEndsAt).getTime();
    const now = Date.now();
    return Math.max(0, Math.ceil((end - now) / (24 * 60 * 60 * 1000)));
  },
};
