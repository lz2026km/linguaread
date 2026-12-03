import Button from '../ui/Button';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Send, ThumbsUp, ChevronUp } from 'lucide-react';
import { safeGet, safeSet } from '../../utils/storage';
import { useToast } from '../ui/useToast';

const REQUESTS_KEY = 'linguaread_feature_requests';

interface FeatureRequestData {
  title: string;
  description: string;
  useCase: string;
  priority: 'nice-to-have' | 'important' | 'essential';
  category: 'learning' | 'social' | 'gamification' | 'content' | 'ui' | 'other';
  email: string;
}

interface FeatureRequestProps {
  onSubmit?: (data: FeatureRequestData) => Promise<void>;
}

const featureCategories = [
  { id: 'learning' as const, label: 'Learning', icon: '📚' },
  { id: 'social' as const, label: 'Social', icon: '👥' },
  { id: 'gamification' as const, label: 'Gamification', icon: '🎮' },
  { id: 'content' as const, label: 'Content', icon: '📝' },
  { id: 'ui' as const, label: 'UI/UX', icon: '🎨' },
  { id: 'other' as const, label: 'Other', icon: '💡' },
];

const popularFeatures = [
  { id: 'pf1', title: 'Offline Mode', votes: 342, category: 'learning' },
  { id: 'pf2', title: 'Dark Reader Theme', votes: 256, category: 'ui' },
  { id: 'pf3', title: 'Parent Dashboard', votes: 189, category: 'social' },
  { id: 'pf4', title: 'AI Pronunciation Coach', votes: 178, category: 'learning' },
  { id: 'pf5', title: 'Study Groups', votes: 165, category: 'social' },
  { id: 'pf6', title: 'Custom Flashcard Decks', votes: 143, category: 'content' },
  { id: 'pf7', title: 'Progress Sharing', votes: 121, category: 'social' },
  { id: 'pf8', title: 'Voice Commands', votes: 98, category: 'ui' },
];

export default function FeatureRequest({ onSubmit }: FeatureRequestProps) {
  const { toast } = useToast();
  const [submitError, setSubmitError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [data, setData] = useState<FeatureRequestData>({
    title: '',
    description: '',
    useCase: '',
    priority: 'important',
    category: 'learning',
    email: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [votes, setVotes] = useState<Record<string, number>>({});

  const handleVote = (id: string) => {
    setVotes((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');
    try {
      if (onSubmit) {
        await onSubmit(data);
      } else {
        const requests = safeGet<Array<FeatureRequestData & { id: string; submittedAt: string }>>(REQUESTS_KEY, []);
        requests.push({ ...data, id: `feature-${Date.now()}`, submittedAt: new Date().toISOString() });
        if (!safeSet(REQUESTS_KEY, requests)) throw new Error('Storage unavailable');
      }
      setSubmitted(true);
      toast({
        description: onSubmit
          ? 'Feature request submitted. Thank you!'
          : '建议已保存在本地浏览器（未发送到服务器）',
        variant: 'success',
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Submission failed';
      setSubmitError(message);
      toast({ description: `Could not submit feature request: ${message}`, variant: 'error' });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
        <div className="text-5xl mb-4">💡</div>
        <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">建议已保存（本地）</h3>
        <p className="text-gray-500 dark:text-gray-300 mb-6">感谢分享！未连接后端时建议只保存在此浏览器。</p>
        <Button variant="ghost" size="sm" onClick={() => { setSubmitted(false); setShowForm(false); setData({ title: '', description: '', useCase: '', priority: 'important', category: 'learning', email: '' }); }} className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white dark:text-white rounded-lg transition-colors">Submit Another</Button>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-yellow-500/10 rounded-lg"><Lightbulb className="w-6 h-6 text-yellow-400" /></div>
        <div>
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Feature Requests</h2>
          <p className="text-sm text-gray-500 dark:text-gray-300">Vote on popular requests or submit your own</p>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Most Requested</h3>
        {popularFeatures.map((feature) => (
          <div key={feature.id} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-100 dark:border-gray-700 hover:border-gray-200 dark:hover:border-gray-600 transition-colors">
            <Button variant="ghost" size="sm" onClick={() => handleVote(feature.id)} className="flex flex-col items-center gap-0.5 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors group">
              <ChevronUp className="w-4 h-4 text-gray-500 group-hover:text-gray-800 dark:group-hover:text-white transition-colors" />
              <span className="text-sm font-bold text-gray-800 dark:text-white">{feature.votes + (votes[feature.id] || 0)}</span>
            </Button>
            <div className="flex-1">
              <h4 className="font-medium text-gray-800 dark:text-white text-sm">{feature.title}</h4>
              <span className="text-xs text-gray-500 capitalize">{feature.category}</span>
            </div>
            <Button variant="ghost" size="sm" onClick={() => handleVote(feature.id)} className="p-1.5 hover:bg-indigo-500/10 rounded-lg transition-colors">
              <ThumbsUp className="w-4 h-4 text-indigo-400" />
            </Button>
          </div>
        ))}
      </div>

      {!showForm ? (
        <Button variant="outline" size="sm" onClick={() => setShowForm(true)} className="w-full py-3 border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-indigo-500/50 text-gray-500 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white rounded-xl transition-all font-medium">
          + Submit a New Feature Request
        </Button>
      ) : (
        <motion.form initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} onSubmit={handleSubmit} className="space-y-4 p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-200 dark:border-gray-700">
          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">Category</label>
            <div className="flex flex-wrap gap-2">
              {featureCategories.map((cat) => (
                <Button variant="outline" size="sm" key={cat.id} type="button" onClick={() => setData((prev) => ({ ...prev, category: cat.id }))} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm transition-all ${data.category === cat.id ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'}`}>
                  <span>{cat.icon}</span> {cat.label}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">Feature Title *</label>
            <input type="text" required value={data.title} onChange={(e) => setData((prev) => ({ ...prev, title: e.target.value }))} placeholder="e.g., Offline flashcard mode" className="w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-indigo-500 focus:outline-none" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">Description *</label>
            <textarea required value={data.description} onChange={(e) => setData((prev) => ({ ...prev, description: e.target.value }))} placeholder="Describe the feature you'd like to see..." rows={3} className="w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-indigo-500 focus:outline-none resize-none" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">Use Case</label>
            <textarea value={data.useCase} onChange={(e) => setData((prev) => ({ ...prev, useCase: e.target.value }))} placeholder="When and how would you use this feature?" rows={2} className="w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-indigo-500 focus:outline-none resize-none" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">Email (optional)</label>
            <input type="email" value={data.email} onChange={(e) => setData((prev) => ({ ...prev, email: e.target.value }))} placeholder="your@email.com" className="w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-indigo-500 focus:outline-none" />
          </div>

          {submitError && (
            <p role="alert" className="p-3 rounded-lg bg-red-50 dark:bg-red-900/30 text-sm text-red-600 dark:text-red-400">
              {submitError}
            </p>
          )}

          <div className="flex gap-2">
            <Button variant="outline" size="sm" type="button" onClick={() => setShowForm(false)} className="flex-1 py-2 border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-300 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">Cancel</Button>
            <Button variant="ghost" size="sm" type="submit" disabled={isSubmitting || !data.title.trim() || !data.description.trim()} className="flex-1 flex items-center justify-center gap-2 py-2 bg-yellow-600 hover:bg-yellow-500 disabled:bg-gray-200 disabled:text-gray-600 dark:disabled:bg-gray-700 dark:disabled:text-gray-500 text-white rounded-xl font-medium transition-colors">
              {isSubmitting ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><Send className="w-4 h-4" /> Submit</>}
            </Button>
          </div>
        </motion.form>
      )}
    </div>
  );
}
