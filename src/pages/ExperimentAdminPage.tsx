import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import React, { useEffect, useState } from 'react';
import { FlaskConical } from 'lucide-react';
import Header from '../components/Header';
import ExperimentPreviewBridge from '../components/guides/ExperimentPreviewBridge';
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
  // Seed values are supplied by the operator instead of hardcoded demo data.
  const [seedId, setSeedId] = useState('');
  const [seedVariants, setSeedVariants] = useState('');

  const refresh = () => {
    initFeatureFlags({ flags: getAllFeatureFlags() });
    setFlags(getAllFeatureFlags());
    setAssignments(getAllAssignments() as UserAssignment[]);
    const stored = safeGet<Record<string, ExperimentDefinition>>('linguaread_experiments', {});
    setExperiments(Object.values(stored || {}));
  };

  useEffect(() => { refresh(); }, []);

  const registerExperiment = () => {
    const id = seedId.trim();
    if (!id) {
      setMessage('请输入实验 ID');
      return;
    }
    // Format: control:50,new:50 — weights are percentages entered by the user.
    const variants = seedVariants.split(',').map((entry) => {
      const [name, weight] = entry.split(':').map((part) => part.trim());
      return { id: name, name, weight: Number(weight) || 0 };
    }).filter((variant) => variant.id && variant.weight > 0);
    if (variants.length < 2 || variants.reduce((sum, v) => sum + v.weight, 0) !== 100) {
      setMessage('变体格式应为 control:50,new:50，且权重合计为 100');
      return;
    }
    initExperiments([{ id, name: id, enabled: true, variants }], 'admin');
    setSeedId('');
    setSeedVariants('');
    refresh();
    setMessage(`已注册实验：${id}`);
  };

  const toggleOverride = (name: string, value: FlagValue) => {
    setFeatureFlagOverride(name, typeof value === 'boolean' ? !value : 'enabled');
    refresh();
    setMessage(`已更新功能开关：${name}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header showBack title="实验与开关" />
      <ExperimentPreviewBridge />
      <PageContainer width="default" className="space-y-5">
        <PageHeader title="实验管理" subtitle="A/B 实验分组与功能开关控制台" icon={<FlaskConical className="w-5 h-5 text-indigo-600" />} />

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
                    <Button variant="ghost" size="sm" onClick={() => toggleOverride(name, value)}
                      className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs">切换</Button>
                    <Button variant="ghost" size="sm" onClick={() => { clearFeatureFlagOverride(name); refresh(); }}
                      className="px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-700 text-xs">清除覆盖</Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="font-semibold text-gray-800 dark:text-white mb-3">实验定义</h2>
          {experiments.length === 0 ? (
            <div className="space-y-2">
              <p className="text-sm text-gray-500">暂无实验定义，可注册自定义实验：</p>
              <div className="flex flex-col sm:flex-row gap-2">
                <input value={seedId} onChange={(e) => setSeedId(e.target.value)}
                  placeholder="实验 ID，例如 home-hero-v2"
                  className="flex-1 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm" />
                <input value={seedVariants} onChange={(e) => setSeedVariants(e.target.value)}
                  placeholder="变体与权重，例如 control:50,new:50"
                  className="flex-1 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm" />
                <Button variant="ghost" size="sm" onClick={registerExperiment}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs">
                  注册实验
                </Button>
              </div>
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
                    <Button variant="ghost" size="sm" onClick={() => { trackExperimentConversion(a.experimentId, 1); setMessage('已记录转化'); }}
                      className="px-2 py-1 rounded bg-green-600 text-white text-xs">转化</Button>
                    <Button variant="ghost" size="sm" onClick={() => { resetExperiment(a.experimentId); refresh(); }}
                      className="px-2 py-1 rounded bg-gray-200 dark:bg-gray-600 text-xs">重置</Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </PageContainer>
    </div>
  );
};

export default ExperimentAdminPage;
