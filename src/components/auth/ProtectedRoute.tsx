import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../../context/useAuth';
import { useTranslation } from 'react-i18next';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  requiredTier?: 'free' | 'plus' | 'pro' | 'max';
}

const TIER_LEVELS: Record<string, number> = {
  free: 0,
  plus: 1,
  pro: 2,
  max: 3,
};

export function ProtectedRoute({
  children,
  requireAuth = true,
  requiredTier,
}: ProtectedRouteProps) {
  const { user, isAuthenticated, isLoading } = useAuth();
  const location = useLocation();
  const { t } = useTranslation();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-indigo-600" aria-label={t('miscUi.loading', 'Loading')} />
      </div>
    );
  }

  if (requireAuth && !isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requiredTier && user) {
    const userLevel = TIER_LEVELS[user.subscription] ?? 0;
    const requiredLevel = TIER_LEVELS[requiredTier] ?? 0;
    if (userLevel < requiredLevel) {
      return <Navigate to="/pricing" replace />;
    }
  }

  return <>{children}</>;
}

