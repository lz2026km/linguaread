import Button from '../../components/ui/Button';
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { MailCheck } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';
import { AuthLayout } from '../../components/auth/AuthLayout';
import { authService } from '../../services/auth/authService';

export function VerifyEmailPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
    setCanResend(true);
  }, [countdown]);

  useEffect(() => {
    const fullCode = code.join('');
    if (fullCode.length === 6 && !isLoading) {
      handleVerify(fullCode);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code]);

  const handleVerify = async (otpCode: string) => {
    setIsLoading(true);
    setError('');
    try {
      const success = await authService.verifyEmail(otpCode);
      if (success) navigate('/profile');
      else setError(t('auth.verify.invalid', 'Invalid verification code'));
    } catch {
      setError(t('auth.verify.error', 'Verification failed. Please try again.'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleResend = async () => {
    setCountdown(60);
    setCanResend(false);
    setCode(['', '', '', '', '', '']);
    inputRefs.current[0]?.focus();
  };

  return (
    <AuthLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md mx-auto"
      >
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center">
          <PageHeader
            title={t('auth.verify.title', 'Verify Email')}
            subtitle={t('auth.verify.subtitle', 'Enter the 6-digit code sent to your email')}
            icon={<MailCheck className="w-5 h-5" />}
            className="justify-center text-center !mb-6"
          />

          {error && (
            <div role="alert" aria-live="polite" className="mb-4 p-3 bg-red-50 dark:bg-red-900/30 rounded-xl">
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            </div>
          )}

          <div className="flex justify-center gap-2 mb-6">
            {code.map((digit, index) => (
              <input
                key={index}
                ref={(el) => { inputRefs.current[index] = el; }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-12 h-14 text-center text-2xl font-bold border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            ))}
          </div>

          {isLoading && (
            <p className="text-sm text-gray-500 mb-4">
              {t('auth.verify.verifying', 'Verifying...')}
            </p>
          )}

          <div className="text-sm text-gray-500 dark:text-gray-400">
            {canResend ? (
              <Button onClick={handleResend} variant="ghost" className="hover:text-indigo-600 dark:hover:text-indigo-300 hover:underline">
                {t('auth.verify.resend', 'Resend Code')}
              </Button>
            ) : (
              <span>
                {t('auth.verify.resendIn', 'Resend code in')} {countdown}s
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </AuthLayout>
  );
}

export default VerifyEmailPage;
