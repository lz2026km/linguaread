import {
  Newspaper, BookOpen, Brain, ClipboardList, Type, MessageCircle, Sparkles,
  GraduationCap, Headphones, BookText, PenLine, UserRound, FileText,
  type LucideIcon,
} from 'lucide-react';

/** Search result category icons — lucide components, never emoji chrome. */
const SEARCH_CATEGORY_ICONS: Record<string, LucideIcon> = {
  article: Newspaper,
  grammar: BookOpen,
  quiz: Brain,
  exam: ClipboardList,
  vocabulary: Type,
  idiom: MessageCircle,
  quote: Sparkles,
  course: GraduationCap,
  listening: Headphones,
  reading: BookText,
  blog: PenLine,
  tutor: UserRound,
};

export const getSearchCategoryIcon = (type: string): LucideIcon =>
  SEARCH_CATEGORY_ICONS[type] ?? FileText;
