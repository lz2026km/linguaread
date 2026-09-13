import { PaymentMethod, Invoice } from '../../types/subscription';

const PAYMENT_METHODS_KEY = 'linguaread_payment_methods';
const INVOICES_KEY = 'linguaread_invoices';

function generateId(): string {
  return 'pm_' + Date.now() + '_' + Math.random().toString(36).substring(2, 8);
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const stripeService = {
  async addPaymentMethod(method: Omit<PaymentMethod, 'id'>): Promise<PaymentMethod> {
    await delay(600);
    const newMethod: PaymentMethod = { ...method, id: generateId() };

    if (newMethod.isDefault) {
      const existing = this.getPaymentMethods();
      const updated = existing.map((m) => ({ ...m, isDefault: false }));
      localStorage.setItem(PAYMENT_METHODS_KEY, JSON.stringify([...updated, newMethod]));
    } else {
      const existing = this.getPaymentMethods();
      localStorage.setItem(PAYMENT_METHODS_KEY, JSON.stringify([...existing, newMethod]));
    }

    return newMethod;
  },

  async removePaymentMethod(id: string): Promise<void> {
    await delay(400);
    const methods = this.getPaymentMethods();
    const filtered = methods.filter((m) => m.id !== id);
    localStorage.setItem(PAYMENT_METHODS_KEY, JSON.stringify(filtered));
  },

  async setDefaultPaymentMethod(id: string): Promise<void> {
    await delay(300);
    const methods = this.getPaymentMethods();
    const updated = methods.map((m) => ({ ...m, isDefault: m.id === id }));
    localStorage.setItem(PAYMENT_METHODS_KEY, JSON.stringify(updated));
  },

  getPaymentMethods(): PaymentMethod[] {
    const data = localStorage.getItem(PAYMENT_METHODS_KEY);
    return data ? JSON.parse(data) : [];
  },

  async createPaymentIntent(amount: number, currency: string): Promise<{ clientSecret: string; id: string }> {
    await delay(800);
    return {
      id: 'pi_' + Date.now(),
      clientSecret: 'pi_' + Date.now() + '_secret_' + Math.random().toString(36).substring(2, 10),
    };
  },

  async confirmPayment(clientSecret: string): Promise<{ status: 'succeeded' | 'failed' }> {
    await delay(1000);
    return { status: 'succeeded' };
  },

  async createSubscription(priceId: string, paymentMethodId: string): Promise<{ id: string; status: string }> {
    await delay(1200);
    return {
      id: 'sub_' + Date.now(),
      status: 'active',
    };
  },

  async cancelSubscription(subscriptionId: string): Promise<void> {
    await delay(800);
  },

  async updateSubscription(subscriptionId: string, newPriceId: string): Promise<void> {
    await delay(800);
  },

  async validateCoupon(code: string): Promise<{ valid: boolean; discount?: number }> {
    await delay(500);
    const validCodes: Record<string, number> = {
      SAVE20: 20,
      LAUNCH50: 50,
      STUDENT: 30,
    };
    const discount = validCodes[code.toUpperCase()];
    return discount ? { valid: true, discount } : { valid: false };
  },
};
