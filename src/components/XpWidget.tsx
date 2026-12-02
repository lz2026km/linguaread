import { useEffect, useState } from 'react';
import XpLevelBar from './home/XpLevelBar';
import { getTotalXp, getXpProgress } from '../services/gamification/xp';

/**
 * 经验值组件：读取本地经验并在经验变化时实时更新。
 */
export default function XpWidget({ className = '' }: { className?: string }) {
  const [xp, setXp] = useState(() => getTotalXp());

  useEffect(() => {
    const refresh = () => setXp(getTotalXp());
    window.addEventListener('xp-change', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('xp-change', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  const progress = getXpProgress(xp);

  return (
    <div className={className}>
      <XpLevelBar xp={progress.xpInLevel} level={progress.level} xpToNext={progress.xpToNext} />
    </div>
  );
}
