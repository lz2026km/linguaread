import { useState, useMemo, useEffect, type SyntheticEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { BadgeCheck, Star, Search, X } from 'lucide-react';
import { mockTutors, filterTutors } from '../data/tutors/mockTutors';
import type { TutorProfile } from '../data/tutors/mockTutors';
import Header from '../components/Header';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';
import TutorSkeleton from '../components/skeletons/TutorSkeleton';
import Button from '../components/ui/Button';
import PageContainer from '../components/ui/PageContainer';

type SortOption = 'rating' | 'price' | 'experience' | 'students';

/**
 * Remote avatar services rate-limit aggressively (HTTP 429). Fall back to a
 * local inline SVG with the tutor's initial so the card never shows a broken
 * image, and lazy-load offscreen avatars to avoid the initial request burst.
 */
function avatarFallback(name: string): string {
  const initial = (name.trim()[0] || '?').toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" rx="40" fill="#e0e7ff"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="30" fill="#4f46e5">${initial}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function handleAvatarError(event: SyntheticEvent<HTMLImageElement>, name: string): void {
  const image = event.currentTarget;
  image.onerror = null;
  image.src = avatarFallback(name);
}

export default function TutorsPage() {
  const { t } = useTranslation();
  const [selectedSpecialization, setSelectedSpecialization] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(50);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<SortOption>('rating');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTutor, setSelectedTutor] = useState<TutorProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 250);
    return () => clearTimeout(timer);
  }, []);

  const allSpecializations = useMemo(() => {
    const specs = new Set<string>();
    mockTutors.forEach(t => t.specializations.forEach(s => specs.add(s)));
    return Array.from(specs).sort();
  }, []);

  const filteredTutors = useMemo(() => {
    let result = filterTutors({
      specialization: selectedSpecialization === 'all' ? undefined : selectedSpecialization,
      minRating: minRating || undefined,
      maxPrice,
    });

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        t =>
          t.name.toLowerCase().includes(q) ||
          t.nationality.toLowerCase().includes(q) ||
          t.bio.toLowerCase().includes(q)
      );
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case 'rating': return b.rating - a.rating;
        case 'price': return a.hourlyRate - b.hourlyRate;
        case 'experience': return b.experience - a.experience;
        case 'students': return b.totalStudents - a.totalStudents;
        default: return 0;
      }
    });

    return result;
  }, [selectedSpecialization, maxPrice, minRating, sortBy, searchQuery]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white">
      <Header title={t('tutors.pageTitle', '导师列表')} />
      <PageContainer width="wide">
      {/* Header */}
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-700 pb-4">
        <div className="max-w-5xl xl:max-w-6xl 2xl:max-w-[1600px] mx-auto px-4 lg:px-6 xl:px-8 py-4">
          <PageHeader
            title={t('tutors.title', 'Browse Tutors')}
            subtitle={t('tutors.subtitle', 'Find the perfect tutor for your learning journey')}
            icon={<BadgeCheck className="w-5 h-5" />}
          />
        </div>
      </div>

      <div className="max-w-5xl xl:max-w-6xl 2xl:max-w-[1600px] mx-auto px-4 lg:px-6 xl:px-8 pt-6 pb-24">        {/* Filters */}
        <div className="mb-6 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder={t('tutors.search', 'Search tutors...')}
              aria-label={t('tutors.search', 'Search tutors')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-control text-gray-800 dark:text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500"
            />
            <select
              aria-label={t('tutors.sortBy', 'Sort tutors')}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-control text-gray-800 dark:text-white focus:outline-none focus:border-indigo-500"
            >
              <option value="rating">{t('tutors.sort.rating', 'Top Rated')}</option>
              <option value="price">{t('tutors.sort.price', 'Lowest Price')}</option>
              <option value="experience">{t('tutors.sort.experience', 'Most Experienced')}</option>
              <option value="students">{t('tutors.sort.students', 'Most Popular')}</option>
            </select>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button variant="ghost"
              onClick={() => setSelectedSpecialization('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                selectedSpecialization === 'all'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-50 dark:bg-gray-800/50 text-gray-600 dark:text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {t('tutors.all', 'All')}
            </Button>
            {allSpecializations.slice(0, 10).map(spec => (
              <Button variant="ghost"
                key={spec}
                onClick={() => setSelectedSpecialization(spec)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  selectedSpecialization === spec
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-50 dark:bg-gray-800/50 text-gray-600 dark:text-text-muted hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {spec}
              </Button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <div className="flex-1">
              <label className="text-xs text-text-muted mb-1 block">
                {t('tutors.maxPrice', 'Max Price')}: ${maxPrice}/hr
              </label>
              <input
                type="range"
                min="5"
                max="50"
                aria-label={t('tutors.maxPrice', 'Max Price')}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full"
              />
            </div>
            <div className="flex-1">
              <label className="text-xs text-text-muted mb-1 block">
                {t('tutors.minRating', 'Min Rating')}: {minRating || 'Any'}
              </label>
              <input
                type="range"
                min="0"
                max="5"
                step="0.5"
                aria-label={t('tutors.minRating', 'Min Rating')}
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
                className="w-full"
              />
            </div>
          </div>
        </div>

        {/* Results count */}
        <p role="note" className="mb-3 rounded-lg bg-amber-50 dark:bg-amber-900/20 px-3 py-1.5 text-xs text-amber-700 dark:text-amber-300">
          {t('tutors.demoNotice', '演示数据：导师资料来自内置示例（mockTutors），预约仅在本地保存，不会产生真实订单。')}
        </p>
        <p className="text-sm text-text-muted mb-4">
          {filteredTutors.length} {t('tutors.results', 'tutors found')}
        </p>

        {/* Tutor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 xl:gap-6">
          {filteredTutors.map((tutor) => (
            <motion.div
              key={tutor.id}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedTutor(tutor)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedTutor(tutor); } }}
              className="p-4 bg-white dark:bg-gray-800 rounded-card shadow-e1 border border-gray-200 dark:border-gray-700 cursor-pointer hover:border-indigo-500/50 hover:shadow-md transition-all"
            >
              <div className="flex items-start gap-3">
                <div className="relative">
                  <img
                    src={tutor.avatar}
                    alt={tutor.name}
                    loading="lazy"
                    decoding="async"
                    onError={(event) => handleAvatarError(event, tutor.name)}
                    className="w-14 h-14 rounded-full bg-gray-50 dark:bg-gray-800/50"
                  />
                  {tutor.verified && (
                    <BadgeCheck className="absolute -bottom-1 -right-1 w-4 h-4 text-blue-500 bg-white dark:bg-gray-800 rounded-full" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-gray-800 dark:text-white truncate">{tutor.name}</h3>
                    {tutor.featured && (
                      <span className="text-xs bg-yellow-500/20 text-yellow-400 px-1.5 py-0.5 rounded inline-flex">
                        <Star className="w-3 h-3 fill-current" />
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-text-muted">{tutor.nationality}</p>
                </div>

                <div className="text-right">
                  <div className="text-lg font-bold text-emerald-400">${tutor.hourlyRate}</div>
                  <div className="text-2xs text-text-muted">/hour</div>
                </div>
              </div>

              <p className="mt-3 text-xs text-text-muted line-clamp-2">{tutor.bio}</p>

              <div className="mt-3 flex flex-wrap gap-1">
                {tutor.specializations.slice(0, 3).map(spec => (
                  <span
                    key={spec}
                    className="px-2 py-0.5 bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300 rounded text-2xs"
                  >
                    {spec}
                  </span>
                ))}
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-text-muted">
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-yellow-400 fill-current" />
                  <span>{tutor.rating}</span>
                  <span>({tutor.reviewCount})</span>
                </div>
                <div className="flex items-center gap-3">
                  <span>{tutor.experience}yr exp</span>
                  <span>{tutor.totalStudents} students</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {loading ? <TutorSkeleton /> : filteredTutors.length === 0 && (
          <EmptyState
            icon={<Search className="w-12 h-12" />}
            title={t('tutors.noResults', 'No tutors match your filters')}
            description={t('tutors.noResultsDesc', 'Adjust your filters to see more tutors')}
            action={{ label: t('tutors.reset', 'Reset filters'), onClick: () => { setSearchQuery(''); setSelectedSpecialization('all'); setMaxPrice(50); setMinRating(0); } }}
          />
        )}
      </div>

      {/* Tutor Detail Modal */}
      <AnimatePresence>
        {selectedTutor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
            onClick={() => setSelectedTutor(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-white dark:bg-gray-800 rounded-card p-6 max-h-[80vh] overflow-y-auto"
            >
              <div className="flex items-start gap-4 mb-4">
                <img
                  src={selectedTutor.avatar}
                  alt={selectedTutor.name}
                  decoding="async"
                  onError={(event) => handleAvatarError(event, selectedTutor.name)}
                  className="w-20 h-20 rounded-full bg-gray-50 dark:bg-gray-800/50"
                />
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-gray-800 dark:text-white">{selectedTutor.name}</h2>
                  <p className="text-text-muted">{selectedTutor.nationality}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-yellow-400 inline-flex items-center gap-1"><Star className="w-4 h-4 fill-current" />{selectedTutor.rating}</span>
                    <span className="text-text-muted">({selectedTutor.reviewCount} reviews)</span>
                  </div>
                </div>
                <Button variant="ghost"
                  onClick={() => setSelectedTutor(null)}
                  className="text-text-muted hover:text-gray-900 dark:hover:text-white"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <p className="text-sm text-gray-600 dark:text-text-muted mb-4">{selectedTutor.bio}</p>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                  <div className="text-xs text-text-muted">{t('tutors.experienceLabel', 'Experience')}</div>
                  <div className="font-semibold">{t('tutors.years', { count: selectedTutor.experience, defaultValue: '{{count}} years' })}</div>
                </div>
                <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                  <div className="text-xs text-text-muted">{t('tutors.studentsLabel', 'Students')}</div>
                  <div className="font-semibold">{selectedTutor.totalStudents}</div>
                </div>
                <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                  <div className="text-xs text-text-muted">{t('tutors.lessonsLabel', 'Lessons')}</div>
                  <div className="font-semibold">{selectedTutor.totalLessons}</div>
                </div>
                <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                  <div className="text-xs text-text-muted">{t('tutors.responseTimeLabel', 'Response Time')}</div>
                  <div className="font-semibold">{selectedTutor.responseTime}</div>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-600 dark:text-text-muted mb-2">{t('tutors.specializations', 'Specializations')}</h4>
                <div className="flex flex-wrap gap-1">
                  {selectedTutor.specializations.map(spec => (
                    <span key={spec} className="px-2 py-1 bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300 rounded text-xs">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-600 dark:text-text-muted mb-2">{t('tutors.certifications', 'Certifications')}</h4>
                <div className="flex flex-wrap gap-1">
                  {selectedTutor.certifications.map(cert => (
                    <span key={cert} className="px-2 py-1 bg-emerald-500/10 text-emerald-300 rounded text-xs">
                      {cert}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <Link
                  to={`/tutors/${selectedTutor.id}`}
                  onClick={() => setSelectedTutor(null)}
                  className="flex-1 py-3 bg-indigo-600 text-white rounded-control text-center font-medium hover:bg-indigo-500 transition-colors"
                >
                  {t('tutors.viewProfile', 'View Profile')}
                </Link>
                <Link
                  to={`/tutors/${selectedTutor.id}`}
                  onClick={() => setSelectedTutor(null)}
                  className="flex-1 py-3 bg-emerald-600 text-white rounded-control text-center font-medium hover:bg-emerald-500 transition-colors"
                >
                  {t('tutors.bookNow', 'Book Now')} - ${selectedTutor.hourlyRate}/hr
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    
      </PageContainer>
    </div>
  );
}
