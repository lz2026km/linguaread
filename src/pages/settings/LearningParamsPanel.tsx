/**
 * 设置页「学习参数」概览面板：展示当前真正生效的阅读/朗读/复习参数，
 * 并提供一次性的「恢复默认值」操作。所有文案均为中文，控件可键盘操作。
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GraduationCap, RotateCcw, Settings2 } from 'lucide-react';
import Button from '../../components/ui/Button';
import { useApp } from '../../context/useApp';
import {
  getEffectiveParameters,
  PARAMS_RESET_EVENT,
  PARAMETER_GROUPS,
  resetAllParameters,
  type EffectiveParameter,
} from './learningParams';

const LearningParamsPanel: React.FC = () => {
  const { darkMode } = useApp();
  const [rows, setRows] = useState<EffectiveParameter[]>(() => getEffectiveParameters());
  const [confirming, setConfirming] = useState(false);
  const [status, setStatus] = useState('');
  const confirmRef = useRef<HTMLButtonElement>(null);

  const refresh = useCallback(() => setRows(getEffectiveParameters()), []);

  useEffect(() => {
    window.addEventListener('storage', refresh);
    window.addEventListener(PARAMS_RESET_EVENT, refresh);
    return () => {
      window.removeEventListener('storage', refresh);
      window.removeEventListener(PARAMS_RESET_EVENT, refresh);
    };
  }, [refresh]);

  useEffect(() => {
    if (confirming) confirmRef.current?.focus();
  }, [confirming]);

  const grouped = useMemo(
    () =>
      PARAMETER_GROUPS.map((group) => ({
        group,
        items: rows.filter((row) => row.group === group),
      })).filter((section) => section.items.length > 0),
    [rows]
  );

  const customizedCount = rows.filter((row) => row.customized).length;

  const handleReset = () => {
    resetAllParameters();
    setConfirming(false);
    refresh();
    setStatus('已恢复全部参数为推荐默认值，重新打开阅读器或复习页后生效。');
  };

  return (
    <section
      aria-labelledby="learning-params-title"
      className={`rounded-2xl p-4 sm:p-6 shadow-sm border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-surface border-gray-100'}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <Settings2 className={`w-5 h-5 ${darkMode ? 'text-violet-400' : 'text-indigo-600'}`} aria-hidden="true" />
          <div>
            <h3 id="learning-params-title" className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              学习参数
            </h3>
            <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              当前生效值来自你已保存的设置；未设置的项目自动采用推荐默认值（共 {rows.length} 项，已自定义 {customizedCount} 项）。
            </p>
          </div>
        </div>
        {!confirming && (
          <Button
            variant="soft"
            size="sm"
            icon={<RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />}
            onClick={() => {
              setStatus('');
              setConfirming(true);
            }}
            aria-label="恢复全部学习参数为推荐默认值"
          >
            恢复默认值
          </Button>
        )}
      </div>

      {confirming && (
        <div
          className={`mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl px-3 py-2.5 border ${
            darkMode ? 'bg-violet-900/20 border-violet-700' : 'bg-violet-50 border-violet-200'
          }`}
        >
          <p className={`text-sm ${darkMode ? 'text-violet-100' : 'text-violet-900'}`}>
            确定将所有阅读、朗读与复习参数恢复为推荐默认值？已保存的卡片、收藏与历史不会被删除。
          </p>
          <div className="flex items-center gap-2">
            <Button ref={confirmRef} variant="primary" size="sm" onClick={handleReset}>
              确认恢复
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setConfirming(false)}>
              取消
            </Button>
          </div>
        </div>
      )}

      {status && (
        <p role="status" aria-live="polite" className={`mt-3 text-sm ${darkMode ? 'text-violet-300' : 'text-violet-700'}`}>
          {status}
        </p>
      )}

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {grouped.map(({ group, items }) => (
          <div key={group} className={`rounded-xl border px-3 py-3 ${darkMode ? 'bg-gray-700/40 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
            <h4 className={`mb-2 flex items-center gap-1.5 text-sm font-semibold ${darkMode ? 'text-violet-300' : 'text-indigo-700'}`}>
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              {group}
            </h4>
            <dl className="space-y-2">
              {items.map((row) => (
                <div key={row.key} className="flex items-center justify-between gap-2">
                  <dt className={`text-xs ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{row.label}</dt>
                  <dd className="flex items-center gap-1.5 text-right">
                    <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>{row.value}</span>
                    {row.customized ? (
                      <span
                        className="rounded-full bg-violet-100 px-1.5 py-0.5 text-2xs text-violet-700 dark:bg-violet-900/40 dark:text-violet-200"
                        title={`推荐默认值：${row.defaultValue}`}
                      >
                        已自定义
                      </span>
                    ) : (
                      <span
                        className="rounded-full bg-indigo-50 px-1.5 py-0.5 text-2xs text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-300"
                        title={`推荐默认值：${row.defaultValue}`}
                      >
                        推荐：{row.defaultValue}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>

      <p className={`mt-3 text-2xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
        提示：睡眠定时 0 分钟表示关闭；朗读语速、音调与循环次数的改动，会在下次打开阅读器时生效。
      </p>
    </section>
  );
};

export default LearningParamsPanel;
