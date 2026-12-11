import { useMemo, useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import '../../i18n';
import { motion } from 'framer-motion';

interface HeatmapCalendarProps {
  data: Record<string, number>;
  year?: number;
}

const ACTIVITY_LEVEL_RANGES: Array<[number, number]> = [
  [0, 0],
  [1, 2],
  [3, 5],
  [6, 9],
  [10, Infinity],
];

const ACTIVITY_LEVEL_COLORS = [
  'bg-gray-200 dark:bg-gray-700',
  'bg-green-200 dark:bg-green-900',
  'bg-green-400 dark:bg-green-700',
  'bg-green-600 dark:bg-green-500',
  'bg-green-800 dark:bg-green-300',
];

const ACTIVITY_LEVEL_LABEL_KEYS = [
  'analysis.noActivity',
  'analysis.low',
  'analysis.medium',
  'analysis.high',
  'analysis.veryHigh',
] as const;

const ZH_MONTHS = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
const EN_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const ZH_DAYS = ['', '一', '', '三', '', '五', ''];
const EN_DAYS = ['', 'Mon', '', 'Wed', '', 'Fri', ''];

function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getDaysInYear(year: number): Date[] {
  const days: Date[] = [];
  const start = new Date(year, 0, 1);
  const end = new Date(year, 11, 31);
  const current = new Date(start);
  while (current <= end) {
    days.push(new Date(current));
    current.setDate(current.getDate() + 1);
  }
  return days;
}

export default function HeatmapCalendar({ data, year }: HeatmapCalendarProps) {
  const { t, i18n } = useTranslation();
  const isZh = i18n.language === 'zh-CN';

  const levels = useMemo(
    () => ACTIVITY_LEVEL_RANGES.map(([min, max], i) => ({
      min,
      max,
      color: ACTIVITY_LEVEL_COLORS[i],
      label: t(ACTIVITY_LEVEL_LABEL_KEYS[i]),
    })),
    [t]
  );
  const getLevel = useCallback(
    (count: number) => levels.find((l) => count >= l.min && count <= l.max) ?? levels[0],
    [levels]
  );

  const monthLabels = isZh ? ZH_MONTHS : EN_MONTHS;
  const dayLabels = isZh ? ZH_DAYS : EN_DAYS;

  const [tooltip, setTooltip] = useState<{ x: number; y: number; date: string; count: number } | null>(null);

  const targetYear = year ?? new Date().getFullYear();
  const days = useMemo(() => getDaysInYear(targetYear), [targetYear]);

  const weekGrid = useMemo(() => {
    const grid: (Date | null)[][] = [];
    let currentWeek: (Date | null)[] = [];

    const firstDay = days[0];
    const startDow = firstDay.getDay();
    for (let i = 0; i < startDow; i++) {
      currentWeek.push(null);
    }

    for (const day of days) {
      currentWeek.push(day);
      if (currentWeek.length === 7) {
        grid.push(currentWeek);
        currentWeek = [];
      }
    }
    if (currentWeek.length > 0) {
      while (currentWeek.length < 7) {
        currentWeek.push(null);
      }
      grid.push(currentWeek);
    }
    return grid;
  }, [days]);

  const monthPositions = useMemo(() => {
    const positions: { label: string; col: number }[] = [];
    let lastMonth = -1;
    for (let col = 0; col < weekGrid.length; col++) {
      const firstDayOfWeek = weekGrid[col].find((d) => d !== null);
      if (firstDayOfWeek) {
        const month = firstDayOfWeek.getMonth();
        if (month !== lastMonth) {
          positions.push({ label: monthLabels[month], col });
          lastMonth = month;
        }
      }
    }
    return positions;
  }, [weekGrid, monthLabels]);

  const totalCount = useMemo(() => {
    return Object.values(data).reduce((sum, val) => sum + val, 0);
  }, [data]);

  const handleMouseEnter = useCallback((e: React.MouseEvent, dateStr: string, count: number) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltip({
      x: rect.left + rect.width / 2,
      y: rect.top - 8,
      date: dateStr,
      count,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTooltip(null);
  }, []);

  const cellSize = 12;
  const cellGap = 2;
  const labelWidth = 32;
  const topPadding = 24;
  const gridWidth = weekGrid.length * (cellSize + cellGap);
  const gridHeight = 7 * (cellSize + cellGap);

  return (
    <div className="rounded-control border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
          {t('analysis.heatmap')}
        </h3>
        <span className="text-xs text-text-muted">
          {t('analysis.totalActions', { count: totalCount.toLocaleString(), year: targetYear })}
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg
          width={labelWidth + gridWidth + 8}
          height={topPadding + gridHeight + 8}
          className="select-none"
        >
          {/* Month labels */}
          {monthPositions.map(({ label, col }) => (
            <text
              key={`${label}-${col}`}
              x={labelWidth + col * (cellSize + cellGap)}
              y={14}
              className="fill-gray-500 dark:fill-gray-400"
              fontSize={10}
            >
              {label}
            </text>
          ))}

          {/* Day labels */}
          {dayLabels.map((label, i) => (
            label && (
              <text
                key={i}
                x={0}
                y={topPadding + i * (cellSize + cellGap) + cellSize - 1}
                className="fill-gray-500 dark:fill-gray-400"
                fontSize={9}
              >
                {label}
              </text>
            )
          ))}

          {/* Grid cells */}
          {weekGrid.map((week, weekIdx) =>
            week.map((day, dayIdx) => {
              if (!day) return null;
              const dateStr = formatDate(day);
              const count = data[dateStr] ?? 0;
              const level = getLevel(count);
              const x = labelWidth + weekIdx * (cellSize + cellGap);
              const y = topPadding + dayIdx * (cellSize + cellGap);

              return (
                <motion.rect
                  key={dateStr}
                  x={x}
                  y={y}
                  width={cellSize}
                  height={cellSize}
                  rx={2}
                  className={`${level.color} cursor-pointer`}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: weekIdx * 0.005 + dayIdx * 0.005, duration: 0.15 }}
                  onMouseEnter={(e) => handleMouseEnter(e, dateStr, count)}
                  onMouseLeave={handleMouseLeave}
                />
              );
            })
          )}
        </svg>
      </div>

      {/* Legend */}
      <div className="mt-3 flex items-center justify-end gap-1.5">
        <span className="text-2xs text-text-muted">{t('analysis.less')}</span>
        {levels.map((level, i) => (
          <div
            key={i}
            className={`h-3 w-3 rounded-sm ${level.color}`}
            title={level.label}
          />
        ))}
        <span className="text-2xs text-text-muted">{t('analysis.more')}</span>
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div
          className="pointer-events-none fixed z-50 rounded-lg bg-gray-900 px-3 py-2 text-xs text-white shadow-lg dark:bg-gray-700"
          style={{
            left: tooltip.x,
            top: tooltip.y,
            transform: 'translate(-50%, -100%)',
          }}
        >
          <p className="font-medium">{t('analysis.actionsOn', { count: tooltip.count, date: tooltip.date })}</p>
        </div>
      )}
    </div>
  );
}
