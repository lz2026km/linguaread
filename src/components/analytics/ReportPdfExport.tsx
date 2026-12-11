import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import '../../i18n';
import { Download } from 'lucide-react';
import Button from '../ui/Button';
import { escapeHtml } from '../../services/security/sanitize';

interface ReportStats {
  dateRange: { start: string; end: string };
  articlesRead: number;
  wordsLearned: number;
  studyTimeMinutes: number;
  streak: number;
  weeklyActivity: Array<{ week: string; count: number }>;
  vocabularyGrowth: Array<{ week: string; count: number }>;
  achievements: Array<{ title: string; unlockedAt?: string }>;
}

interface ReportPdfExportProps {
  stats: ReportStats;
}

type Translate = (key: string, options?: Record<string, string | number>) => string;

function formatMinutes(total: number): string {
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (h === 0) return `${m} 分钟`;
  if (m === 0) return `${h} 小时`;
  return `${h} 小时 ${m} 分钟`;
}

function generatePrintHtml(stats: ReportStats, t: Translate): string {
  // Every value interpolated into the printed HTML is escaped: the report can
  // contain user-controlled achievement titles, week labels and date strings.
  const e = (value: unknown): string => escapeHtml(String(value));

  const weeklyRows = stats.weeklyActivity
    .map((w) => `<tr><td>${e(w.week)}</td><td style="text-align:right">${e(w.count)}</td></tr>`)
    .join('');

  const vocabRows = stats.vocabularyGrowth
    .map((v) => `<tr><td>${e(v.week)}</td><td style="text-align:right">+${e(v.count)}</td></tr>`)
    .join('');

  const achievementRows = stats.achievements
    .filter((a) => a.unlockedAt)
    .map((a) => `<li>${e(a.title)} <span style="color:#999">(${e(a.unlockedAt)})</span></li>`)
    .join('');

  const noData = `<tr><td colspan="2" style="text-align:center;color:var(--chart-axis)">${e(t('report.noData'))}</td></tr>`;

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <title>${e(t('report.title'))}</title>
  <style>
    @page { margin: 1.5cm; size: A4; }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'PingFang SC', 'Microsoft YaHei', 'Segoe UI', system-ui, sans-serif; color: var(--surface); line-height: 1.5; padding: 40px; }
    h1 { font-size: 24px; color: #111827; border-bottom: 2px solid var(--brand-indigo); padding-bottom: 8px; margin-bottom: 4px; }
    .subtitle { font-size: 13px; color: var(--chart-axis); margin-bottom: 32px; }
    .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 32px; }
    .stat-card { background: #f9fafb; border: 1px solid var(--border-default); border-radius: 8px; padding: 16px; text-align: center; }
    .stat-value { font-size: 28px; font-weight: 700; color: var(--brand-indigo); }
    .stat-label { font-size: 12px; color: var(--chart-axis); margin-top: 4px; }
    .section { margin-bottom: 28px; }
    .section-title { font-size: 16px; font-weight: 600; color: #111827; margin-bottom: 12px; padding-bottom: 4px; border-bottom: 1px solid var(--border-default); }
    table { width: 100%; border-collapse: collapse; font-size: 12px; }
    th { text-align: left; padding: 8px 12px; background: var(--chart-grid); font-weight: 600; border-bottom: 1px solid var(--border-default); }
    td { padding: 6px 12px; border-bottom: 1px solid var(--chart-grid); }
    ul { padding-left: 20px; font-size: 13px; }
    li { margin-bottom: 4px; }
    .footer { margin-top: 40px; text-align: center; font-size: 11px; color: var(--chart-axis); border-top: 1px solid var(--border-default); padding-top: 12px; }
    @media print { body { padding: 0; } }
  </style>
</head>
<body>
  <h1>${e(t('report.title'))}</h1>
  <p class="subtitle">${e(stats.dateRange.start)} &ndash; ${e(stats.dateRange.end)}</p>

  <div class="stats-grid">
    <div class="stat-card">
      <div class="stat-value">${e(stats.articlesRead)}</div>
      <div class="stat-label">${e(t('report.articlesRead'))}</div>
    </div>
    <div class="stat-card">
      <div class="stat-value">${e(stats.wordsLearned.toLocaleString())}</div>
      <div class="stat-label">${e(t('report.wordsLearned'))}</div>
    </div>
    <div class="stat-card">
      <div class="stat-value">${e(formatMinutes(stats.studyTimeMinutes))}</div>
      <div class="stat-label">${e(t('report.studyTime'))}</div>
    </div>
    <div class="stat-card">
      <div class="stat-value">${e(stats.streak)}</div>
      <div class="stat-label">${e(t('report.dayStreak'))}</div>
    </div>
  </div>

  <div class="section">
    <div class="section-title">${e(t('report.weeklyActivity'))}</div>
    <table>
      <thead><tr><th>${e(t('report.week'))}</th><th style="text-align:right">${e(t('report.articles'))}</th></tr></thead>
      <tbody>${weeklyRows || noData}</tbody>
    </table>
  </div>

  <div class="section">
    <div class="section-title">${e(t('report.vocabularyGrowth'))}</div>
    <table>
      <thead><tr><th>${e(t('report.week'))}</th><th style="text-align:right">${e(t('report.newWords'))}</th></tr></thead>
      <tbody>${vocabRows || noData}</tbody>
    </table>
  </div>

  <div class="section">
    <div class="section-title">${e(t('report.achievementsUnlocked'))}</div>
    ${achievementRows ? `<ul>${achievementRows}</ul>` : `<p style="font-size:13px;color:var(--chart-axis)">${e(t('report.noAchievements'))}</p>`}
  </div>

  <div class="footer">
    ${e(t('report.generatedBy'))} &bull; ${e(new Date().toLocaleDateString('zh-CN'))}
  </div>
</body>
</html>`;
}

export default function ReportPdfExport({ stats }: ReportPdfExportProps) {
  const { t } = useTranslation();

  const handleDownload = useCallback(() => {
    const html = generatePrintHtml(stats, t);
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    printWindow.document.write(html);
    printWindow.document.close();

    setTimeout(() => {
      printWindow.print();
    }, 500);
  }, [stats, t]);

  return (
    <div className="rounded-control border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
          {t('report.exportReport')}
        </h3>
      </div>

      <p className="mb-4 text-xs text-text-muted">
        {t('report.exportDescription')}
      </p>

      <div className="mb-4 grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-lg bg-gray-50 p-2.5 dark:bg-gray-700/50">
          <span className="text-text-muted">{t('report.period')}</span>
          <p className="font-medium text-gray-900 dark:text-white">
            {stats.dateRange.start} &ndash; {stats.dateRange.end}
          </p>
        </div>
        <div className="rounded-lg bg-gray-50 p-2.5 dark:bg-gray-700/50">
          <span className="text-text-muted">{t('report.achievements')}</span>
          <p className="font-medium text-gray-900 dark:text-white">
            {stats.achievements.filter((a) => a.unlockedAt).length} {t('report.unlocked')}
          </p>
        </div>
      </div>

      <Button variant="primary"
        onClick={handleDownload}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-500 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-600 active:bg-indigo-700"
      >
        <Download className="h-4 w-4" />
        {t('report.downloadPdf')}
      </Button>

      <p className="mt-2 text-center text-2xs text-text-muted">
        {t('report.printHint')}
      </p>
    </div>
  );
}
