import React, { useId } from 'react';
import { AlertTriangle, ChevronDown } from 'lucide-react';
import { ACCENT_STYLES, type AccentColorKey } from '../types/paper';

export interface LimitationItem {
  title: string;
  detail: string;
}

interface LimitationsDisclosureProps {
  paperTitle: string;
  limitations: LimitationItem[];
  accentColor?: AccentColorKey;
}

/**
 * Critical Appraisal & Study Limitations accordion using native HTML <details name="...">
 * for mutually exclusive, browser-searchable disclosures (no heading elements inside <summary>).
 */
export const LimitationsDisclosure: React.FC<LimitationsDisclosureProps> = ({
  paperTitle,
  limitations,
  accentColor = 'amber',
}) => {
  const groupName = useId();
  const styles = ACCENT_STYLES[accentColor] || ACCENT_STYLES.amber;

  if (!limitations || limitations.length === 0) return null;

  return (
    <section aria-labelledby={`${groupName}-heading`} className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div>
          <span
            className={`text-xs font-bold uppercase tracking-widest ${styles.badgeText} inline-flex items-center gap-1.5 mb-2`}
          >
            <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Critical Appraisal &amp; Methodological Caveats</span>
          </span>
          <h2 id={`${groupName}-heading`} className="text-2xl md:text-3xl font-bold text-white">
            Key Limitations &amp; Translational Boundaries
          </h2>
        </div>
        <p className="text-xs text-gray-400 max-w-md">
          Directly audited from the primary discussion and methods of {paperTitle} to distinguish
          established findings from open translational questions.
        </p>
      </div>

      <div className="space-y-3">
        {limitations.map((item, index) => (
          <details
            key={index}
            name={`limitations-${groupName}`}
            open={index === 0}
            className="levl-disclosure rounded-2xl bg-white/[0.02] border border-white/10 open:border-white/25 transition-colors"
          >
            <summary className="flex items-center justify-between gap-4 px-6 py-4 text-left select-none min-h-[48px]">
              <span className="flex items-center gap-3 text-sm md:text-base font-semibold text-white">
                <span className={`font-mono text-xs ${styles.badgeText}`}>0{index + 1}</span>
                <span>{item.title}</span>
              </span>
              <ChevronDown
                className="levl-disclosure-chevron w-4 h-4 text-gray-400 shrink-0 transition-transform duration-200"
                aria-hidden="true"
              />
            </summary>
            <div className="px-6 pb-5 pt-1 text-sm text-gray-300 leading-relaxed border-t border-white/5 max-w-[78ch]">
              {item.detail}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
};
