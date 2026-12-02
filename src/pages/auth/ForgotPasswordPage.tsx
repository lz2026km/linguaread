import Button from '../../components/ui/Button';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { KeyRound } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';
import { AuthLayout } from '../../components/auth/AuthLayout';
import { authService } from '../../services/auth/authService';

export function ForgotPasswordPage() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError(t('auth.forgot.emailRequired', 'Email is required'));
      return;
    }
    setIsLoading(true);
    setError('');
    try {
      await authService.resetPassword(email);
      setIsSent(true);
    } catch {
      setError(t('auth.forgot.error', 'Something went wrong. Please try again.'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md mx-auto"
      >
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
          {!isSent ? (
            <>
              <PageHeader
                title={t('auth.forgot.title', 'Reset Password')}
                subtitle={t('auth.forgot.subtitle', "Enter your email and we'll send you a reset link")}
                icon={<KeyRound className="w-5 h-5" />}
                className="justify-center text-center !mb-6"
              />

              {error && (
                <div role="alert" aria-live="polite" className="mb-4 p-3 bg-red-50 dark:bg-red-900/30 rounded-xl">
                  <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('auth.forgot.email', 'Email')}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                    placeholder="you@example.com"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50 font-medium"
                >
                  {isLoading
                    ? t('auth.forgot.sending', 'Sending...')
                    : t('auth.forgot.send', 'Send Reset Link')}
                </Button>
              </form>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {t('auth.forgot.sent.title', 'Email Sent')}
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mb-6">
                {t('auth.forgot.sent.message', 'Check your inbox for the password reset link.')}
              </p>
              <Button
                onClick={() => {
                  setIsSent(false);
                  setEmail('');
                }}
                variant="ghost"
                className="text-indigo-600 dark:text-indigo-300 hover:underline"
              >
                {t('auth.forgot.sent.tryAgain', 'Try a different email')}
              </Button>
            </motion.div>
          )}

          <div className="mt-6 text-center">
            <Link to="/login" className="text-sm text-indigo-600 hover:underline">
              {t('auth.forgot.backToLogin', 'Back to Login')}
            </Link>
          </div>
        </div>
      </motion.div>
    </AuthLayout>
  );
}

export default ForgotPasswordPage;
