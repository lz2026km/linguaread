import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { CircleHelp, ChevronDown, SearchX } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';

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
      <Header showBack title={t('help.pageTitle', '帮助中心')} />

      <PageContainer className="xl:max-w-6xl 2xl:max-w-[1600px]" width="default">
        <PageHeader title={t('help.heading', '帮助中心')} subtitle={t('help.subtitle', '查找常见问题与解答')} icon={<CircleHelp />} />
        {/* Search */}
        <div className="mb-6">
          <input
            type="text"
            aria-label={t('help.search', '搜索帮助')}
            placeholder={t('help.searchPlaceholder', 'Search for help...')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-indigo-500 text-lg"
          />
        </div>

        {/* Categories */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          <Button onClick={() => setActiveCategory('all')} variant={activeCategory === 'all' ? 'primary' : 'secondary'} size="sm" className="!rounded-full !h-auto !py-2 !px-4 whitespace-nowrap">
            {t('help.all', 'All')}
          </Button>
          {categories.map(cat => (
            <Button key={cat} onClick={() => setActiveCategory(cat)} variant={activeCategory === cat ? 'primary' : 'secondary'} size="sm" className="!rounded-full !h-auto !py-2 !px-4 whitespace-nowrap">
              {t('help.category.' + cat, cat)}
            </Button>
          ))}
        </div>

        {/* FAQ List */}
        <div className="space-y-3">
          {filteredFAQs.map(faq => (
            <motion.div
              key={faq.id}
              className="bg-white dark:bg-gray-800 rounded-card shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden transition-shadow hover:shadow-md"
            >
              <Button
                onClick={() => setExpandedId(expandedId === faq.id ? null : faq.id)}
                variant="ghost"
                className="!w-full !h-auto !p-4 !rounded-none !text-left flex items-center justify-between"
                aria-expanded={expandedId === faq.id}
              >
                <span className="font-medium text-gray-800 dark:text-white">{faq.question}</span>
                <motion.span
                  animate={{ rotate: expandedId === faq.id ? 180 : 0 }}
                  className="text-gray-500 dark:text-gray-300"
                >
                  <ChevronDown className="w-4 h-4" />
                </motion.span>
              </Button>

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
          <EmptyState icon={<SearchX />} title={t('help.noResults', 'No results found')} description={t('help.noResultsHint', '试试其他关键词或分类')} />
        )}

        {/* Contact Section */}
        <div className="mt-12 p-6 bg-white dark:bg-gray-800 rounded-card border border-gray-200 dark:border-gray-700 text-center transition-shadow hover:shadow-md">
          <p className="text-lg font-medium text-gray-800 dark:text-white mb-2">
            {t('help.stillNeedHelp', 'Still need help?')}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-300 mb-4">
            {t('help.contactMessage', "Our support team is here to help you.")}
          </p>
          <Link
            to="/contact"
            className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-500 transition-colors"
          >
            {t('help.contactUs', 'Contact Us')}
          </Link>
        </div>
      </PageContainer>
    </div>
  );
}
