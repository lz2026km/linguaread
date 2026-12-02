import React, { useEffect, useState } from 'react';
import { FlaskConical } from 'lucide-react';
import Header from '../components/Header';
import {
  getAllAssignments,
  resetExperiment,
  trackExperimentConversion,
  initExperiments,
} from '../services/experiments/abTesting';
import {
  getAllFeatureFlags,
  initFeatureFlags,
  setFeatureFlagOverride,
  clearFeatureFlagOverride,
} from '../services/featureFlags/featureFlags';
import { safeGet } from '../utils/storage';

type FlagValue = boolean | string | number;

interface UserAssignment {
  experimentId: string;
  variantId: string;
  assignedAt: string;
  userId: string;
}

interface ExperimentDefinition {
  id: string;
  name: string;
  enabled: boolean;
  variants: Array<{ id: string; name: string; weight: number }>;
}

const ExperimentAdminPage: React.FC = () => {
  const [flags, setFlags] = useState<Record<string, FlagValue>>({});
  const [assignments, setAssignments] = useState<UserAssignment[]>([]);
  const [experiments, setExperiments] = useState<ExperimentDefinition[]>([]);
  const [message, setMessage] = useState('');

  const refresh = () => {
    initFeatureFlags({ flags: getAllFeatureFlags() });
    setFlags(getAllFeatureFlags());
    setAssignments(getAllAssignments() as UserAssignment[]);
    const stored = safeGet<Record<string, ExperimentDefinition>>('linguaread_experiments', {});
    setExperiments(Object.values(stored || {}));
  };

  useEffect(() => { refresh(); }, []);

  const toggleOverride = (name: string, value: FlagValue) => {
    setFeatureFlagOverride(name, typeof value === 'boolean' ? !value : 'enabled');
    refresh();
    setMessage(`已更新功能开关：${name}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header showBack title="实验与开关" />
      <div className="pt-20 px-3 sm:px-4 max-w-3xl mx-auto space-y-5">
        <div className="flex items-center gap-3">
          <FlaskConical className="w-7 h-7 text-indigo-600" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">实验管理</h1>
            <p className="text-sm text-gray-500">A/B 实验分组与功能开关控制台</p>
          </div>
        </div>

        {message && (
          <p className="rounded-lg bg-green-50 dark:bg-green-900/20 p-3 text-sm text-green-700 dark:text-green-300">{message}</p>
        )}

        <section className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="font-semibold text-gray-800 dark:text-white mb-3">功能开关</h2>
          {Object.keys(flags).length === 0 ? (
            <p className="text-sm text-gray-500">当前没有已注册的功能开关</p>
          ) : (
            <div className="space-y-2">
              {Object.entries(flags).map(([name, value]) => (
                <div key={name} className="flex items-center justify-between rounded-lg border border-gray-100 dark:border-gray-700 p-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-800 dark:text-white truncate">{name}</p>
                    <p className="text-xs text-gray-500">当前值：{String(value)}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => toggleOverride(name, value)}
                      className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs">切换</button>
                    <button onClick={() => { clearFeatureFlagOverride(name); refresh(); }}
                      className="px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-700 text-xs">清除覆盖</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="font-semibold text-gray-800 dark:text-white mb-3">实验定义</h2>
          {experiments.length === 0 ? (
            <div>
              <p className="text-sm text-gray-500">暂无实验定义，可注册一组示例实验：</p>
              <button
                onClick={() => {
                  initExperiments([{
                    id: 'home-hero-v2',
                    name: 'Home Hero v2',
                    enabled: true,
                    variants: [
                      { id: 'control', name: 'Control', weight: 50 },
                      { id: 'new', name: 'New Hero', weight: 50 },
                    ],
                  }], 'admin');
                  refresh();
                }}
                className="mt-2 px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs"
              >
                注册示例实验
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              {experiments.map(exp => (
                <div key={exp.id} className="rounded-lg border border-gray-100 dark:border-gray-700 p-3">
                  <p className="text-sm font-medium text-gray-800 dark:text-white">{exp.name || exp.id}</p>
                  <p className="text-xs text-gray-500">
                    变体：{exp.variants.map(v => v.name || v.id).join(' / ')}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="font-semibold text-gray-800 dark:text-white mb-3">我的分组</h2>
          {assignments.length === 0 ? (
            <p className="text-sm text-gray-500">尚未参与任何实验</p>
          ) : (
            <div className="space-y-2">
              {assignments.map(a => (
                <div key={a.experimentId} className="flex items-center justify-between rounded-lg bg-gray-50 dark:bg-gray-700/50 p-3">
                  <div>
                    <p className="text-sm font-medium text-gray-800 dark:text-white">{a.experimentId}</p>
                    <p className="text-xs text-gray-500">变体：{a.variantId}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => { trackExperimentConversion(a.experimentId, 1); setMessage('已记录转化'); }}
                      className="px-2 py-1 rounded bg-green-600 text-white text-xs">转化</button>
                    <button onClick={() => { resetExperiment(a.experimentId); refresh(); }}
                      className="px-2 py-1 rounded bg-gray-200 dark:bg-gray-600 text-xs">重置</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default ExperimentAdminPage;
