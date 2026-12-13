import React, { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Tabs from '../ui/Tabs';

export interface DashboardMoreTab {
  id: string;
  label: string;
  icon?: React.ReactNode;
  content: React.ReactNode;
}

interface DashboardMorePanelProps {
  tabs: DashboardMoreTab[];
  /** Disclosure button label (kept Chinese by the caller). */
  label?: string;
}

/**
 * Compact "更多" disclosure that folds secondary home widgets into a tabbed
 * panel. Collapsed by default so the actionable row stays above the fold;
 * every widget remains one click away. Reuses the accessible Tabs primitive
 * (roving tabindex + arrow-key navigation), so no a11y behaviour is duplicated.
 */
const DashboardMorePanel: React.FC<DashboardMorePanelProps> = ({
  tabs,
  label = '更多',
}) => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(tabs[0]?.id ?? '');
  const baseId = useId();
  const panelId = `${baseId}-panel`;
  const activeTab = tabs.find((tab) => tab.id === active) ?? tabs[0];
  const hint = tabs.map((tab) => tab.label).join(' · ');

  return (
    <section className="surface-card overflow-hidden" aria-label={label}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex min-h-touch w-full items-center justify-between gap-3 px-4 py-2 text-left transition-colors duration-fast hover:bg-surface-raised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
      >
        <span className="flex min-w-0 items-center gap-2">
          <span className="text-sm font-bold text-text-primary">{label}</span>
          <span className="hidden truncate text-2xs text-text-muted sm:inline">{hint}</span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 flex-shrink-0 text-text-muted transition-transform duration-fast ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <div id={panelId} hidden={!open} className="border-t border-subtle">
        {open && activeTab && (
          <Tabs
            tabs={tabs.map(({ id, label: tabLabel, icon }) => ({ id, label: tabLabel, icon }))}
            activeTab={active}
            onTabChange={setActive}
            label={label}
            className="px-2 sm:px-3"
          >
            <div className="compact-scroll pr-1 pt-1">{activeTab.content}</div>
          </Tabs>
        )}
      </div>
    </section>
  );
};

export default DashboardMorePanel;
