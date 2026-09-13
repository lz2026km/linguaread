import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import BackButton from '../components/ui/BackButton';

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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white">
      <div className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <BackButton fallback="/register" iconOnly className="mb-1 -ml-1" />
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-500 bg-clip-text text-transparent">
            {t('privacy.title', 'Privacy Policy')}
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Last updated: January 1, 2024</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6">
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

        <div className="mt-12 p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Questions? <a href="/contact" className="text-blue-600 dark:text-blue-400 hover:underline">Contact us</a>
          </p>
        </div>
      </div>
    </div>
  );
}
