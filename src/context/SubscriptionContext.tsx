import React, { useState, useEffect, useCallback } from 'react';
import { SubscriptionTier } from '../types/auth';
import {
  Subscription,
  Plan,
  Invoice,
  PaymentMethod,
  Coupon,
} from '../types/subscription';
import { subscriptionManager } from '../services/payment/subscriptionManager';
import { stripeService } from '../services/payment/stripeService';
import { SubscriptionContext } from './SubscriptionContextObject';

export function SubscriptionProvider({ children }: { children: React.ReactNode }) {
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [currentPlan, setCurrentPlan] = useState<Plan | null>(null);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    try {
      const saved = subscriptionManager.getSubscription();
      if (saved) {
        setSubscription(saved);
        setCurrentPlan(subscriptionManager.getPlanById(saved.planId));
        setInvoices(subscriptionManager.getInvoices(saved.id));
        setPaymentMethods(subscriptionManager.getPaymentMethods());
      }
    } catch {
      setSubscription(null);
      setCurrentPlan(null);
      setInvoices([]);
      setPaymentMethods([]);
    }
  }, []);

  const upgrade = useCallback(async (tier: SubscriptionTier, billingCycle: 'monthly' | 'yearly') => {
    setIsLoading(true);
    try {
      const newSub = await subscriptionManager.upgrade(tier, billingCycle);
      setSubscription(newSub);
      setCurrentPlan(subscriptionManager.getPlanById(newSub.planId));
      setInvoices(subscriptionManager.getInvoices(newSub.id));
    } finally {
      setIsLoading(false);
    }
  }, []);

  const downgrade = useCallback(async (tier: SubscriptionTier) => {
    setIsLoading(true);
    try {
      const newSub = await subscriptionManager.downgrade(tier);
      setSubscription(newSub);
      setCurrentPlan(subscriptionManager.getPlanById(newSub.planId));
    } finally {
      setIsLoading(false);
    }
  }, []);

  const cancelSubscription = useCallback(async () => {
    setIsLoading(true);
    try {
      const newSub = await subscriptionManager.cancel();
      setSubscription(newSub);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const applyCoupon = useCallback(async (code: string): Promise<Coupon> => {
    return subscriptionManager.applyCoupon(code);
  }, []);

  const addPaymentMethod = useCallback(async (method: Omit<PaymentMethod, 'id'>): Promise<PaymentMethod> => {
    const newMethod = await stripeService.addPaymentMethod(method);
    setPaymentMethods((prev) => [...prev, newMethod]);
    return newMethod;
  }, []);

  const removePaymentMethod = useCallback(async (id: string) => {
    await stripeService.removePaymentMethod(id);
    setPaymentMethods((prev) => prev.filter((m) => m.id !== id));
  }, []);

  const setDefaultPaymentMethod = useCallback(async (id: string) => {
    await stripeService.setDefaultPaymentMethod(id);
    setPaymentMethods((prev) =>
      prev.map((m) => ({ ...m, isDefault: m.id === id }))
    );
  }, []);

  const hasFeature = useCallback((feature: string): boolean => {
    if (!currentPlan) return false;
    return subscriptionManager.checkFeatureAccess(currentPlan.tier, feature);
  }, [currentPlan]);

  const canAccessTier = useCallback((tier: SubscriptionTier): boolean => {
    if (!subscription) return tier === 'free';
    const tierOrder: SubscriptionTier[] = ['free', 'plus', 'pro', 'max'];
    const currentIndex = tierOrder.indexOf(subscription.tier);
    const targetIndex = tierOrder.indexOf(tier);
    return currentIndex >= targetIndex;
  }, [subscription]);

  return (
    <SubscriptionContext.Provider
      value={{
        subscription,
        currentPlan,
        invoices,
        paymentMethods,
        isLoading,
        upgrade,
        downgrade,
        cancelSubscription,
        applyCoupon,
        addPaymentMethod,
        removePaymentMethod,
        setDefaultPaymentMethod,
        hasFeature,
        canAccessTier,
      }}
    >
      {children}
    </SubscriptionContext.Provider>
  );
}

export { SubscriptionContext };
