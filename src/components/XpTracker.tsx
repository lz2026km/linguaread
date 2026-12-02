import { useEffect, useState } from 'react';
import LevelUpModal from './gamification/LevelUpModal';
import XpToast from './gamification/XpToast';
import { addNotification, getNotifications } from '../services/notifications';

interface XpChangeDetail {
  level?: number;
  newLevel?: number;
  levelUp?: boolean;
  gained?: number;
  type?: string;
}

/**
 * 全局经验值监听：当经验累积触发升级时，弹出升级庆祝弹窗并生成通知。
 * 挂载于 Layout，任何调用 addXp() 的动作都会触发 xp-change 事件。
 */
export default function XpTracker() {
  const [show, setShow] = useState(false);
  const [level, setLevel] = useState(1);
  const [toast, setToast] = useState({ amount: 0, source: '', show: false });

  useEffect(() => {
    // 首次使用注入欢迎通知
    try {
      if (getNotifications().length === 0) {
        addNotification({
          type: 'info',
          title: '欢迎使用老刘爱英语',
          message: '开始阅读、测试与打卡即可累积经验值，解锁等级与成就。',
          actionUrl: '/articles',
        });
      }
    } catch {
      // 通知服务不可用时忽略
    }

    const handler = (e: Event) => {
      const detail = (e as CustomEvent<XpChangeDetail>).detail;
      if (detail?.gained && detail.gained > 0) {
        setToast({ amount: detail.gained, source: detail.type ?? '', show: true });
      }
      if (detail?.levelUp) {
        const nextLevel = detail.newLevel ?? detail.level ?? 1;
        setLevel(nextLevel);
        setShow(true);
        try {
          addNotification({
            type: 'achievement',
            title: `升级啦！达到等级 ${nextLevel}`,
            message: '继续保持，解锁更多成就与称号。',
          });
        } catch {
          // 通知服务不可用时忽略
        }
      }
    };
    window.addEventListener('xp-change', handler);
    return () => window.removeEventListener('xp-change', handler);
  }, []);

  return (
    <>
      <LevelUpModal show={show} level={level} onClose={() => setShow(false)} />
      <XpToast
        amount={toast.amount}
        source={toast.source}
        show={toast.show}
        onComplete={() => setToast(prev => ({ ...prev, show: false }))}
      />
    </>
  );
}
