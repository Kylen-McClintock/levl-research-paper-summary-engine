import React, { useState } from 'react';
import {
  Award,
  Check,
  Copy,
  Database,
  ExternalLink,
  HelpCircle,
  Microscope,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import hubDataRaw from '../data/hubData.json';
import { ACCENT_STYLES, type HubPaper, type StudyOverviewItem } from '../types/paper';

const hubData = hubDataRaw as HubPaper[];

interface StudyScorecardProps {
  paperId: string;
  studyOverview: StudyOverviewItem[];
}

function buildAmaCitation(paper: HubPaper): string {
  const pmidSuffix = paper.pmid ? ` PMID: ${paper.pmid}.` : '';
  return `${paper.authors}. ${paper.title}: ${paper.subtitle}. ${paper.journal}. ${paper.year}. doi:${paper.doi}.${pmidSuffix}`;
}

function buildBibtexCitation(paper: HubPaper): string {
  const key = `${paper.id.replace(/[^a-z0-9]/gi, '_')}_${paper.year}`;
  return `@article{${key},\n  title = {${paper.title}: ${paper.subtitle}},\n  author = {${paper.authors}},\n  journal = {${paper.journal}},\n  year = {${paper.year}},\n  doi = {${paper.doi}},\n  url = {${paper.url}}\n}`;
}

export const StudyScorecard: React.FC<StudyScorecardProps> = ({ paperId, studyOverview }) => {
  const paper = hubData.find((p) => p.id === paperId);
  const styles = paper ? ACCENT_STYLES[paper.accentColor] || ACCENT_STYLES.blue : ACCENT_STYLES.blue;
  const [copiedMode, setCopiedMode] = useState<'ama' | 'bibtex' | 'doi' | null>(null);
  const [statusMessage, setStatusMessage] = useState('');

  const handleCopy = async (mode: 'ama' | 'bibtex' | 'doi') => {
    if (!paper) return;
    const text =
      mode === 'ama'
        ? buildAmaCitation(paper)
        : mode === 'bibtex'
          ? buildBibtexCitation(paper)
          : paper.doi;

    try {
      await navigator.clipboard.writeText(text);
      setCopiedMode(mode);
      setStatusMessage(
        mode === 'ama'
          ? 'AMA citation copied to clipboard.'
          : mode === 'bibtex'
            ? 'BibTeX citation copied to clipboard.'
            : `DOI ${paper.doi} copied to clipboard.`
      );
      window.setTimeout(() => setCopiedMode(null), 2200);
    } catch {
      setStatusMessage('Clipboard access unavailable in this browser context.');
    }
  };

  const getCardIcon = (index: number) => {
    if (index === 0) return <HelpCircle className={`w-5 h-5 ${styles.badgeText}`} aria-hidden="true" />;
    if (index === 1) return <Microscope className={`w-5 h-5 ${styles.badgeText}`} aria-hidden="true" />;
    return <Sparkles className={`w-5 h-5 ${styles.badgeText}`} aria-hidden="true" />;
  };

  return (
    <section id="overview" className="py-12 px-6 max-w-7xl mx-auto border-b border-white/10">
      {/* At-a-Glance Evidence Scorecard */}
      {paper && (
        <div className="mb-8 rounded-2xl bg-white/[0.02] border border-white/10 p-5 md:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`text-xs font-bold uppercase tracking-widest ${styles.badgeText}`}>
                Evidence &amp; Methodology Scorecard
              </span>
              <span className="text-xs text-gray-500" aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[11px] font-medium">
                <ShieldCheck className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>Primary-Source Audited ({paper.verifiedDate || 'Nov 2026'})</span>
              </span>
            </div>

            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles.badgeBg} ${styles.badgeBorder} ${styles.badgeText}`}
            >
              <Award className="w-3.5 h-3.5" aria-hidden="true" />
              {paper.evidenceTier}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-3.5 rounded-xl bg-black/40 border border-white/5">
              <div className="flex items-center gap-1.5 text-xs text-gray-400 uppercase tracking-wider mb-1">
                <Database className="w-3.5 h-3.5 text-gray-400" aria-hidden="true" />
                <span>Model System</span>
              </div>
              <div className="text-sm font-semibold text-white leading-snug">
                {paper.modelSystem}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-black/40 border border-white/5">
              <div className="flex items-center gap-1.5 text-xs text-gray-400 uppercase tracking-wider mb-1">
                <Users className="w-3.5 h-3.5 text-gray-400" aria-hidden="true" />
                <span>Cohort / Study Design</span>
              </div>
              <div className="text-sm font-semibold text-white leading-snug">
                {paper.sampleSize}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-black/40 border border-white/5">
              <div className="flex items-center gap-1.5 text-xs text-gray-400 uppercase tracking-wider mb-1">
                <Award className="w-3.5 h-3.5 text-gray-400" aria-hidden="true" />
                <span>Domain &amp; Translation</span>
              </div>
              <div className="text-sm font-semibold text-white leading-snug">
                {paper.category}
              </div>
              {(paper.translationalStatus || paper.sexSpecificity) && (
                <div className="text-[11px] text-gray-400 mt-1 leading-tight">
                  {[paper.translationalStatus, paper.sexSpecificity].filter(Boolean).join(' • ')}
                </div>
              )}
            </div>

            <div className={`p-3.5 rounded-xl border ${styles.badgeBg} ${styles.badgeBorder}`}>
              <div className="flex items-center gap-1.5 text-xs text-gray-300 uppercase tracking-wider mb-1">
                <TrendingUp className={`w-3.5 h-3.5 ${styles.badgeText}`} aria-hidden="true" />
                <span>Headline Quantitative Effect</span>
              </div>
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className={`text-xl font-black tracking-tight ${styles.metricText}`}>
                  {paper.heroMetric.value}
                </span>
                <span className="text-xs text-gray-300 font-medium leading-tight">
                  {paper.heroMetric.label}
                </span>
              </div>
            </div>
          </div>

          {/* Hallmarks Chips + One-Click Citation & Verification Bar */}
          <div className="pt-4 border-t border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {paper.hallmarks && paper.hallmarks.length > 0 && (
                <>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-gray-400 mr-1">
                    Hallmarks:
                  </span>
                  {paper.hallmarks.map((hallmark) => (
                    <span
                      key={hallmark}
                      className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[11px] text-gray-300"
                    >
                      {hallmark}
                    </span>
                  ))}
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleCopy('ama')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[32px] rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-medium text-gray-200 hover:text-white transition-colors cursor-pointer"
              >
                {copiedMode === 'ama' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-gray-400" aria-hidden="true" />
                )}
                <span>{copiedMode === 'ama' ? 'Copied AMA' : 'Copy AMA'}</span>
              </button>

              <button
                type="button"
                onClick={() => handleCopy('bibtex')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[32px] rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-medium text-gray-200 hover:text-white transition-colors cursor-pointer"
              >
                {copiedMode === 'bibtex' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-gray-400" aria-hidden="true" />
                )}
                <span>{copiedMode === 'bibtex' ? 'Copied BibTeX' : 'BibTeX'}</span>
              </button>

              <button
                type="button"
                onClick={() => handleCopy('doi')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[32px] rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-mono text-gray-300 hover:text-white transition-colors cursor-pointer"
              >
                {copiedMode === 'doi' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-gray-400" aria-hidden="true" />
                )}
                <span>{copiedMode === 'doi' ? 'DOI Copied' : `DOI: ${paper.doi}`}</span>
              </button>

              {paper.pmid && (
                <a
                  href={`https://pubmed.ncbi.nlm.nih.gov/${paper.pmid}/`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[32px] rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-mono text-gray-300 hover:text-white transition-colors"
                >
                  <span>PubMed</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <p role="status" className="visually-hidden">
            {statusMessage}
          </p>
        </div>
      )}

      {/* 3-Pillar Study Overview */}
      {studyOverview && studyOverview.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {studyOverview.map((item, idx) => (
            <div
              key={idx}
              className={`bg-white/[0.02] border border-white/10 p-6 md:p-7 rounded-2xl relative overflow-hidden group transition-all duration-300 ${styles.cardHoverBorder}`}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-xs font-bold uppercase tracking-widest ${styles.badgeText}`}>
                  {item.title}
                </h3>
                {getCardIcon(idx)}
              </div>
              <p className="text-gray-300 leading-relaxed text-sm md:text-[15px] max-w-[68ch]">
                {item.content}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
