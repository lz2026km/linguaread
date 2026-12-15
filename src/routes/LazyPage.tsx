import React, { lazy, Suspense } from 'react';
import { Navigate } from 'react-router-dom';

const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <div className="flex flex-col items-center gap-3">
      <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      <p className="text-sm text-gray-500 dark:text-gray-400">加载中...</p>
    </div>
  </div>
);

export const LazyPage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Suspense fallback={<LoadingFallback />}>{children}</Suspense>
);

/** Canonical-route redirects for consolidated settings pages. */
export const SettingsHelpRedirect: React.FC = () => <Navigate to="/help" replace />;
export const NotificationSettingsRedirect: React.FC = () => <Navigate to="/settings/notifications" replace />;

export const HomePage = lazy(() => import('../pages/HomePage'));
export const LandingPage = lazy(() => import('../pages/LandingPage'));
export const ArticlesListPage = lazy(() => import('../pages/ArticlesListPage'));
export const ArticleReaderPage = lazy(() => import('../pages/ArticleReaderPage'));
export const VocabularyPage = lazy(() => import('../pages/VocabularyPage'));
export const NewWordsPage = lazy(() => import('../pages/NewWordsPage'));
export const GrammarPage = lazy(() => import('../pages/GrammarPage'));
export const QuizPage = lazy(() => import('../pages/QuizPage'));
export const ExercisesPage = lazy(() => import('../pages/ExercisesPage'));
export const PlansPage = lazy(() => import('../pages/PlansPage'));
export const SettingsPage = lazy(() => import('../pages/SettingsPage'));
export const CoursesListPage = lazy(() => import('../pages/CoursesListPage'));
export const CourseDetailPage = lazy(() => import('../pages/CourseDetailPage'));
export const CourseReaderPage = lazy(() => import('../pages/CourseReaderPage'));
export const GuestBookPage = lazy(() => import('../pages/GuestBookPage'));
export const BooksPage = lazy(() => import('../pages/BooksPage'));
export const WordGamePage = lazy(() => import('../pages/WordGamePage'));
export const LearningMethodsPage = lazy(() => import('../pages/LearningMethodsPage'));
export const AIAssistantPage = lazy(() => import('../pages/AIAssistantPage'));
export const VideoLearningPage = lazy(() => import('../pages/VideoLearningPage'));
export const ExamPapersPage = lazy(() => import('../pages/ExamPapersPage'));
export const LeaderboardPage = lazy(() => import('../pages/LeaderboardPage'));
export const StatsPage = lazy(() => import('../pages/StatsPage'));
export const AchievementPage = lazy(() => import('../pages/AchievementPage'));
export const WrongBookPage = lazy(() => import('../pages/WrongBookPage'));
export const ReviewPage = lazy(() => import('../pages/ReviewPage'));
export const DownloadPage = lazy(() => import('../pages/DownloadPage'));
export const ReportPage = lazy(() => import('../pages/ReportPage'));
export const SearchPage = lazy(() => import('../pages/SearchPage'));
export const IdiomsPage = lazy(() => import('../pages/IdiomsPage'));
export const DailyQuotePage = lazy(() => import('../pages/DailyQuotePage'));
export const ExamsPage = lazy(() => import('../pages/ExamsPage'));
export const AnalyticsPage = lazy(() => import('../pages/AnalyticsPage'));
export const ListeningPage = lazy(() => import('../pages/ListeningPage'));
export const ReadingCompPage = lazy(() => import('../pages/ReadingCompPage'));
export const WritingAssistantPage = lazy(() => import('../pages/WritingAssistantPage'));
export const TestPrepPage = lazy(() => import('../pages/TestPrepPage'));
export const SpeakingPracticePage = lazy(() => import('../pages/SpeakingPracticePage'));
export const FlashcardPage = lazy(() => import('../pages/FlashcardPage'));
export const DailyQuestsPage = lazy(() => import('../pages/DailyQuestsPage'));
export const ReadingToolsPage = lazy(() => import('../pages/ReadingToolsPage'));

// ===== Restored pages (v7.1.13-3 recovery) =====
export const ProfilePage = lazy(() => import('../pages/ProfilePage'));
export const LeaguePage = lazy(() => import('../pages/LeaguePage'));
export const CalendarPage = lazy(() => import('../pages/CalendarPage'));
export const ChallengesPage = lazy(() => import('../pages/ChallengesPage'));
export const GoalsPage = lazy(() => import('../pages/GoalsPage'));
export const StoryLibraryPage = lazy(() => import('../pages/StoryLibraryPage'));
export const PronunciationLabPage = lazy(() => import('../pages/PronunciationLabPage'));
export const ConversationPage = lazy(() => import('../pages/ConversationPage'));
export const DailyChallengePage = lazy(() => import('../pages/DailyChallengePage'));
export const AITutorPage = lazy(() => import('../pages/AITutorPage'));
export const ChatPage = lazy(() => import('../pages/ChatPage'));
export const LibraryPage = lazy(() => import('../pages/LibraryPage'));
export const BlogPage = lazy(() => import('../pages/BlogPage'));
export const TutorsPage = lazy(() => import('../pages/TutorsPage'));
export const TutorProfilePage = lazy(() => import('../pages/TutorProfilePage'));
export const HelpPage = lazy(() => import('../pages/HelpPage'));
export const AboutPage = lazy(() => import('../pages/AboutPage'));
export const ContactPage = lazy(() => import('../pages/ContactPage'));
export const FeedbackPage = lazy(() => import('../pages/FeedbackPage'));
export const BugReportPage = lazy(() => import('../pages/BugReportPage'));
export const FeatureRequestPage = lazy(() => import('../pages/FeatureRequestPage'));
export const PricingPage = lazy(() => import('../pages/PricingPage'));
export const SubscriptionPage = lazy(() => import('../pages/SubscriptionPage'));
export const BillingPage = lazy(() => import('../pages/BillingPage'));
export const OnboardingPage = lazy(() => import('../pages/OnboardingPage'));
export const PrivacyPage = lazy(() => import('../pages/PrivacyPage'));
export const TermsPage = lazy(() => import('../pages/TermsPage'));
export const LoginPage = lazy(() => import('../pages/auth/LoginPage'));
export const RegisterPage = lazy(() => import('../pages/auth/RegisterPage'));
export const ForgotPasswordPage = lazy(() => import('../pages/auth/ForgotPasswordPage'));
export const VerifyEmailPage = lazy(() => import('../pages/auth/VerifyEmailPage'));

// ===== Rebuilt pages (v7.1.13-3 recovery) =====
export const ClubsPage = lazy(() => import('../pages/ClubsPage'));
export const LearningPathPage = lazy(() => import('../pages/LearningPathPage'));
export const PodcastsPage = lazy(() => import('../pages/PodcastsPage'));
export const PictureDictionaryPage = lazy(() => import('../pages/PictureDictionaryPage'));
export const CultureExplorerPage = lazy(() => import('../pages/CultureExplorerPage'));
export const TournamentPage = lazy(() => import('../pages/TournamentPage'));
export const ShopPage = lazy(() => import('../pages/ShopPage'));
export const VideoLibraryPage = lazy(() => import('../pages/VideoLibraryPage'));
export const LiveTutorPage = lazy(() => import('../pages/LiveTutorPage'));
export const StudyGroupsPage = lazy(() => import('../pages/StudyGroupsPage'));
export const LiveLessonPage = lazy(() => import('../pages/LiveLessonPage'));
export const WordFamilyPage = lazy(() => import('../pages/WordFamilyPage'));
export const ReferralsPage = lazy(() => import('../pages/ReferralsPage'));
export const WritingLabPage = lazy(() => import('../pages/WritingLabPage'));

// ===== v3.1.8 new pages =====
export const DataManagementPage = lazy(() => import('../pages/DataManagementPage'));
export const SystemStatusPage = lazy(() => import('../pages/SystemStatusPage'));

// ===== v7.1.20 settings sub-pages =====
export const AccountSettingsPage = lazy(() => import('../pages/settings/AccountSettingsPage'));
export const AppearanceSettingsPage = lazy(() => import('../pages/settings/AppearanceSettingsPage'));
export const ConnectedAppsPage = lazy(() => import('../pages/settings/ConnectedAppsPage'));
export const DataSettingsPage = lazy(() => import('../pages/settings/DataSettingsPage'));
export const LanguageSettingsPage = lazy(() => import('../pages/settings/LanguageSettingsPage'));
export const NotificationSettingsPage = lazy(() => import('../pages/settings/NotificationSettingsPage'));

// ===== v7.1.21 new pages =====
export const SearchInsightsPage = lazy(() => import('../components/search/SearchInsightsPage'));
export const PhrasalVerbsPage = lazy(() => import('../pages/PhrasalVerbsPage'));

// ===== Feature workstream routes =====
export const KnowledgeGraphPage = lazy(() => import('../pages/KnowledgeGraphPage'));
export const SavedSearchesPage = lazy(() => import('../pages/SavedSearchesPage'));
export const ExperimentAdminPage = lazy(() => import('../pages/ExperimentAdminPage'));
export const OfflineReaderPage = lazy(() => import('../pages/OfflineReaderPage'));
export const WritingWorkbenchPage = lazy(() => import('../pages/WritingWorkbenchPage'));
export const SpeechLabPage = lazy(() => import('../pages/SpeechLabPage'));
export const ChangelogPage = lazy(() => import('../components/guides/ChangelogPage'));
export const NotificationCenterPage = lazy(() => import('../pages/NotificationCenterPage'));
export const OralPracticePage = lazy(() => import('../pages/OralPracticePage'));
export const AISettingsPage = lazy(() => import('../pages/AISettingsPage'));
export const AIWorkbenchPage = lazy(() => import('../pages/AIWorkbenchPage'));
export const StoryPlayerPage = lazy(() => import('../pages/StoryPlayerPage'));
export const InfrastructurePage = lazy(() => import('../pages/InfrastructurePage'));

// ===== Content workstream C: newly wired data pages =====
export const CollocationsPage = lazy(() => import('../pages/CollocationsPage'));
export const SynonymsPage = lazy(() => import('../pages/SynonymsPage'));

// ===== v7.1.26 notes page (QuickAddFab / dead link fix) =====
export const NotesPage = lazy(() => import('../pages/NotesPage'));

// ===== v7.1.30 practice systems =====
export const VocabularyExplorerPage = lazy(() => import('../pages/VocabularyExplorerPage'));

export default LazyPage;
