import React, { useId, useRef, useEffect, useCallback } from 'react';
import Button from './Button';

interface Tab {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (id: string) => void;
  children: React.ReactNode;
  /** Accessible name for the tab list. */
  label?: string;
  className?: string;
}

const Tabs: React.FC<TabsProps> = ({ tabs, activeTab, onTabChange, children, label = '标签页', className = '' }) => {
  const tabRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const indicatorRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const panelId = `${baseId}-panel`;

  const updateIndicator = useCallback(() => {
    const activeButton = tabRefs.current.get(activeTab);
    if (activeButton && indicatorRef.current) {
      indicatorRef.current.style.left = `${activeButton.offsetLeft}px`;
      indicatorRef.current.style.width = `${activeButton.offsetWidth}px`;
      indicatorRef.current.style.opacity = '1';
    }
  }, [activeTab]);

  useEffect(() => {
    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [updateIndicator]);

  const handleKeyDown = (e: React.KeyboardEvent, tabId: string) => {
    const currentIndex = tabs.findIndex((t) => t.id === tabId);
    let nextIndex: number | null = null;

    if (e.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % tabs.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const nextTab = tabs[nextIndex];
      onTabChange(nextTab.id);
      tabRefs.current.get(nextTab.id)?.focus();
    }
  };

  return (
    <div className={className}>
      <div className="relative border-b border-subtle">
        <div className="flex gap-1 overflow-x-auto scrollbar-hide" role="tablist" aria-label={label}>
          {tabs.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <Button
                variant="ghost"
                key={tab.id}
                ref={(el) => {
                  if (el) tabRefs.current.set(tab.id, el);
                  else tabRefs.current.delete(tab.id);
                }}
                role="tab"
                id={`${baseId}-tab-${tab.id}`}
                aria-controls={panelId}
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => onTabChange(tab.id)}
                onKeyDown={(e) => handleKeyDown(e, tab.id)}
                className={`flex min-h-touch items-center gap-1.5 whitespace-nowrap rounded-none px-4 py-2 text-sm font-medium transition-colors hover:bg-transparent ${
                  selected
                    ? 'text-indigo-600 dark:text-indigo-400'
                    : 'text-text-muted hover:text-text-primary'
                }`}
              >
                {tab.icon}
                {tab.label}
              </Button>
            );
          })}
        </div>
        <div
          ref={indicatorRef}
          aria-hidden="true"
          className="absolute bottom-0 h-0.5 bg-indigo-600 opacity-0 transition-all duration-200 dark:bg-indigo-400"
        />
      </div>
      <div
        role="tabpanel"
        id={panelId}
        aria-labelledby={`${baseId}-tab-${activeTab}`}
        tabIndex={0}
        className="py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
      >
        {children}
      </div>
    </div>
  );
};

export default Tabs;
