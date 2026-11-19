import React, { useEffect, useId, useRef, useState } from 'react';
import { ACCENT_STYLES, type AccentColorKey } from '../types/paper';

export interface TabDefinition {
  id: string;
  label: string;
  badge?: string;
  sublabel?: string;
  content: React.ReactNode;
}

interface AccessibleTabsProps {
  ariaLabel: string;
  tabs: TabDefinition[];
  defaultTabId?: string;
  accentColor?: AccentColorKey;
}

/**
 * Accessible, single-row scrollable tabbed interface implementing:
 * - Roving tabindex + Left/Right/Home/End keyboard navigation (selection follows focus)
 * - Shape-based active underline via ::after border (WCAG 1.4.1 / Forced Colors Mode safe)
 * - hidden="until-found" + beforematch sync so native Find-in-Page reveals inactive tabs
 * - Styling applied strictly to inner panel wrappers (never to the hidden panel host)
 */
export const AccessibleTabs: React.FC<AccessibleTabsProps> = ({
  ariaLabel,
  tabs,
  defaultTabId,
  accentColor = 'cyan',
}) => {
  const baseId = useId();
  const [selectedId, setSelectedId] = useState<string>(defaultTabId || tabs[0]?.id || '');
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const panelContainerRef = useRef<HTMLDivElement | null>(null);
  const styles = ACCENT_STYLES[accentColor] || ACCENT_STYLES.cyan;

  // Sync tab selection automatically if browser Find-in-Page matches text inside a hidden="until-found" panel
  useEffect(() => {
    const container = panelContainerRef.current;
    if (!container) return;

    const handleBeforeMatch = (event: Event) => {
      const target = event.target as HTMLElement | null;
      const matchedTabId = target?.dataset?.tabId;
      if (matchedTabId) {
        setSelectedId(matchedTabId);
        const btn = tabRefs.current[matchedTabId];
        btn?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    };

    container.addEventListener('beforematch', handleBeforeMatch);
    return () => container.removeEventListener('beforematch', handleBeforeMatch);
  }, []);

  const selectTab = (id: string, shouldFocus = false) => {
    setSelectedId(id);
    const btn = tabRefs.current[id];
    if (btn) {
      if (shouldFocus) btn.focus();
      btn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % tabs.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      selectTab(tabs[nextIndex].id, true);
    }
  };

  return (
    <div className="space-y-4">
      <div
        role="tablist"
        aria-label={ariaLabel}
        className="levl-tablist gap-2 pb-2 border-b border-white/10"
      >
        {tabs.map((tab, index) => {
          const isSelected = tab.id === selectedId;
          const tabDomId = `${baseId}-tab-${tab.id}`;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[tab.id] = el;
              }}
              id={tabDomId}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => selectTab(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`levl-tab text-left px-4 py-3 rounded-t-xl border transition-colors cursor-pointer min-w-[175px] ${
                isSelected
                  ? `${styles.badgeBg} ${styles.badgeBorder} ${styles.badgeText}`
                  : 'bg-white/[0.02] border-white/10 text-gray-300 hover:text-white hover:border-white/25'
              }`}
            >
              {tab.badge && (
                <span className="block text-[10px] font-mono uppercase tracking-wider opacity-85 mb-0.5">
                  {tab.badge}
                </span>
              )}
              <span className="block text-sm font-bold text-white leading-snug">{tab.label}</span>
              {tab.sublabel && (
                <span className="block text-[11px] text-gray-400 leading-tight mt-0.5">
                  {tab.sublabel}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Zero-gap stack so hidden="until-found" inactive panels leave no visual strips */}
      <div ref={panelContainerRef}>
        {tabs.map((tab) => {
          const isSelected = tab.id === selectedId;
          const tabDomId = `${baseId}-tab-${tab.id}`;
          return (
            <div
              key={tab.id}
              role="tabpanel"
              aria-labelledby={tabDomId}
              data-tab-id={tab.id}
              tabIndex={isSelected ? 0 : undefined}
              hidden={isSelected ? undefined : ('until-found' as unknown as boolean)}
            >
              {/* Borders, padding, and background live strictly on the inner wrapper */}
              <div className="bg-[#0B1220] border border-white/10 rounded-2xl p-6 md:p-8">
                {tab.content}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
