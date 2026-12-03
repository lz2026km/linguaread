import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Globe2, Brain, Users, BarChart3, MessageCircle } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';

const team = [
  { name: 'Sarah Chen', role: 'CEO & Founder', avatar: '👩‍💼' },
  { name: 'Marcus Johnson', role: 'CTO', avatar: '👨‍💻' },
  { name: 'Yuki Tanaka', role: 'Head of Education', avatar: '👩‍🏫' },
  { name: 'David Park', role: 'Lead Designer', avatar: '👨‍🎨' },
  { name: 'Emma Wilson', role: 'AI Research Lead', avatar: '👩‍🔬' },
  { name: 'Carlos Rodriguez', role: 'Community Manager', avatar: '👨‍💻' },
];

const values = [
  { icon: Globe2, title: 'Global Access', description: 'Making quality language education available to everyone, everywhere.' },
  { icon: Brain, title: 'AI-Powered', description: 'Leveraging cutting-edge AI for personalized learning experiences.' },
  { icon: Users, title: 'Community', description: 'Building a supportive community of learners and educators.' },
  { icon: BarChart3, title: 'Evidence-Based', description: 'Using proven methods backed by language acquisition research.' },
];

const stats = [
  { value: '2M+', label: 'Active Learners' },
  { value: '50+', label: 'Countries' },
  { value: '100+', label: 'Expert Tutors' },
  { value: '4.9', label: 'App Rating' },
];

export default function AboutPage() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white">
      <Header showBack title={t('about.pageTitle', '关于我们')} />

      <PageContainer width="default" className="py-6 space-y-12">
        <PageHeader
          title={t('about.pageTitle', '关于我们')}
          subtitle={t('about.pageSubtitle', '了解我们的使命与团队')}
          icon={<MessageCircle />}
        />
        {/* Hero */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-12"
        >
          <MessageCircle className="w-14 h-14 mx-auto mb-6 text-indigo-500 dark:text-indigo-400" aria-hidden="true" />
          <h2 className="text-3xl font-bold mb-4">
            {t('about.heroTitle', 'Learn Languages Naturally')}
          </h2>
          <p className="text-gray-500 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            {t('about.heroDescription', 'LinguaRead combines AI-powered tutoring, live lessons with expert teachers, and a vibrant learning community to help you achieve fluency faster.')}
          </p>
        </motion.section>

        {/* Stats */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((stat, i) => (
            <div key={i} className="p-6 bg-white dark:bg-gray-800 rounded-card shadow-sm border border-gray-200 dark:border-gray-700 text-center transition-shadow hover:shadow-md">
              <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-500 dark:text-gray-300">{stat.label}</div>
            </div>
          ))}
        </motion.section>

        {/* Mission */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-8 bg-white dark:bg-gray-800 rounded-card shadow-sm border border-gray-200 dark:border-gray-700 transition-shadow hover:shadow-md"
        >
          <h2 className="text-2xl font-bold mb-4">{t('about.mission', 'Our Mission')}</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            {t('about.missionText', 'We believe that language learning should be accessible, engaging, and effective for everyone. Our mission is to break down language barriers and connect people across cultures through innovative technology and expert instruction.')}
          </p>
        </motion.section>

        {/* Values */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold mb-6">{t('about.values', 'Our Values')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {values.map((value, i) => (
              <div key={i} className="p-6 bg-white dark:bg-gray-800 rounded-card shadow-sm border border-gray-200 dark:border-gray-700 transition-colors hover:border-indigo-300 dark:hover:border-indigo-600">
                <value.icon className="w-8 h-8 mb-3 text-indigo-500 dark:text-indigo-400" aria-hidden="true" />
                <h3 className="font-semibold text-gray-800 dark:text-white mb-2">{value.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-300">{value.description}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Team */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold mb-6">{t('about.team', 'Our Team')}</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
            {team.map((member, i) => (
              <div key={i} className="p-4 bg-white dark:bg-gray-800 rounded-card shadow-sm border border-gray-200 dark:border-gray-700 text-center transition-shadow hover:shadow-md">
                <div className="text-4xl mb-3">{member.avatar}</div>
                <h3 className="font-medium text-gray-800 dark:text-white">{member.name}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-300">{member.role}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* CTA */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center py-12"
        >
          <h2 className="text-2xl font-bold mb-4">{t('about.cta', 'Ready to Start Learning?')}</h2>
          <Link
            to="/register"
            className="inline-block px-8 py-4 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-sm"
          >
            {t('about.getStarted', 'Get Started Free')}
          </Link>
        </motion.section>
      </PageContainer>
    </div>
  );
}
