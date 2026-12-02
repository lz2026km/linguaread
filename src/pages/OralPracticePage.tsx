import React, { useMemo, useState } from 'react';
import { MessageCircle, Play, Sparkles, Filter } from 'lucide-react';
import Header from '../components/Header';
import { allOralScenarios } from '../data/oral/index';
import type { MegaOralScenario } from '../data/oral/index';
import type { OralScenario } from '../data/oral/scenarios-20';
import PronunciationCard from '../components/speech/PronunciationCard';

const LEVELS = ['全部', 'beginner', 'intermediate', 'advanced'];
const CATEGORIES = ['全部', ...Array.from(new Set(allOralScenarios.map(s => s.category)))];

const OralPracticePage: React.FC = () => {
  const [level, setLevel] = useState('全部');
  const [category, setCategory] = useState('全部');
  const [keyword, setKeyword] = useState('');
  const [selected, setSelected] = useState<OralScenario | null>(null);

  const filtered = useMemo(() => allOralScenarios.filter(s => {
    const q = keyword.trim().toLowerCase();
    return (level === '全部' || s.level === level)
      && (category === '全部' || s.category === category)
      && (!q || s.title.toLowerCase().includes(q) || s.titleZh.includes(keyword.trim()));
  }), [level, category, keyword]);

  const dialogue = selected ? (selected as MegaOralScenario).modelDialogue : undefined;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header showBack title="口语情景" />
      <div className="pt-20 px-3 sm:px-4 max-w-5xl mx-auto space-y-5">
        <div className="flex items-center gap-3">
          <MessageCircle className="w-7 h-7 text-indigo-600" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">口语情景练习</h1>
            <p className="text-sm text-gray-500">共 {allOralScenarios.length} 个真实场景 · 角色扮演与示范对话</p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 space-y-3">
          <input value={keyword} onChange={e => setKeyword(e.target.value)}
            placeholder="搜索情景…"
            className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm" />
          <div className="flex flex-wrap items-center gap-2">
            <Filter className="w-4 h-4 text-gray-400" />
            {LEVELS.map(item => (
              <button key={item} onClick={() => setLevel(item)}
                className={`px-3 py-1 rounded-full text-xs ${level === item ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'}`}>
                {item}
              </button>
            ))}
            <span className="w-px h-4 bg-gray-200 dark:bg-gray-600" />
            {CATEGORIES.slice(0, 8).map(item => (
              <button key={item} onClick={() => setCategory(item)}
                className={`px-3 py-1 rounded-full text-xs ${category === item ? 'bg-violet-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'}`}>
                {item}
              </button>
            ))}
          </div>
        </div>

        {selected ? (
          <div className="space-y-4">
            <button onClick={() => setSelected(null)} className="text-sm text-indigo-600 hover:underline">
              ← 返回情景列表
            </button>
            <section className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">{selected.titleZh}</h2>
                  <p className="text-sm text-gray-500">{selected.title} · {selected.level} · {selected.category}</p>
                </div>
                <span className="px-2 py-1 rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300 text-xs">
                  {selected.roles.length} 个角色
                </span>
              </div>
              <p className="mt-3 text-sm text-gray-700 dark:text-gray-200">{selected.situationZh}</p>
              <p className="mt-1 text-xs text-gray-500">{selected.situation}</p>

              <div className="mt-4 grid sm:grid-cols-2 gap-3">
                {selected.roles.map(role => (
                  <div key={role.name} className="rounded-xl bg-gray-50 dark:bg-gray-700/50 p-3">
                    <p className="text-sm font-semibold text-gray-800 dark:text-white">{role.nameZh} · {role.name}</p>
                    <p className="text-xs text-gray-500 mt-1">{role.descriptionZh}</p>
                  </div>
                ))}
              </div>

              <h3 className="mt-5 font-semibold text-gray-800 dark:text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />核心表达
              </h3>
              <div className="mt-2 space-y-2">
                {selected.keyPhrases.map(phrase => (
                  <div key={phrase.english} className="rounded-xl border border-gray-100 dark:border-gray-700 p-3">
                    <p className="text-sm font-medium text-gray-800 dark:text-white">{phrase.english}</p>
                    <p className="text-xs text-gray-500">{phrase.chinese} · {phrase.contextZh}</p>
                  </div>
                ))}
              </div>

              {dialogue && dialogue.length > 0 && (
                <div className="mt-5">
                  <h3 className="font-semibold text-gray-800 dark:text-white flex items-center gap-2">
                    <Play className="w-4 h-4 text-emerald-500" />示范对话
                  </h3>
                  <div className="mt-2 space-y-2 max-h-80 overflow-y-auto">
                    {dialogue.map((turn, i) => (
                      <div key={i} className="rounded-xl bg-gray-50 dark:bg-gray-700/50 p-3">
                        <p className="text-[11px] text-indigo-500 font-medium">{turn.speaker}</p>
                        <p className="text-sm text-gray-800 dark:text-white">{turn.english}</p>
                        <p className="text-xs text-gray-500">{turn.chinese}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <h3 className="mt-5 font-semibold text-gray-800 dark:text-white">练习建议</h3>
              <ul className="mt-2 space-y-1 text-sm text-gray-600 dark:text-gray-300">
                {selected.tipsZh.map((tip, i) => <li key={i}>• {tip}</li>)}
              </ul>
            </section>

            {selected.keyPhrases[0] && (
              <section className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
                <h3 className="font-semibold text-gray-800 dark:text-white mb-3">跟读评分</h3>
                <PronunciationCard
                  word={selected.keyPhrases[0].english}
                  definition={selected.keyPhrases[0].chinese}
                  example={selected.situation}
                />
              </section>
            )}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filtered.map(scenario => (
              <button key={scenario.id} onClick={() => setSelected(scenario)}
                className="text-left bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 hover:border-indigo-300 transition-colors">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-800 dark:text-white">{scenario.titleZh}</h3>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300">
                    {scenario.level}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">{scenario.title}</p>
                <p className="text-xs text-gray-600 dark:text-gray-300 mt-2 line-clamp-2">{scenario.situationZh}</p>
                <p className="text-[10px] text-gray-400 mt-2">
                  {scenario.keyPhrases.length} 个核心表达 · {scenario.roles.length} 个角色
                </p>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OralPracticePage;
