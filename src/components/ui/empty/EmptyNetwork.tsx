import React from 'react';
import { CloudOff, RefreshCw } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Button from '../Button';


const EmptyNetwork: React.FC = () => {
  const { t } = useTranslation();

  const handleRetry = () => {
    window.location.reload();
  };

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
        <CloudOff className="w-10 h-10 text-text-muted dark:text-gray-600" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
        You're offline
      </h3>
      <p className="text-sm text-text-muted max-w-sm mb-4">
        Check your internet connection and try again. Some content may be available offline.
      </p>
      <Button variant="primary"
        onClick={handleRetry}
        className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors"
      >
        <RefreshCw className="w-4 h-4" />
        Try again
      </Button>
    </div>
  );
};

export default EmptyNetwork;
