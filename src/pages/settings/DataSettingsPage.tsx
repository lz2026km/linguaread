import Button from '../../components/ui/Button';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Database, CheckCircle2 } from 'lucide-react';
import Header from '../../components/Header';
import PageContainer from '../../components/ui/PageContainer';
import PageHeader from '../../components/ui/PageHeader';
import { useToast } from '../../components/ui/useToast';
import { importData, triggerExport } from '../../services/dataExport';

export default function DataSettingsPage() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [exporting, setExporting] = useState(false);
  const [importing, setImporting] = useState(false);
  const [exportComplete, setExportComplete] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');

  const handleExport = async () => {
    setExporting(true);
    try {
      await triggerExport();
      setExportComplete(true);
      toast({ description: t('settings.data.exportSuccess', 'Export complete! Check your downloads.'), variant: 'success' });
      setTimeout(() => setExportComplete(false), 3000);
    } catch {
      toast({ description: t('settings.data.exportError', 'Export failed. Please try again.'), variant: 'error' });
    } finally {
      setExporting(false);
    }
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      setImporting(true);
      try {
        // importData reads and validates the JSON file before merging it into
        // local storage; it reports skipped categories in its result.
        const result = await importData(file);
        if (result.success) {
          const skipped = result.skippedCategories.length
            ? t('settings.data.importSkipped', ' ({{count}} categories skipped)', { count: result.skippedCategories.length })
            : '';
          toast({ description: `${result.message}${skipped}`, variant: 'success' });
        } else {
          toast({ description: result.message || t('settings.data.importError', 'Import failed'), variant: 'error' });
        }
      } catch {
        toast({ description: t('settings.data.importError', 'Import failed. Please check the file and try again.'), variant: 'error' });
      } finally {
        setImporting(false);
      }
    };
    input.click();
  };

  const handleDeleteAccount = () => {
    if (deleteConfirmText !== 'DELETE') return;
    try {
      localStorage.clear();
      toast({ description: t('settings.data.deleteSuccess', 'Account data deleted. Redirecting...'), variant: 'success' });
      window.location.assign('/landing');
    } catch {
      toast({ description: t('settings.data.deleteError', 'Could not delete data. Please try again.'), variant: 'error' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white pt-20">
      <Header showBack title={t('settings.dataPageTitle', '数据与隐私')} />

      <PageContainer width="default" className="space-y-6">
        <PageHeader
          title={t('settings.data.title', 'Data & Privacy')}
          subtitle={t('settings.data.subtitle', '导出、导入与管理你的学习数据')}
          icon={<Database className="w-5 h-5" />}
        />
        {/* Export Data */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-1">{t('settings.data.export', 'Export Your Data')}</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
            {t('settings.data.exportDesc', 'Download a copy of all your learning data, progress, and settings.')}
          </p>
          <Button
            onClick={handleExport}
            disabled={exporting}
            className="w-full py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-500 disabled:opacity-50 transition-colors"
          >
            {exporting ? t('settings.data.exporting', 'Exporting...') : t('settings.data.exportButton', 'Export Data')}
          </Button>

          {exportComplete && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              role="status"
              aria-live="polite"
              className="flex items-center gap-1.5 text-sm text-emerald-600 dark:text-emerald-400 mt-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              {t('settings.data.exportSuccess', 'Export complete! Check your downloads.')}
            </motion.p>
          )}
        </div>

        {/* Import Data */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-1">{t('settings.data.import', 'Import Data')}</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
            {t('settings.data.importDesc', 'Restore your data from a previously exported file.')}
          </p>
          <Button
            onClick={handleImport}
            disabled={importing}
            className="w-full py-3 bg-gray-50 dark:bg-gray-800/50 text-gray-800 dark:text-white rounded-xl font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
          >
            {importing
              ? t('settings.data.importing', 'Importing...')
              : t('settings.data.importButton', 'Import Data')}
          </Button>
        </div>

        {/* Stored Data */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-3">{t('settings.data.storedData', 'Stored Data')}</h3>
          <div className="space-y-2">
            {[
              { label: 'Learning Progress', size: '2.4 MB' },
              { label: 'Chat History', size: '1.8 MB' },
              { label: 'Bookings', size: '0.3 MB' },
              { label: 'Settings', size: '0.1 MB' },
              { label: 'Cache', size: '5.2 MB' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700 last:border-0">
                <span className="text-sm text-gray-600 dark:text-gray-300">{item.label}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">{item.size}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-red-50 dark:bg-red-500/5 rounded-2xl border border-red-200 dark:border-red-500/20 p-4">
          <h3 className="font-semibold text-red-600 dark:text-red-400 mb-1">{t('settings.data.dangerZone', 'Danger Zone')}</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
            {t('settings.data.deleteWarning', 'Permanently delete your account and all associated data. This action cannot be undone.')}
          </p>

          {!showDeleteConfirm ? (
            <Button
              onClick={() => setShowDeleteConfirm(true)}
              className="w-full py-3 bg-red-100 text-red-600 dark:bg-red-600/20 dark:text-red-400 rounded-xl font-medium hover:bg-red-200 dark:hover:bg-red-600/30 transition-colors"
            >
              {t('settings.data.deleteAccount', 'Delete Account')}
            </Button>
          ) : (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="space-y-3"
            >
              <p className="text-sm text-red-600 dark:text-red-300">
                {t('settings.data.confirmDelete', 'Type "DELETE" to confirm:')}
              </p>
              <input
                type="text"
                value={deleteConfirmText}
                onChange={(e) => setDeleteConfirmText(e.target.value)}
                className="w-full px-4 py-2.5 bg-white dark:bg-gray-800 border border-red-300 dark:border-red-500/30 rounded-xl text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-red-500"
                placeholder="DELETE"
              />
              <div className="flex gap-3">
                <Button
                  onClick={() => { setShowDeleteConfirm(false); setDeleteConfirmText(''); }}
                  className="flex-1 py-2.5 bg-white dark:bg-gray-800/50 text-gray-800 dark:text-white border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  {t('settings.data.cancel', 'Cancel')}
                </Button>
                <Button
                  onClick={handleDeleteAccount}
                  disabled={deleteConfirmText !== 'DELETE'}
                  className="flex-1 py-2.5 bg-red-600 text-white rounded-xl hover:bg-red-500 disabled:opacity-50 transition-colors"
                >
                  {t('settings.data.confirmButton', 'Delete Forever')}
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </PageContainer>
    </div>
  );
}
