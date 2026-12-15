import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import Button from '../ui/Button';
import { useTranslation } from 'react-i18next';
import { VERSION_HISTORY, type VersionHistoryEntry } from '../../constants/changelog';

type ChangelogType = NonNullable<VersionHistoryEntry['type']>;

interface ChangelogEntry extends VersionHistoryEntry {
  type: ChangelogType;
}

function deriveType(version: string): ChangelogType {
  const parts = version.split('.').map((part) => Number.parseInt(part, 10));
  if (parts[1] === 0 && parts[2] === 0) return 'major';
  if (parts[2] === 0) return 'minor';
  return 'patch';
}

const changelogData: ChangelogEntry[] = VERSION_HISTORY.map((entry) => ({
  ...entry,
  type: entry.type ?? deriveType(entry.version),
}));

const typeColors = {
  major: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
  minor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  patch: 'bg-green-500/10 text-green-400 border-green-500/20',
};

export default function ChangelogPage() {
  const { t } = useTranslation();
  const [expandedVersions, setExpandedVersions] = useState<Set<string>>(
    new Set<string>(changelogData[0] ? [changelogData[0].version] : [])
  );

  const toggleVersion = (version: string) => {
    setExpandedVersions((prev) => {
      const next = new Set(prev);
      if (next.has(version)) next.delete(version);
      else next.add(version);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="sticky top-0 z-40 bg-gray-900/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
            Changelog
          </h1>
          <p className="text-sm text-text-muted mt-1">{t('guides.changelogSubtitle', "See what's new in LinguaRead")}</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-white/10" />

          <div className="space-y-6">
            {changelogData.map((entry, idx) => (
              <motion.div
                key={entry.version}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="relative pl-14"
              >
                <div className="absolute left-4 top-6 w-5 h-5 rounded-full bg-gray-900 border-2 border-indigo-500 z-10" />

                <div className="bg-gray-800/50 rounded-control border border-white/5 overflow-hidden">
                  <Button variant="outline" onClick={() => toggleVersion(entry.version)} className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-0.5 text-xs font-medium rounded-md border ${typeColors[entry.type]}`}>
                        v{entry.version}
                      </span>
                      <span className="text-sm text-text-muted">{entry.date}</span>
                      <span className={`px-2 py-0.5 text-xs rounded-md ${typeColors[entry.type]}`}>
                        {entry.type}
                      </span>
                    </div>
                    {expandedVersions.has(entry.version) ? <ChevronUp className="w-5 h-5 text-text-muted" /> : <ChevronDown className="w-5 h-5 text-text-muted" />}
                  </Button>

                  {expandedVersions.has(entry.version) && (
                    <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} className="border-t border-white/5">
                      <div className="p-4 space-y-3">
                        {entry.changes.map((change, ci) => (
                          <div key={ci} className="flex items-start gap-3">
                            <Sparkles className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                            <span className="text-sm text-text-muted">{change}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
