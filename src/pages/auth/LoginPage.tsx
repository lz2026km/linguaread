import Button from '../../components/ui/Button';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { LogIn } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';
import { LoginForm } from '../../components/auth/LoginForm';
import { SocialLoginButtons } from '../../components/auth/SocialLoginButtons';
import { AuthLayout } from '../../components/auth/AuthLayout';
import { useAuth } from '../../context/useAuth';
import { useToast } from '../../components/ui/useToast';
import { LOCAL_DEMO_ACCOUNT_LABEL, LOCAL_DEMO_ACCOUNT_NOTE } from '../../services/auth/authService';

export function LoginPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { login, loginWithOAuth, loginAsGuest, error } = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (email: string, password: string) => {
    try {
      setIsLoading(true);
      await login({ email, password });
      navigate('/');
    } catch (err) {
      // The auth context stores the message; also surface it as a toast so the
      // failure is never swallowed silently.
      const message = err instanceof Error ? err.message : (err as { message?: string })?.message;
      toast({
        description: message || t('authPages.login.error', '登录失败，请检查邮箱和密码'),
        variant: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async (provider: 'google' | 'apple' | 'facebook') => {
    try {
      setIsLoading(true);
      await loginWithOAuth(provider);
      navigate('/');
    } catch (err) {
      const message = err instanceof Error ? err.message : (err as { message?: string })?.message;
      toast({
        description: message || t('authPages.login.socialError', '第三方登录失败，请稍后重试'),
        variant: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGuest = () => {
    loginAsGuest();
    navigate('/');
  };

  return (
    <AuthLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md mx-auto"
      >
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
          <PageHeader
            title={t('authPages.login.title', 'Welcome Back')}
            subtitle={t('authPages.login.subtitle', 'Sign in to continue your learning journey')}
            icon={<LogIn className="w-5 h-5" />}
            className="justify-center text-center !mb-6"
          />

          {error && (
            <div role="alert" aria-live="polite" className="mb-4 p-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl">
              <p className="text-sm text-red-600 dark:text-red-400">{error.message}</p>
            </div>
          )}

          <LoginForm onSubmit={handleLogin} isLoading={isLoading} />

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300 dark:border-gray-600" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400">
                  {t('authPages.login.orContinue', '或使用以下方式')}
                </span>
              </div>
            </div>
          </div>

          <SocialLoginButtons onLogin={handleSocialLogin} isLoading={isLoading} />
          <p className="mt-2 text-center text-[11px] text-gray-400 dark:text-gray-400">
            {LOCAL_DEMO_ACCOUNT_LABEL} · {LOCAL_DEMO_ACCOUNT_NOTE}
          </p>
          <p className="mt-1 text-center text-[11px] text-gray-400 dark:text-gray-400">
            {t('authPages.login.socialDemo', '第三方登录为本地演示，不会连接真实的 Google / Apple / Facebook 账号。')}
          </p>

          <div className="mt-4 text-center">
            <Button
              onClick={handleGuest}
              variant="ghost"
              size="sm"
              className="text-sm text-gray-500 dark:text-gray-300 hover:text-gray-700 dark:hover:text-gray-600"
            >
              {t('authPages.login.guest', 'Continue as Guest')}
            </Button>
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/forgot-password"
              className="text-sm text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
            >
              {t('authPages.login.forgotPassword', 'Forgot password?')}
            </Link>
          </div>

          <div className="mt-4 text-center">
            <p className="text-sm text-gray-500 dark:text-gray-300">
              {t('authPages.login.noAccount', "Don't have an account?")}{' '}
              <Link
                to="/register"
                className="text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 font-medium"
              >
                {t('authPages.login.signUp', 'Sign up')}
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </AuthLayout>
  );
}

export default LoginPage;



