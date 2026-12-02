import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';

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

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600" />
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

