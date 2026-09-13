import { useContext } from 'react';
import { SubscriptionContext } from './SubscriptionContextObject';
import type { SubscriptionContextType } from '../types/subscription';

export function useSubscription(): SubscriptionContextType {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
}

export default useSubscription;
