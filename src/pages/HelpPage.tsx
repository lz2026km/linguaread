import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

const faqData: FAQItem[] = [
  { id: '1', question: 'How do I start a lesson?', answer: 'Navigate to the Lessons page and select any lesson that interests you. Click "Start Lesson" to begin your learning session.', category: 'Getting Started' },
  { id: '2', question: 'How does the AI tutor work?', answer: 'Our AI tutor uses advanced language models to provide real-time conversation practice. Simply type or speak your responses, and the AI will provide feedback and corrections.', category: 'AI Tutor' },
  { id: '3', question: 'Can I track my progress?', answer: 'Yes! Visit the Calendar page to see your learning streak, completed lessons, and achievements. You can also set goals in the Goals section.', category: 'Progress' },
  { id: '4', question: 'How do I book a live lesson?', answer: 'Go to the Tutors page, browse available tutors, select a time slot that works for you, and complete the booking. You will receive a meeting link via email.', category: 'Live Lessons' },
  { id: '5', question: 'What payment methods do you accept?', answer: 'We accept all major credit cards, PayPal, and Apple Pay. You can manage your payment methods in the Settings page.', category: 'Billing' },
  { id: '6', question: 'Can I cancel my subscription?', answer: 'Yes, you can cancel anytime from Settings > Subscription. Your access will continue until the end of your current billing period.', category: 'Billing' },
  { id: '7', question: 'How do I change my target language?', answer: 'Go to Settings > Language Settings to change your target language. Your progress will be saved and available when you switch back.', category: 'Settings' },
  { id: '8', question: 'Is my data secure?', answer: 'Absolutely. We use industry-standard encryption and never share your personal data with third parties. See our Privacy Policy for details.', category: 'Privacy' },
  { id: '9', question: 'How do I earn XP?', answer: 'You earn XP by completing lessons, maintaining streaks, achieving goals, and participating in conversations with the AI tutor.', category: 'Gamification' },
  { id: '10', question: 'Can I use the app offline?', answer: 'Some lessons are available offline. Download them from the Library page when you have an internet connection.', category: 'Technical' },
  { id: '11', question: 'How do I report a bug?', answer: 'Please use the Contact page to report any issues. Include your device type, browser, and a description of the problem.', category: 'Support' },
  { id: '12', question: 'What is the referral program?', answer: 'Invite friends and earn rewards! Visit the Referrals page to get your unique referral link and track your earnings.', category: 'Referrals' },
];

const categories = [...new Set(faqData.map(f => f.category))];

export default function HelpPage() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredFAQs = faqData.filter(faq => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    const matchesSearch = !searchQuery ||
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-500 bg-clip-text text-transparent">
            {t('help.title', 'Help Center')}
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            {t('help.subtitle', 'Find answers to common questions')}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Search */}
        <div className="mb-6">
          <input
            type="text"
            placeholder={t('help.search', 'Search for help...')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-blue-500 text-lg"
          />
        </div>

        {/* Categories */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeCategory === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            {t('help.all', 'All')}
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeCategory === cat ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQ List */}
        <div className="space-y-3">
          {filteredFAQs.map(faq => (
            <motion.div
              key={faq.id}
              className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden"
            >
              <button
                onClick={() => setExpandedId(expandedId === faq.id ? null : faq.id)}
                className="w-full p-4 text-left flex items-center justify-between"
              >
                <span className="font-medium text-gray-800 dark:text-white">{faq.question}</span>
                <motion.span
                  animate={{ rotate: expandedId === faq.id ? 180 : 0 }}
                  className="text-gray-500 dark:text-gray-400"
                >
                  ▼
                </motion.span>
              </button>

              <AnimatePresence>
                {expandedId === faq.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-4 pb-4"
                  >
                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {filteredFAQs.length === 0 && (
          <div className="text-center py-12 text-gray-500 dark:text-gray-400">
            <p className="text-4xl mb-4">🔍</p>
            <p>{t('help.noResults', 'No results found')}</p>
          </div>
        )}

        {/* Contact Section */}
        <div className="mt-12 p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 text-center">
          <p className="text-lg font-medium text-gray-800 dark:text-white mb-2">
            {t('help.stillNeedHelp', 'Still need help?')}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            {t('help.contactMessage', "Our support team is here to help you.")}
          </p>
          <a
            href="/contact"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-500 transition-colors"
          >
            {t('help.contactUs', 'Contact Us')}
          </a>
        </div>
      </div>
    </div>
  );
}
