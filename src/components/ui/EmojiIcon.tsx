import React from 'react';
import {
  Activity, AlertTriangle, Award, BookOpen, Brain, Briefcase, Calendar, CheckCircle,
  Clock, Coins, Crown, Drama, Flame, Gem, Gift, Globe, GraduationCap, Heart,
  Home, Hourglass, Image, Languages, Leaf, Lightbulb, List, Medal, MessageCircle,
  Monitor, Moon, Music, Newspaper, Palette, PartyPopper, PenLine, Puzzle, Rocket,
  Search, SearchX, ShoppingCart, Sparkles, Star, Sun, Target, Trophy,
  User, Users, Video, Volume2, Zap, XCircle, type LucideIcon,
} from 'lucide-react';

/**
 * Data-driven emoji → icon adapter.
 *
 * Policy: product UI should use lucide icons directly. Only use this helper
 * when an emoji arrives from external/data-driven content (e.g. a badge label
 * or legacy seed data) and cannot be replaced at the source.
 */
const EMOJI_ICONS: Record<string, LucideIcon> = {
  '📚': BookOpen,
  '📖': BookOpen,
  '📕': BookOpen,
  '📝': PenLine,
  '✍️': PenLine,
  '⭐': Star,
  '🌟': Sparkles,
  '✨': Sparkles,
  '🔥': Flame,
  '✅': CheckCircle,
  '✔️': CheckCircle,
  '❌': XCircle,
  '⚠️': AlertTriangle,
  '🎁': Gift,
  '🎯': Target,
  '💡': Lightbulb,
  '🧠': Brain,
  '🏆': Trophy,
  '🥇': Award,
  '📊': Activity,
  '💬': MessageCircle,
  '🗣️': MessageCircle,
  '❤️': Heart,
  '💙': Heart,
  '🔍': Search,
  '🔎': Search,
  '🎵': Music,
  '🎧': Music,
  '🗓️': Calendar,
  '📅': Calendar,
  '⏰': Clock,
  '🚀': Rocket,
  '🛒': ShoppingCart,
  '👤': User,
  '👥': Users,
  '🏠': Home,
  '💰': Coins,
  '🧩': Puzzle,
  '🌍': Globe,
  '🌐': Globe,
  '🖼️': Image,
  '🎬': Video,
  '📹': Video,
  '🗽': Globe,
  '🔤': Languages,
  '📜': BookOpen,
  '🧭': Target,
  '⚡': Zap,
  '⏱️': Clock,
  '⏳': Hourglass,
  '☀️': Sun,
  '🌙': Moon,
  '🎨': Palette,
  '☰': List,
  '🎉': PartyPopper,
  '😵': SearchX,
  '👑': Crown,
  '📰': Newspaper,
  '🔊': Volume2,
  '✏️': PenLine,
  '💻': Monitor,
  '🌿': Leaf,
  '🎭': Drama,
  '🎓': GraduationCap,
  '💼': Briefcase,
  '🥈': Medal,
  '🥉': Medal,
  '💎': Gem,
};

export interface EmojiIconProps {
  /** Emoji string from data; pass a known key to get a lucide icon. */
  emoji?: string | null;
  className?: string;
  size?: number;
  /** Accessible label; defaults to a description derived from the emoji. */
  label?: string;
}

/**
 * Renders a lucide icon for known emoji strings. Unknown values fall back to
 * the original emoji wrapped in an accessible <span role="img">.
 */
const EmojiIcon: React.FC<EmojiIconProps> = ({
  emoji,
  className = '',
  size = 20,
  label,
}) => {
  if (!emoji) return null;

  const Icon = EMOJI_ICONS[emoji.trim()];
  if (Icon) {
    return <Icon aria-hidden={label ? undefined : true} aria-label={label} className={className} size={size} />;
  }

  return (
    <span role="img" aria-label={label ?? `emoji ${emoji}`} className={className} style={{ fontSize: size }}>
      {emoji}
    </span>
  );
};

export default EmojiIcon;
