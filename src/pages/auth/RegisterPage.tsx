import Button from '../../components/ui/Button';
import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { UserPlus } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';
import { AuthLayout } from '../../components/auth/AuthLayout';
import { useAuth } from '../../context/useAuth';
import { useToast } from '../../components/ui/useToast';

interface FormData {
  email: string;
  name: string;
  password: string;
  confirmPassword: string;
  language: string;
  acceptTerms: boolean;
}

const STEPS = ['email', 'name', 'password', 'preferences'] as const;
type Step = (typeof STEPS)[number];

function getPasswordStrength(password: string): { score: number; label: string; color: string } {
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 1) return { score, label: 'Weak', color: 'bg-red-500' };
  if (score <= 2) return { score, label: 'Fair', color: 'bg-orange-500' };
  if (score <= 3) return { score, label: 'Good', color: 'bg-yellow-500' };
  if (score <= 4) return { score, label: 'Strong', color: 'bg-green-500' };
  return { score, label: 'Very Strong', color: 'bg-emerald-500' };
}

export function RegisterPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { register, clearError, error } = useAuth();
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  // Landing links use /register?plan=pro. Preselect it so the choice is not lost.
  const selectedPlan = searchParams.get('plan');
  // Invite links use /register?ref=<code>. Persist it so conversion can be
  // attributed even if the user reloads or finishes registration later.
  const referralCode = (searchParams.get('ref') || '').trim();

  useEffect(() => {
    if (!referralCode) return;
    try {
      localStorage.setItem('linguaread_referral_code', referralCode);
    } catch (error) {
      console.warn('[RegisterPage] Could not persist referral code (storage unavailable):', error);
    }
  }, [referralCode]);
  const [currentStep, setCurrentStep] = useState<Step>('email');
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    email: '',
    name: '',
    password: '',
    confirmPassword: '',
    language: 'en',
    acceptTerms: false,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const stepIndex = STEPS.indexOf(currentStep);

  const validateStep = (step: Step): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (step === 'email') {
      if (!formData.email) newErrors.email = t('authPages.register.emailRequired', 'Email is required');
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
        newErrors.email = t('authPages.register.emailInvalid', 'Invalid email address');
    } else if (step === 'name') {
      if (!formData.name) newErrors.name = t('authPages.register.nameRequired', 'Name is required');
      else if (formData.name.length < 2)
        newErrors.name = t('authPages.register.nameTooShort', 'Name must be at least 2 characters');
    } else if (step === 'password') {
      if (!formData.password)
        newErrors.password = t('authPages.register.passwordRequired', 'Password is required');
      else if (formData.password.length < 8)
        newErrors.password = t('authPages.register.passwordTooShort', 'Password must be at least 8 characters');
      else if (getPasswordStrength(formData.password).score < 2)
        newErrors.password = t('authPages.register.passwordWeak', 'Use letters, numbers and at least 8 characters');
      if (formData.password !== formData.confirmPassword)
        newErrors.confirmPassword = t('authPages.register.passwordMismatch', 'Passwords do not match');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateStep(currentStep)) return;
    const nextIndex = stepIndex + 1;
    if (nextIndex < STEPS.length) setCurrentStep(STEPS[nextIndex]);
  };

  const handleBack = () => {
    const prevIndex = stepIndex - 1;
    if (prevIndex >= 0) setCurrentStep(STEPS[prevIndex]);
  };

  const handleSubmit = async () => {
    if (!formData.acceptTerms) {
      setErrors({ acceptTerms: t('authPages.register.acceptTerms', 'You must accept the terms') });
      return;
    }
    try {
      setIsLoading(true);
      clearError();
      await register({
        email: formData.email,
        password: formData.password,
        name: formData.name,
        language: formData.language,
      });
      if (selectedPlan) {
        localStorage.setItem('linguaread_selected_plan', selectedPlan);
      }
      navigate('/verify-email');
    } catch (err) {
      const message = err instanceof Error ? err.message : (err as { message?: string })?.message;
      toast({
        description: message || t('authPages.register.error', '注册失败，请稍后重试'),
        variant: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const updateField = (field: keyof FormData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const strength = getPasswordStrength(formData.password);

  return (
    <AuthLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md mx-auto"
      >
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
          <PageHeader
            title={t('authPages.register.title', 'Create Account')}
            subtitle={t('authPages.register.subtitle', 'Start your language learning journey today')}
            icon={<UserPlus className="w-5 h-5" />}
            className="justify-center text-center !mb-6"
          />

          {selectedPlan && (
            <div role="status" className="mb-4 p-3 bg-indigo-50 dark:bg-indigo-500/10 rounded-lg text-sm text-indigo-700 dark:text-indigo-300">
              {t('authPages.register.planPreselected', '已为你选择套餐：{{plan}}（注册后可在订阅页完成开通）', { plan: selectedPlan })}
            </div>
          )}

          {referralCode && (
            <div role="status" className="mb-4 p-3 bg-emerald-50 dark:bg-emerald-500/10 rounded-lg text-sm text-emerald-700 dark:text-emerald-300">
              {t('authPages.register.referralApplied', '邀请码已应用：{{code}}（注册后奖励自动发放）', { code: referralCode })}
            </div>
          )}

          <div className="flex mb-8">
            {STEPS.map((s, i) => (
              <div key={s} className="flex-1 relative">
                <div
                  className={`h-1 rounded-full ${
                    i <= stepIndex ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-700'
                  }`}
                />
                <div
                  className={`absolute top-3 left-0 right-0 text-xs text-center ${
                    i <= stepIndex ? 'text-indigo-600' : 'text-gray-600 dark:text-gray-300'
                  }`}
                >
                  {t(`authPages.register.steps.${s}`, s)}
                </div>
              </div>
            ))}
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/30 rounded-lg">
              <p className="text-sm text-red-600 dark:text-red-400">{error.message}</p>
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {currentStep === 'email' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('authPages.register.email', 'Email')}
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                    placeholder="you@example.com"
                  />
                  {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email}</p>}
                </div>
              )}

              {currentStep === 'name' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('authPages.register.name', 'Full Name')}
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                    placeholder="John Doe"
                  />
                  {errors.name && <p className="text-sm text-red-500 mt-1">{errors.name}</p>}
                </div>
              )}

              {currentStep === 'password' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      {t('authPages.register.password', 'Password')}
                    </label>
                    <input
                      type="password"
                      value={formData.password}
                      onChange={(e) => updateField('password', e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                    />
                    {formData.password && (
                      <div className="mt-2">
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((step) => (
                            <div
                              key={step}
                              className={`h-1 flex-1 rounded-full ${
                                step <= strength.score ? strength.color : 'bg-gray-200 dark:bg-gray-600'
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-xs text-gray-500 mt-1">{strength.label}</p>
                      </div>
                    )}
                    {errors.password && <p className="text-sm text-red-500 mt-1">{errors.password}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      {t('authPages.register.confirmPassword', 'Confirm Password')}
                    </label>
                    <input
                      type="password"
                      value={formData.confirmPassword}
                      onChange={(e) => updateField('confirmPassword', e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                    />
                    {errors.confirmPassword && (
                      <p className="text-sm text-red-500 mt-1">{errors.confirmPassword}</p>
                    )}
                  </div>
                </div>
              )}

              {currentStep === 'preferences' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      {t('authPages.register.preferredLanguage', 'Learning Language')}
                    </label>
                    <select
                      value={formData.language}
                      onChange={(e) => updateField('language', e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="en">English</option>
                      <option value="es">Spanish</option>
                      <option value="fr">French</option>
                      <option value="de">German</option>
                      <option value="ja">Japanese</option>
                      <option value="ko">Korean</option>
                      <option value="zh">Chinese</option>
                    </select>
                  </div>
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={formData.acceptTerms}
                      onChange={(e) => updateField('acceptTerms', e.target.checked)}
                      className="mt-1 h-4 w-4 text-indigo-600"
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-300">
                      {t('authPages.register.terms', 'I agree to the')}{' '}
                      <Link to="/terms" className="text-indigo-600 hover:underline">
                        {t('authPages.register.termsLink', 'Terms of Service')}
                      </Link>{' '}
                      {t('authPages.register.and', 'and')}{' '}
                      <Link to="/privacy" className="text-indigo-600 hover:underline">
                        {t('authPages.register.privacyLink', 'Privacy Policy')}
                      </Link>
                    </span>
                  </div>
                  {errors.acceptTerms && <p className="text-sm text-red-500">{errors.acceptTerms}</p>}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="flex gap-3 mt-8">
            {stepIndex > 0 && (
              <Button variant="outline"
                onClick={handleBack}
                className="flex-1 py-3 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                {t('authPages.register.back', 'Back')}
              </Button>
            )}
            <Button variant="ghost"
              onClick={currentStep === 'preferences' ? handleSubmit : handleNext}
              disabled={isLoading}
              className="flex-1 py-3 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              {currentStep === 'preferences'
                ? isLoading
                  ? t('authPages.register.creating', 'Creating...')
                  : t('authPages.register.create', 'Create Account')
                : t('authPages.register.next', 'Next')}
            </Button>
          </div>

          <p className="mt-4 text-center text-[11px] text-gray-400 dark:text-gray-500">
            {t('authPages.register.demoNote', '当前使用本地演示账户，数据仅保存在此浏览器中。')}
          </p>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500 dark:text-gray-300">
              {t('authPages.register.hasAccount', 'Already have an account?')}{' '}
              <Link to="/login" className="text-indigo-600 hover:underline font-medium">
                {t('authPages.register.signIn', 'Sign in')}
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </AuthLayout>
  );
}

export default RegisterPage;



