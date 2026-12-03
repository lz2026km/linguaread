import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Shield } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';

const sections = [
  { title: 'Privacy Policy', content: 'At LinguaRead, we take your privacy seriously. This policy describes how we collect, use, and protect your personal information.' },
  { title: '1. Information We Collect', content: 'We collect information you provide directly, such as account details, learning progress, and communications. We also collect usage data, device information, and cookies to improve our service.' },
  { title: '2. How We Use Your Information', content: 'We use your information to provide and improve our services, personalize your learning experience, communicate with you, and ensure the security of our platform.' },
  { title: '3. AI and Data Processing', content: 'Your conversations with our AI tutor may be processed to improve our language models. We do not sell this data to third parties. All AI processing is done with appropriate safeguards.' },
  { title: '4. Data Sharing', content: 'We do not sell your personal information. We may share data with service providers who assist in operating our platform, and as required by law.' },
  { title: '5. Data Security', content: 'We implement industry-standard security measures including encryption, access controls, and regular security audits to protect your data.' },
  { title: '6. Your Rights', content: 'You have the right to access, correct, delete, or export your data. You can manage most settings through the app, or contact us for assistance.' },
  { title: '7. Cookies', content: 'We use cookies and similar technologies to maintain your session, remember preferences, and analyze usage patterns. You can control cookie settings in your browser.' },
  { title: '8. Children\'s Privacy', content: 'LinguaRead is not intended for children under 13. We do not knowingly collect information from children under 13.' },
  { title: '9. Changes to This Policy', content: 'We may update this policy periodically. We will notify you of significant changes through the service or via email.' },
  { title: '10. Contact Us', content: 'For privacy-related questions, contact us at privacy@linguaread.com.' },
];

export default function PrivacyPage() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white pt-20">
      <Header showBack title={t('privacy.pageTitle', '隐私政策')} />

      <PageContainer width="narrow" className="2xl:max-w-4xl">
        <PageHeader
          title={t('privacy.title', 'Privacy Policy')}
          subtitle={t('privacy.subtitle', '我们如何收集、使用与保护你的信息')}
          icon={<Shield className="w-5 h-5" />}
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
            {t('privacy.questions', 'Questions?')} <Link to="/contact" className="text-indigo-600 dark:text-indigo-400 hover:underline">{t('privacy.contact', 'Contact us')}</Link>
          </p>
        </div>
      </PageContainer>
    </div>
  );
}
