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

function clearAppOwnedData(): void {
  const keys: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key) continue;
    if (key.startsWith('linguaread_') || key === 'darkMode' || key === 'language' || key === 'i18nextLng') {
      keys.push(key);
    }
  }
  keys.forEach((key) => localStorage.removeItem(key));
}

export function AccountSettingsPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [activeTab, setActiveTab] = useState<'email' | 'password' | 'danger'>('email');
  const [currentEmail, setCurrentEmail] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [emailPassword, setEmailPassword] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState({ type: '' as 'success' | 'error' | '', text: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');
  const [deleteConfirmText, setDeleteConfirmText] = useState('');

  const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  const passwordStrength = (value: string) =>
    value.length >= 8 && /[A-Za-z]/.test(value) && /[0-9]/.test(value);

  const showError = (text: string) => {
    setMessage({ type: 'error', text });
    toast({ description: text, variant: 'error' });
  };

  const handleDeleteAccount = async () => {
    const user = authService.getCurrentUser();
    // Never delete storage without a valid session.
    if (!user) {
      showError(t('settings.danger.loginRequired', '请先登录后再删除账户'));
      return;
    }
    if (!deletePassword.trim()) {
      showError(t('settings.danger.passwordRequired', '请输入当前密码以确认删除'));
      return;
    }
    if (deleteConfirmText !== 'DELETE') {
      showError(t('settings.danger.confirmMismatch', '请输入 DELETE 以确认删除'));
      return;
    }

    setIsLoading(true);
    setMessage({ type: '', text: '' });
    try {
      // authService verifies the password and ends the session on success.
      await authService.deleteAccount(deletePassword);
      clearAppOwnedData();
      setMessage({ type: 'success', text: t('settings.danger.deleteSuccess', 'Account deleted. Redirecting...') });
      toast({ description: t('settings.danger.deleteSuccess', 'Account deleted. Redirecting...'), variant: 'success' });
      navigate('/landing', { replace: true });
    } catch (error) {
      const text = error instanceof Error ? error.message : t('settings.danger.deleteError', 'Failed to delete account. Please try again.');
      showError(text);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangeEmail = async () => {
    if (!isEmail(currentEmail) || !isEmail(newEmail)) {
      showError(t('settings.emailFormatError', '请输入有效的邮箱地址'));
      return;
    }
    if (!emailPassword.trim()) {
      showError(t('settings.emailPasswordRequired', '请输入当前密码以验证身份'));
      return;
    }
    setIsLoading(true);
    setMessage({ type: '', text: '' });
    try {
      await authService.changeEmail(currentEmail, newEmail, emailPassword);
      setMessage({ type: 'success', text: t('settings.emailChanged', 'Email changed successfully') });
      toast({ description: t('settings.emailChanged', 'Email changed successfully'), variant: 'success' });
      setNewEmail('');
      setEmailPassword('');
    } catch (error) {
      const text = error instanceof Error ? error.message : t('settings.emailError', 'Failed to change email');
      showError(text);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangePassword = async () => {
    if (!currentPassword.trim()) {
      showError(t('settings.currentPasswordRequired', '请输入当前密码'));
      return;
    }
    if (newPassword !== confirmPassword) {
      showError(t('settings.passwordMismatch', 'Passwords do not match'));
      return;
    }
    if (!passwordStrength(newPassword)) {
      showError(t('settings.passwordWeak', '密码至少 8 位，且包含字母和数字'));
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
    } catch (error) {
      const text = error instanceof Error ? error.message : t('settings.passwordError', 'Failed to change password');
      showError(text);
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
              <div>
                <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">{t('settings.emailPasswordLabel', 'Current Password')}</label>
                <input type="password" value={emailPassword} onChange={(e) => setEmailPassword(e.target.value)}
                  autoComplete="current-password"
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
                  autoComplete="current-password"
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
              </div>
              <div>
                <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">{t('settings.newPassword', 'New Password')}</label>
                <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)}
                  autoComplete="new-password"
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
              </div>
              <div>
                <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">{t('settings.confirmPassword', 'Confirm Password')}</label>
                <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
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
                  <div className="mt-3 space-y-3">
                    <div>
                      <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">{t('settings.danger.passwordLabel', 'Current Password')}</label>
                      <input type="password" value={deletePassword} onChange={(e) => setDeletePassword(e.target.value)}
                        autoComplete="current-password"
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">{t('settings.danger.confirmText', 'Type DELETE to confirm')}</label>
                      <input type="text" value={deleteConfirmText} onChange={(e) => setDeleteConfirmText(e.target.value)}
                        placeholder="DELETE"
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" onClick={() => { setShowDeleteConfirm(false); setDeletePassword(''); setDeleteConfirmText(''); }}
                        className="text-sm">
                        {t('common.cancel', 'Cancel')}
                      </Button>
                      <Button variant="ghost"
                        onClick={handleDeleteAccount}
                        disabled={isLoading || deleteConfirmText !== 'DELETE' || !deletePassword.trim()}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700 disabled:opacity-50"
                      >
                        {isLoading
                          ? t('common.deleting', 'Deleting...')
                          : t('settings.danger.confirmDelete', 'Yes, Delete Everything')}
                      </Button>
                    </div>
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
