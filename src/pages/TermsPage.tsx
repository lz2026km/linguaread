import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FileText } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';

const sections = [
  { title: 'Terms of Service', content: 'Welcome to LinguaRead. By using our service, you agree to these terms. Please read them carefully.' },
  { title: '1. Acceptance of Terms', content: 'By accessing or using LinguaRead, you agree to be bound by these Terms of Service. If you do not agree, do not use the service.' },
  { title: '2. Description of Service', content: 'LinguaRead provides language learning tools including AI-powered tutoring, live lessons with tutors, and learning materials. We reserve the right to modify or discontinue the service at any time.' },
  { title: '3. User Accounts', content: 'You must be at least 13 years old to create an account. You are responsible for maintaining the security of your account and for all activities that occur under it.' },
  { title: '4. Subscriptions and Billing', content: 'Some features require a paid subscription. Subscriptions renew automatically unless cancelled at least 24 hours before the end of the current period.' },
  { title: '5. Content and Intellectual Property', content: 'All content on LinguaRead, including lessons, AI responses, and materials, is owned by us or our licensors and is protected by copyright and other intellectual property laws.' },
  { title: '6. User Conduct', content: 'You agree not to misuse the service, interfere with its operation, or attempt to access it using unauthorized methods. You will not use the service for any illegal purpose.' },
  { title: '7. Limitation of Liability', content: 'LinguaRead is provided "as is" without warranties. We are not liable for any damages arising from your use of the service.' },
  { title: '8. Changes to Terms', content: 'We may update these terms from time to time. We will notify you of significant changes via email or through the service.' },
  { title: '9. Contact', content: 'For questions about these terms, please contact us at legal@linguaread.com.' },
];

export default function TermsPage() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white pt-20">
      <Header showBack title={t('terms.pageTitle', '服务条款')} />

      <PageContainer width="narrow" className="2xl:max-w-4xl">
        <PageHeader
          title={t('terms.title', 'Terms of Service')}
          subtitle={t('terms.subtitle', '使用本服务前请仔细阅读以下条款')}
          icon={<FileText className="w-5 h-5" />}
        />
        <div className="space-y-8">
          {sections.map((section, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">{section.title}</h2>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{section.content}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 p-4 bg-white dark:bg-gray-800 rounded-card shadow-sm border border-gray-200 dark:border-gray-700 text-center transition-shadow hover:shadow-md">
          <p className="text-sm text-gray-500 dark:text-gray-300">
            {t('terms.questions', 'Questions?')} <Link to="/contact" className="text-indigo-600 dark:text-indigo-400 hover:underline">{t('terms.contact', 'Contact us')}</Link>
          </p>
        </div>
      </PageContainer>
    </div>
  );
}
