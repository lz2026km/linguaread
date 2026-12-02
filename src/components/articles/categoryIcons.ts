import {
  BookOpen, Newspaper, FlaskConical, PenLine, Laptop, Globe2, Drama,
  GraduationCap, Coins, Users, ScrollText, HeartPulse, FileText,
  type LucideIcon,
} from 'lucide-react';

/** Lucide icons for article categories — replaces emoji-as-chrome. */
const CATEGORY_ICONS: Record<string, LucideIcon> = {
  literature: BookOpen,
  news: Newspaper,
  science: FlaskConical,
  essay: PenLine,
  technology: Laptop,
  environment: Globe2,
  culture: Drama,
  education: GraduationCap,
  economy: Coins,
  society: Users,
  history: ScrollText,
  health: HeartPulse,
};

export const getCategoryIcon = (category: string): LucideIcon =>
  CATEGORY_ICONS[category] ?? FileText;
