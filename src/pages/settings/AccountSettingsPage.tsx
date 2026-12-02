import Button from '../../components/ui/Button';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { UserRound } from 'lucide-react';
import Header from '../../components/Header';
import PageContainer from '../../components/ui/PageContainer';
import PageHeader from '../../components/ui/PageHeader';
import { authService } from '../../services/auth/authService';
import BackButton from '../../components/ui/BackButton';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../../components/ui/useToast';

export function AccountSettingsPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [activeTab, setActiveTab] = useState<'email' | 'password' | 'danger'>('email');
  const [currentEmail, setCurrentEmail] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState({ type: '' as 'success' | 'error' | '', text: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  const passwordStrength = (value: string) =>
    value.length >= 8 && /[A-Za-z]/.test(value) && /[0-9]/.test(value);

  const handleDeleteAccount = async () => {
    setIsLoading(true);
    setMessage({ type: '', text: '' });
    try {
      // Remove the current user from the local account store, then clear all
      // app data and the active session before leaving the app.
      const user = authService.getCurrentUser();
      const rawUsers = localStorage.getItem('linguaread_mock_users');
      if (user && rawUsers) {
        try {
          const users = JSON.parse(rawUsers) as Record<string, unknown>;
          delete users[user.email.toLowerCase()];
          localStorage.setItem('linguaread_mock_users', JSON.stringify(users));
        } catch (error) {
          // Corrupt store: clearing below is still the safest outcome, but tell
          // the user instead of failing silently.
          console.error('[AccountSettings] Could not parse local account store:', error);
          toast({
            description: t('settings.danger.corruptStore', '本地账户数据损坏，将按安全方式清除。'),
            variant: 'warning',
          });
        }
      }
      authService.logout();
      const appKeys = Object.keys(localStorage).filter((key) => key.startsWith('linguaread_'));
      appKeys.forEach((key) => localStorage.removeItem(key));
      setMessage({ type: 'success', text: t('settings.danger.deleteSuccess', 'Account deleted. Redirecting...') });
      toast({ description: t('settings.danger.deleteSuccess', 'Account deleted. Redirecting...'), variant: 'success' });
      navigate('/landing', { replace: true });
    } catch {
      setMessage({ type: 'error', text: t('settings.danger.deleteError', 'Failed to delete account. Please try again.') });
      toast({ description: t('settings.danger.deleteError', 'Failed to delete account. Please try again.'), variant: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangeEmail = async () => {
    if (!isEmail(currentEmail) || !isEmail(newEmail)) {
      const text = t('settings.emailFormatError', '请输入有效的邮箱地址');
      setMessage({ type: 'error', text });
      toast({ description: text, variant: 'warning' });
      return;
    }
    setIsLoading(true);
    setMessage({ type: '', text: '' });
    try {
      await authService.changeEmail(currentEmail, newEmail);
      setMessage({ type: 'success', text: t('settings.emailChanged', 'Email changed successfully') });
      toast({ description: t('settings.emailChanged', 'Email changed successfully'), variant: 'success' });
      setNewEmail('');
    } catch (error) {
      const text = t('settings.emailError', 'Failed to change email');
      setMessage({ type: 'error', text });
      toast({ description: error instanceof Error ? error.message : text, variant: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangePassword = async () => {
    if (newPassword !== confirmPassword) {
      const text = t('settings.passwordMismatch', 'Passwords do not match');
      setMessage({ type: 'error', text });
      toast({ description: text, variant: 'warning' });
      return;
    }
    if (!passwordStrength(newPassword)) {
      const text = t('settings.passwordWeak', '密码至少 8 位，且包含字母和数字');
      setMessage({ type: 'error', text });
      toast({ description: text, variant: 'warning' });
      return;
    }
    setIsLoading(true);
    setMessage({ type: '', text: '' });
    try {
      await authService.changePassword({ currentPassword, newPassword });
      setMessage({ type: 'success', text: t('settings.passwordChanged', 'Password changed successfully') });
      toast({ description: t('settings.passwordChanged', 'Password changed successfully'), variant: 'success' });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch {
      const text = t('settings.passwordError', 'Failed to change password');
      setMessage({ type: 'error', text });
      toast({ description: text, variant: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  const tabs = [
    { id: 'email' as const, label: t('settings.tabs.email', 'Change Email') },
    { id: 'password' as const, label: t('settings.tabs.password', 'Change Password') },
    { id: 'danger' as const, label: t('settings.tabs.danger', 'Danger Zone') },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header showBack title={t('settings.accountPageTitle', '账户设置')} />
      <PageContainer className="xl:max-w-6xl 2xl:max-w-[1600px]" width="default">
        <PageHeader
          title={t('settings.title', 'Account Settings')}
          subtitle={t('settings.accountSubtitle', '管理邮箱、密码与安全设置')}
          icon={<UserRound className="w-5 h-5" />}
          actions={<BackButton fallback="/settings" />}
        />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>

        <div className="flex gap-2 mb-6 overflow-x-auto">
          {tabs.map((tab) => (
            <Button variant="soft"
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              {tab.label}
            </Button>
          ))}
        </div>

        {message.text && (
          <div role="status" aria-live="polite" className={`p-3 rounded-lg mb-4 ${
            message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
          }`}>
            {message.text}
          </div>
        )}

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
          {activeTab === 'email' && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{t('settings.changeEmail', 'Change Email')}</h2>
              <div>
                <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">{t('settings.currentEmail', 'Current Email')}</label>
                <input type="email" value={currentEmail} onChange={(e) => setCurrentEmail(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
              </div>
              <div>
                <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">{t('settings.newEmail', 'New Email')}</label>
                <input type="email" value={newEmail} onChange={(e) => setNewEmail(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
              </div>
              <Button variant="ghost" onClick={handleChangeEmail} disabled={isLoading}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50">
                {isLoading ? t('common.saving', 'Saving...') : t('common.save', 'Save')}
              </Button>
            </div>
          )}

          {activeTab === 'password' && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{t('settings.changePassword', 'Change Password')}</h2>
              <div>
                <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">{t('settings.currentPassword', 'Current Password')}</label>
                <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
              </div>
              <div>
                <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">{t('settings.newPassword', 'New Password')}</label>
                <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
              </div>
              <div>
                <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">{t('settings.confirmPassword', 'Confirm Password')}</label>
                <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
              </div>
              <Button variant="ghost" onClick={handleChangePassword} disabled={isLoading}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50">
                {isLoading ? t('common.saving', 'Saving...') : t('common.save', 'Save')}
              </Button>
            </div>
          )}

          {activeTab === 'danger' && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-red-600">{t('settings.danger.title', 'Danger Zone')}</h2>
              <div className="p-4 border border-red-200 dark:border-red-800 rounded-lg">
                <h3 className="font-medium text-gray-900 dark:text-white">{t('settings.danger.deleteAccount', 'Delete Account')}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-300 mt-1">{t('settings.danger.deleteWarning', 'This action cannot be undone. All your data will be permanently deleted.')}</p>
                {!showDeleteConfirm ? (
                  <Button variant="ghost" onClick={() => setShowDeleteConfirm(true)}
                    className="mt-3 px-4 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700">
                    {t('settings.danger.deleteButton', 'Delete My Account')}
                  </Button>
                ) : (
                  <div className="mt-3 flex gap-2">
                    <Button variant="outline" onClick={() => setShowDeleteConfirm(false)}
                      className="text-sm">
                      {t('common.cancel', 'Cancel')}
                    </Button>
                    <Button variant="ghost"
                      onClick={handleDeleteAccount}
                      disabled={isLoading}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700 disabled:opacity-50"
                    >
                      {isLoading
                        ? t('common.deleting', 'Deleting...')
                        : t('settings.danger.confirmDelete', 'Yes, Delete Everything')}
                    </Button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </motion.div>
      </PageContainer>
    </div>
  );
}

export default AccountSettingsPage;



