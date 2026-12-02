import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Tag, ChevronDown, ChevronUp, ExternalLink, Sparkles, Bug, Zap, Shield, Palette } from 'lucide-react';
import Button from '../ui/Button';


interface ChangelogEntry {
  version: string;
  date: string;
  type: 'major' | 'minor' | 'patch';
  changes: {
    category: 'added' | 'improved' | 'fixed' | 'removed';
    description: string;
  }[];
}

const changelogData: ChangelogEntry[] = [
  {
    version: '7.1.6',
    date: '2026-08-25',
    type: 'patch',
    changes: [
      { category: 'added', description: 'New SAT-style reading passages with advanced comprehension questions' },
      { category: 'added', description: 'Business and sports idiom collections with Chinese translations' },
      { category: 'added', description: 'SEO components for better search engine visibility' },
      { category: 'added', description: 'Interactive product tour for new users' },
      { category: 'improved', description: 'Performance optimizations with virtualized grid rendering' },
      { category: 'improved', description: 'Infinite scroll for smoother content loading' },
      { category: 'fixed', description: 'Fixed audio player seeking issue on mobile devices' },
      { category: 'fixed', description: 'Fixed vocabulary flashcard spacing on small screens' },
    ],
  },
  {
    version: '7.1.5',
    date: '2026-08-18',
    type: 'patch',
    changes: [
      { category: 'added', description: 'Grammar deep-dive articles for intermediate learners' },
      { category: 'added', description: 'Expanded quote collection with 250 additional quotes' },
      { category: 'improved', description: 'Better handling of long article content with lazy loading' },
      { category: 'fixed', description: 'Fixed quiz timer not resetting between sessions' },
      { category: 'fixed', description: 'Corrected pronunciation for 15 vocabulary words' },
    ],
  },
  {
    version: '7.1.0',
    date: '2026-08-10',
    type: 'minor',
    changes: [
      { category: 'added', description: 'Video learning section with curated English learning videos' },
      { category: 'added', description: 'AI Tutor chat feature for personalized learning guidance' },
      { category: 'added', description: 'Speaking practice with AI conversation partner' },
      { category: 'added', description: 'Writing assistant with grammar and style suggestions' },
      { category: 'added', description: 'Live lessons with expert tutors (Pro feature)' },
      { category: 'improved', description: 'Redesigned home page with personalized recommendations' },
      { category: 'improved', description: 'Enhanced search with fuzzy matching and filters' },
      { category: 'improved', description: 'Offline support for previously loaded articles' },
      { category: 'fixed', description: 'Fixed dark mode contrast issues on certain pages' },
    ],
  },
  {
    version: '7.0.0',
    date: '2026-07-28',
    type: 'major',
    changes: [
      { category: 'added', description: 'Complete UI redesign with modern dark theme' },
      { category: 'added', description: 'Gamification system with XP, levels, streaks, and achievements' },
      { category: 'added', description: 'Leaderboard and friend challenges' },
      { category: 'added', description: 'Reading comprehension questions for articles' },
      { category: 'added', description: 'Bilingual article reader with inline translations' },
      { category: 'added', description: 'Customizable reading goals and progress tracking' },
      { category: 'added', description: 'Advanced vocabulary with spaced repetition flashcards' },
      { category: 'added', description: 'Grammar exercises with interactive quizzes' },
      { category: 'improved', description: 'Migrated to React 18 with concurrent features' },
      { category: 'improved', description: 'TypeScript strict mode enabled across the codebase' },
      { category: 'improved', description: 'Full i18n support with Chinese translations' },
      { category: 'removed', description: 'Legacy theme system replaced with CSS variables' },
    ],
  },
  {
    version: '6.5.0',
    date: '2026-07-15',
    type: 'minor',
    changes: [
      { category: 'added', description: 'TOEFL, IELTS, SAT, and GRE test preparation sections' },
      { category: 'added', description: 'Exam papers with timed practice tests' },
      { category: 'added', description: 'Reading comprehension passages with questions' },
      { category: 'improved', description: 'Audio player with playback speed controls' },
      { category: 'improved', description: 'Better mobile responsiveness across all pages' },
      { category: 'fixed', description: 'Fixed progress sync between devices' },
    ],
  },
  {
    version: '6.0.0',
    date: '2026-06-30',
    type: 'major',
    changes: [
      { category: 'added', description: 'Structured English courses from elementary to university' },
      { category: 'added', description: 'PE curriculum alignment with bilingual content' },
      { category: 'added', description: 'Listening practice with dialogues and lectures' },
      { category: 'added', description: 'Word of the day and daily quotes' },
      { category: 'added', description: 'Bookmarking and favorite articles system' },
      { category: 'improved', description: 'Article card design with level indicators' },
      { category: 'fixed', description: 'Various stability improvements and bug fixes' },
    ],
  },
];

const typeColors = {
  major: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
  minor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  patch: 'bg-green-500/10 text-green-400 border-green-500/20',
};

const categoryIcons = {
  added: <Sparkles className="w-4 h-4 text-green-400" />,
  improved: <Zap className="w-4 h-4 text-indigo-400" />,
  fixed: <Bug className="w-4 h-4 text-yellow-400" />,
  removed: <Shield className="w-4 h-4 text-red-400" />,
};

const categoryLabels = {
  added: 'New',
  improved: 'Improved',
  fixed: 'Fixed',
  removed: 'Removed',
};

export default function ChangelogPage() {
  const [expandedVersions, setExpandedVersions] = useState<Set<string>>(new Set([changelogData[0]?.version]));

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
          <p className="text-sm text-text-muted mt-1">See what&apos;s new in LinguaRead</p>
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
                            <div className="mt-0.5 shrink-0">{categoryIcons[change.category]}</div>
                            <div>
                              <span className={`text-xs font-medium mr-2 ${change.category === 'added' ? 'text-green-400' : change.category === 'improved' ? 'text-indigo-400' : change.category === 'fixed' ? 'text-yellow-400' : 'text-red-400'}`}>
                                {categoryLabels[change.category]}
                              </span>
                              <span className="text-sm text-text-muted">{change.description}</span>
                            </div>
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
