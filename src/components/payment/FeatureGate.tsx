import React from 'react';
import { useSubscription } from '../../context/useSubscription';
import { UpgradeModal } from './UpgradeModal';
import Button from '../ui/Button';


interface FeatureGateProps {
  feature: string;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function FeatureGate({ feature, children, fallback }: FeatureGateProps) {
  const { hasFeature } = useSubscription();

  if (hasFeature(feature)) {
    return <>{children}</>;
  }

  if (fallback) {
    return <>{fallback}</>;
  }

  return (
    <div className="relative">
      <div className="blur-[2px] pointer-events-none opacity-50">{children}</div>
      <div className="absolute inset-0 flex items-center justify-center">
        <UpgradeModal feature={feature}>
          <Button variant="primary" className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-lg">
            Upgrade to Access
          </Button>
        </UpgradeModal>
      </div>
    </div>
  );
}

