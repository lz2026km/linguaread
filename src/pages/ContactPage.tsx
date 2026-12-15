import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { CheckCircle2, Mail, MessageCircle, Smartphone, Twitter, Facebook, Instagram, Linkedin } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import { safeGet, safeSet } from '../utils/storage';
import { useToast } from '../components/ui/useToast';

const MESSAGES_KEY = 'linguaread_contact_messages';

const socialLinks = [
  { id: 'twitter', label: 'Twitter', href: 'https://twitter.com/linguaread', icon: Twitter, className: 'text-sky-500' },
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/linguaread', icon: Facebook, className: 'text-indigo-600' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/linguaread', icon: Instagram, className: 'text-pink-500' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/linguaread', icon: Linkedin, className: 'text-indigo-700' },
];

interface FormData {
  name: string;
  email: string;
  subject: string;
  category: string;
  message: string;
}

const categories = [
  'General Inquiry',
  'Technical Support',
  'Billing Issue',
  'Feature Request',
  'Bug Report',
  'Partnership',
];

export default function ContactPage() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    category: 'General Inquiry',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    if (!form.name.trim()) newErrors.name = t('contact.errorName', 'Name is required');
    if (!form.email.trim()) newErrors.email = t('contact.errorEmail', 'Email is required');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = t('contact.errorEmailInvalid', 'Invalid email');
    if (!form.subject.trim()) newErrors.subject = t('contact.errorSubject', 'Subject is required');
    if (!form.message.trim()) newErrors.message = t('contact.errorMessage', 'Message is required');
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      const messages = safeGet<Array<FormData & { id: string; sentAt: string }>>(MESSAGES_KEY, []);
      messages.push({ ...form, id: `msg-${Date.now()}`, sentAt: new Date().toISOString() });
      if (!safeSet(MESSAGES_KEY, messages)) throw new Error('Storage unavailable');
      setSubmitted(true);
      toast({ description: t('contact.submitSuccess', 'Message saved. We will be in touch!'), variant: 'success' });
    } catch {
      toast({ description: t('contact.submitError', 'Could not send your message. Please try again.'), variant: 'error' });
    }
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center text-gray-800 dark:text-white">
        <Header showBack title={t('contact.title', '联系我们')} />
        <PageContainer width="narrow">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center p-8 bg-white dark:bg-gray-800 rounded-card border border-gray-200 dark:border-gray-700 max-w-md shadow-sm transition-shadow hover:shadow-md"
            role="status"
            aria-live="polite"
          >
            <CheckCircle2 className="w-16 h-16 mx-auto mb-4 text-emerald-500" />
            <h2 className="text-2xl font-bold mb-2">{t('contact.success', 'Message Sent!')}</h2>
            <p className="text-gray-500 dark:text-gray-300 mb-6">
              {t('contact.successMessage', "We'll get back to you within 24 hours.")}
            </p>
            <Button variant="ghost"
              onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', category: 'General Inquiry', message: '' }); }}
            >
              {t('contact.sendAnother', 'Send Another Message')}
            </Button>
          </motion.div>
        </PageContainer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white">
      <Header showBack title={t('contact.title', '联系我们')} />

      <PageContainer width="wide">
        <PageHeader title={t('contact.heading', '联系我们')} subtitle={t('contact.subtitle', '有任何问题都欢迎留言')} icon={<Mail />} />
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-3 gap-6">
          {/* Contact Info */}
          <div className="space-y-4">
            <div className="p-4 bg-white dark:bg-gray-800 rounded-card border border-gray-200 dark:border-gray-700 shadow-sm transition-shadow hover:shadow-md">
              <Mail className="w-6 h-6 mb-2 text-indigo-500" />
              <h3 className="font-medium text-gray-800 dark:text-white mb-1">{t('contact.email', 'Email')}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-300">support@linguaread.com</p>
            </div>

            <div className="p-4 bg-white dark:bg-gray-800 rounded-card border border-gray-200 dark:border-gray-700 shadow-sm transition-shadow hover:shadow-md">
              <MessageCircle className="w-6 h-6 mb-2 text-indigo-500" />
              <h3 className="font-medium text-gray-800 dark:text-white mb-1">{t('contact.chat', 'Live Chat')}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-300">{t('contact.available', 'Available 24/7')}</p>
            </div>

            <div className="p-4 bg-white dark:bg-gray-800 rounded-card border border-gray-200 dark:border-gray-700 shadow-sm transition-shadow hover:shadow-md">
              <Smartphone className="w-6 h-6 mb-2 text-indigo-500" />
              <h3 className="font-medium text-gray-800 dark:text-white mb-1">{t('contact.social', 'Social Media')}</h3>
              <div className="flex gap-3 mt-2">
                {socialLinks.map(({ id, label, href, icon: Icon, className }) => (
                  <a
                    key={id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex items-center justify-center p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <Icon className={`w-5 h-5 ${className}`} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="p-6 bg-white dark:bg-gray-800 rounded-card border border-gray-200 dark:border-gray-700 space-y-4 transition-shadow hover:shadow-md">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-500 dark:text-gray-300 mb-1 block">{t('contact.name', 'Name')} *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className={`w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900/50 border rounded-xl text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-indigo-500 ${
                      errors.name ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                    }`}
                    placeholder={t('contact.namePlaceholder', 'Your name')}
                  />
                  {errors.name && <p className="text-xs text-red-500 dark:text-red-400 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="text-sm text-gray-500 dark:text-gray-300 mb-1 block">{t('contact.email', 'Email')} *</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className={`w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900/50 border rounded-xl text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-indigo-500 ${
                      errors.email ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                    }`}
                    placeholder={t('contact.emailPlaceholder', 'your@email.com')}
                  />
                  {errors.email && <p className="text-xs text-red-500 dark:text-red-400 mt-1">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-500 dark:text-gray-300 mb-1 block">{t('contact.subject', 'Subject')} *</label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    className={`w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900/50 border rounded-xl text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-indigo-500 ${
                      errors.subject ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                    }`}
                    placeholder={t('contact.subjectPlaceholder', 'How can we help?')}
                  />
                  {errors.subject && <p className="text-xs text-red-500 dark:text-red-400 mt-1">{errors.subject}</p>}
                </div>

                <div>
                  <label className="text-sm text-gray-500 dark:text-gray-300 mb-1 block">{t('contact.category', 'Category')}</label>
                  <select
                    value={form.category}
                    onChange={(e) => handleChange('category', e.target.value)}
                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-800 dark:text-white focus:outline-none focus:border-indigo-500"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-sm text-gray-500 dark:text-gray-300 mb-1 block">{t('contact.message', 'Message')} *</label>
                <textarea
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  rows={5}
                  className={`w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900/50 border rounded-xl text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-indigo-500 resize-none ${
                    errors.message ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                  }`}
                  placeholder={t('contact.messagePlaceholder', 'Tell us more...')}
                />
                {errors.message && <p className="text-xs text-red-500 dark:text-red-400 mt-1">{errors.message}</p>}
              </div>

              <Button variant="ghost" type="submit" size="lg" fullWidth>
                {t('contact.send', 'Send Message')}
              </Button>
            </form>
          </div>
        </div>
      </PageContainer>
    </div>
  );
}
