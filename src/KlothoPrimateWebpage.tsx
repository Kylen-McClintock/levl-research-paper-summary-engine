import React from 'react';
import {
  Brain,
  Clock,
  ExternalLink,
  FlaskConical,
  Sparkles,
  Zap,
} from 'lucide-react';
import klothoData from './data/klothoPrimateData.json';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { StudyScorecard } from './components/StudyScorecard';
import { ConclusionsSection } from './components/ConclusionsSection';
import { AccessibleTabs, type TabDefinition } from './components/AccessibleTabs';
import { LimitationsDisclosure } from './components/LimitationsDisclosure';

export const KlothoPrimateWebpage: React.FC = () => {
  const doseTabs: TabDefinition[] = klothoData.doseWindows.map((d) => ({
    id: d.id,
    label: d.label,
    badge: d.badge,
    sublabel: d.sublabel,
    content: (
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-white/10">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-amber-400">
              {d.badge}
            </span>
            <h3 className="text-2xl font-bold text-white mt-1">{d.label}</h3>
            <p className="text-xs text-gray-400 mt-1">{d.monkeysTested}</p>
          </div>
          <div className="px-4 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs font-semibold text-amber-200 max-w-sm">
            {d.verdict}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10">
            <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 mb-2">
              Serum Klotho Elevation (4 h)
            </h4>
            <p className="text-sm text-gray-300 leading-relaxed">{d.serumRise}</p>
          </div>
          <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10">
            <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2">
              High Memory Load (HML) / LTP
            </h4>
            <p className="text-sm text-gray-300 leading-relaxed">{d.hmlOutcome}</p>
          </div>
          <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10">
            <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2">
              Normal Memory Load (NML) / Y-Maze
            </h4>
            <p className="text-sm text-gray-300 leading-relaxed">{d.nmlOutcome}</p>
          </div>
        </div>
      </div>
    ),
  }));

  return (
    <div className="min-h-screen bg-[#060A12] text-gray-100 font-sans selection:bg-amber-500 selection:text-white overflow-x-hidden">
      <Header />

      {/* Hero Section */}
      <header className="relative pt-28 pb-16 px-6 border-b border-white/10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-950/35 via-[#060A12] to-[#060A12]">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
            <a
              href={`https://doi.org/${klothoData.titleBlock.doi}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider hover:bg-amber-500/20 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {klothoData.titleBlock.journal} ({klothoData.titleBlock.year}) • DOI:{' '}
                {klothoData.titleBlock.doi}
              </span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={`https://pubmed.ncbi.nlm.nih.gov/${klothoData.titleBlock.pmid}/`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/15 text-gray-300 text-xs font-mono hover:bg-white/10 transition-colors"
            >
              <span>PMID: {klothoData.titleBlock.pmid}</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={`https://pmc.ncbi.nlm.nih.gov/articles/${klothoData.titleBlock.pmcid}/`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono hover:bg-cyan-500/20 transition-colors"
            >
              <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{klothoData.titleBlock.pmcid} • Aged Rhesus Macaques</span>
            </a>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.12] max-w-5xl mx-auto">
            Longevity Hormone α-Klotho:{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400">
              Primate Memory Rescue for ≥2 Weeks
            </span>
          </h1>

          <div className="max-w-4xl mx-auto bg-white/[0.03] border border-white/10 rounded-2xl p-6 md:p-8 text-left mb-6 shadow-2xl">
            <p className="text-base md:text-lg text-gray-200 leading-relaxed">
              {klothoData.titleBlock.summary}
            </p>
          </div>

          <p className="text-xs font-mono text-gray-400 max-w-4xl mx-auto">
            Authors: {klothoData.titleBlock.authors}
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-20">
        {/* Standardized Study Scorecard */}
        <StudyScorecard paperId="klotho-primate" studyOverview={klothoData.studyOverview} />

        {/* Interactive Inverted-U Dose-Response Explorer */}
        <section aria-labelledby="klotho-dose-heading" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400 block mb-2">
                Inverted-U Primate Therapeutic Window (10 vs. 20 vs. 30 μg/kg s.c.)
              </span>
              <h2 id="klotho-dose-heading" className="text-3xl font-bold text-white">
                Why Physiological Low-Dose Klotho Outperformed Higher Doses
              </h2>
            </div>
            <p className="text-xs text-gray-400 max-w-md">
              Select a dosing arm below to compare serum kinetics, Spatial Delayed Response (SDR)
              working memory accuracy, and species differences.
            </p>
          </div>

          <AccessibleTabs
            ariaLabel="Klotho Primate Dosing Regimens and Mouse Validation"
            tabs={doseTabs}
            defaultTabId="dose_10"
            accentColor="amber"
          />
        </section>

        {/* Pharmacokinetics vs. 2-Week Durability Timeline */}
        <section aria-labelledby="klotho-timeline-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 block mb-2">
              Single-Injection Organizational Effect (~29.5 h Half-Life → ≥14–23 Days Cognition)
            </span>
            <h2 id="klotho-timeline-heading" className="text-3xl font-bold text-white">
              Cognitive Enhancement Persists Long After Serum Klotho Clears
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {klothoData.pkDurabilityTimeline.map((step, idx) => (
              <div
                key={step.timepoint}
                className="bg-[#0B1220] border border-white/10 rounded-2xl p-6 flex flex-col justify-between hover:border-amber-500/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono uppercase tracking-wider text-amber-400">
                      STAGE 0{idx + 1}
                    </span>
                    <Clock className="w-4 h-4 text-amber-400" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{step.timepoint}</h3>
                  <p className="text-xs font-mono text-cyan-300 mb-3 leading-relaxed">
                    {step.serumState}
                  </p>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed pt-3 border-t border-white/10">
                  {step.cognitionState}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Key Findings Grid */}
        <section aria-labelledby="klotho-findings-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 block mb-2">
              Core Scientific Discoveries
            </span>
            <h2 id="klotho-findings-heading" className="text-3xl font-bold text-white">
              Key Findings from Castner &amp; Dubal (Nature Aging 2023)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {klothoData.keyFindings.map((finding, idx) => (
              <div
                key={idx}
                className="bg-white/[0.02] border border-white/10 rounded-2xl p-6 hover:border-amber-500/40 transition-colors"
              >
                <div className="flex items-center gap-2 text-xs font-mono text-amber-400 mb-2">
                  {idx % 2 === 0 ? (
                    <Brain className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Zap className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>FINDING 0{idx + 1}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{finding.title}</h3>
                <p className="text-sm text-gray-300 leading-relaxed">{finding.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Critical Appraisal & Limitations */}
        <LimitationsDisclosure
          paperTitle="Castner et al. (Nature Aging, 2023)"
          limitations={klothoData.limitations}
          accentColor="amber"
        />

        {/* Standardized Conclusions & Related Research */}
        <ConclusionsSection
          paperId="klotho-primate"
          conclusions={klothoData.conclusions}
          protocolImplications={klothoData.protocolImplications}
        />
      </main>

      <Footer />
    </div>
  );
};
