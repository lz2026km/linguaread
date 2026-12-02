import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, X, Settings, ShieldCheck } from 'lucide-react';
import { safeGet, safeSet } from '../../utils/storage';
import Button from '../ui/Button';


interface CookieConsentProps {
  onAccept?: (preferences: CookiePreferences) => void;
  onReject?: () => void;
}

interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  personalization: boolean;
}

const COOKIE_KEY = 'linguaread_cookie_consent';

export default function CookieConsent({ onAccept, onReject }: CookieConsentProps) {
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true,
    analytics: true,
    marketing: false,
    personalization: true,
  });

  useEffect(() => {
    const stored = safeGet<CookiePreferences | null>(COOKIE_KEY, null);
    if (!stored) {
      const timer = setTimeout(() => setVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    const all: CookiePreferences = { necessary: true, analytics: true, marketing: true, personalization: true };
    setPreferences(all);
    safeSet(COOKIE_KEY, all);
    setVisible(false);
    onAccept?.(all);
  };

  const handleSavePreferences = () => {
    safeSet(COOKIE_KEY, preferences);
    setVisible(false);
    onAccept?.(preferences);
  };

  const handleReject = () => {
    const minimal: CookiePreferences = { necessary: true, analytics: false, marketing: false, personalization: false };
    safeSet(COOKIE_KEY, minimal);
    setVisible(false);
    onReject?.();
  };

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
      >
        <div className="max-w-2xl mx-auto bg-gray-900 rounded-card border border-white/10 shadow-2xl overflow-hidden">
          <div className="p-4 md:p-6">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-indigo-500/10 rounded-lg shrink-0">
                <Cookie className="w-6 h-6 text-indigo-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white mb-1">Cookie Preferences</h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  We use cookies to enhance your learning experience, analyze site traffic, and personalize content.
                  You can choose which cookies you allow below.
                </p>
              </div>
            </div>

            {showDetails && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                className="mt-4 space-y-3 pl-11"
              >
                {[
                  { key: 'necessary' as const, label: 'Necessary', desc: 'Required for the app to function. Cannot be disabled.', always: true },
                  { key: 'analytics' as const, label: 'Analytics', desc: 'Help us understand how you use LinguaRead to improve it.' },
                  { key: 'marketing' as const, label: 'Marketing', desc: 'Used to show relevant ads and measure campaign performance.' },
                  { key: 'personalization' as const, label: 'Personalization', desc: 'Remember your preferences and customize your experience.' },
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-white">{item.label}</span>
                        {item.always && <span className="text-2xs px-1.5 py-0.5 bg-gray-700 text-text-muted rounded">Always On</span>}
                      </div>
                      <p className="text-xs text-text-muted mt-0.5">{item.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={preferences[item.key]}
                        disabled={item.always}
                        onChange={(e) => setPreferences((prev) => ({ ...prev, [item.key]: e.target.checked }))}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-gray-700 peer-checked:bg-indigo-600 rounded-full peer-disabled:opacity-50 after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full" />
                    </label>
                  </div>
                ))}
              </motion.div>
            )}
          </div>

          <div className="flex items-center gap-2 p-4 border-t border-white/5 bg-gray-900/50">
            <Button variant="ghost" onClick={() => setShowDetails(!showDetails)} className="flex items-center gap-1.5 px-3 py-2 text-sm text-text-muted hover:text-white transition-colors">
              <Settings className="w-4 h-4" />
              {showDetails ? 'Hide Details' : 'Customize'}
            </Button>
            <div className="flex-1" />
            <Button variant="ghost" onClick={handleReject} className="px-4 py-2 text-sm text-text-muted hover:text-white transition-colors">
              Reject All
            </Button>
            {showDetails ? (
              <Button variant="primary" onClick={handleSavePreferences} className="px-4 py-2 text-sm bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium transition-colors">
                Save Preferences
              </Button>
            ) : (
              <Button variant="primary" onClick={handleAcceptAll} className="px-4 py-2 text-sm bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium transition-colors">
                Accept All
              </Button>
            )}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
