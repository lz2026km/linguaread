import React, { useState } from 'react';
import { Compass } from 'lucide-react';
import TourGuide from './TourGuide';
import Button from '../ui/Button';


interface TourGuideLauncherProps {
  /** 默认是否在首次访问时自动启动 */
  autoStart?: boolean;
}

/**
 * 可在 OnboardingPage（其他 agent 拥有）中直接引入：
 *   import TourGuideLauncher from '../components/guides/TourGuideLauncher';
 *   <TourGuideLauncher />
 * 组件内部复用 TourGuide + tourEngine 的步骤数据，并提供手动重播入口。
 */
const TourGuideLauncher: React.FC<TourGuideLauncherProps> = ({ autoStart = true }) => {
  const [key, setKey] = useState(0);
  const [manual, setManual] = useState(false);

  return (
    <>
      <Button variant="ghost"
        onClick={() => { setManual(true); setKey(k => k + 1); }}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 text-xs hover:bg-indigo-100 dark:hover:bg-indigo-900/50"
      >
        <Compass className="w-3.5 h-3.5" />查看新手引导
      </Button>
      {(manual || autoStart) && (
        <TourGuide
          key={key}
          autoStart={autoStart && !manual}
          onComplete={() => setManual(false)}
          onSkip={() => setManual(false)}
        />
      )}
    </>
  );
};

export default TourGuideLauncher;
