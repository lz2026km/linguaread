export function generateColorFromString(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = Math.abs(hash) % 360;
  return `hsl(${hue}, 65%, 55%)`;
}

export function hexToRgba(hex: string, alpha: number = 1): string {
  const h = hex.replace('#', '');
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function getContrastColor(bgColor: string): string {
  const hex = bgColor.replace('#', '');
  if (hex.length < 6) return '#000000';

  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? '#000000' : '#FFFFFF';
}

export function getLevelColor(level: string): string {
  const colors: Record<string, string> = {
    elementary: '#10b981',
    junior: '#3b82f6',
    senior: '#8b5cf6',
    university: '#f59e0b',
  };
  return colors[level] || '#6b7280';
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    literature: '#8b5cf6',
    news: '#3b82f6',
    science: '#10b981',
    essay: '#f59e0b',
    technology: '#06b6d4',
    environment: '#22c55e',
    culture: '#ec4899',
    education: '#3b82f6',
    economy: '#f97316',
    society: '#6366f1',
    history: '#a855f7',
    health: '#ef4444',
  };
  return colors[category] || '#6b7280';
}
