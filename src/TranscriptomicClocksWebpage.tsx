import React from 'react';
import {
  Activity,
  BarChart3,
  Cpu,
  Dna,
  ExternalLink,
  FlaskConical,
  Layers,
  Sparkles,
} from 'lucide-react';
import tClockData from './data/transcriptomicClocksData.json';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { StudyScorecard } from './components/StudyScorecard';
import { ConclusionsSection } from './components/ConclusionsSection';
import { AccessibleTabs, type TabDefinition } from './components/AccessibleTabs';
import { LimitationsDisclosure } from './components/LimitationsDisclosure';

export const TranscriptomicClocksWebpage: React.FC = () => {
  const explorerTabs: TabDefinition[] = tClockData.moduleExplorerTabs.map((tab) => ({
    id: tab.id,
    label: tab.label,
    badge: tab.badge,
    sublabel: tab.sublabel,
    content: (
      <div className="space-y-6">
        <div className="pb-5 border-b border-white/10">
          <span className="text-xs font-mono uppercase tracking-wider text-teal-400">
            {tab.badge} • {tab.sublabel}
          </span>
          <h3 className="text-2xl font-bold text-white mt-1">{tab.headline}</h3>
          <p className="text-sm text-gray-300 mt-2 max-w-[75ch] leading-relaxed">{tab.summary}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {tab.highlights.map((item, idx) => (
            <div
              key={idx}
              className="p-5 rounded-xl bg-white/[0.02] border border-white/10 hover:border-teal-500/30 transition-colors space-y-2"
            >
              <div className="text-xs font-mono uppercase tracking-wider text-teal-300">
                0{idx + 1} • {item.title}
              </div>
              <p className="text-sm text-gray-300 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  }));

  return (
    <div className="min-h-screen bg-[#060A12] text-gray-100 font-sans selection:bg-teal-500 selection:text-white overflow-x-hidden">
      <Header />

      {/* Hero Section */}
      <header className="relative pt-28 pb-16 px-6 border-b border-white/10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal-950/35 via-[#060A12] to-[#060A12]">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
            <a
              href={`https://doi.org/${tClockData.titleBlock.doi}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-semibold uppercase tracking-wider hover:bg-teal-500/20 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {tClockData.titleBlock.journal} ({tClockData.titleBlock.year}) • DOI:{' '}
                {tClockData.titleBlock.doi}
              </span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={`https://pubmed.ncbi.nlm.nih.gov/${tClockData.titleBlock.pmid}/`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/15 text-gray-300 text-xs font-mono hover:bg-white/10 transition-colors"
            >
              <span>PMID: {tClockData.titleBlock.pmid}</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={`https://pmc.ncbi.nlm.nih.gov/articles/${tClockData.titleBlock.pmcid}/`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono hover:bg-cyan-500/20 transition-colors"
            >
              <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{tClockData.titleBlock.pmcid} (Open Access)</span>
            </a>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.12] max-w-5xl mx-auto">
            Universal Transcriptomic Hallmarks of{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-emerald-300 to-cyan-400">
              Mammalian Aging &amp; Mortality
            </span>
          </h1>

          <div className="max-w-4xl mx-auto bg-white/[0.03] border border-white/10 rounded-2xl p-6 md:p-8 text-left mb-6 shadow-2xl">
            <p className="text-base md:text-lg text-gray-200 leading-relaxed">
              {tClockData.titleBlock.summary}
            </p>
          </div>

          <p className="text-xs font-mono text-gray-400 max-w-4xl mx-auto">
            Authors: {tClockData.titleBlock.authors}
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-20">
        {/* Standardized Study Scorecard */}
        <StudyScorecard
          paperId="transcriptomic-clocks"
          studyOverview={tClockData.studyOverview}
        />

        {/* Proportional Cross-Species & Validation Benchmarks */}
        <section aria-labelledby="tclock-scale-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-teal-400 inline-flex items-center gap-1.5 mb-2">
              <BarChart3 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Cross-Species Atlas &amp; Clock Performance (Figs. 1–2 &amp; 5)</span>
            </span>
            <h2 id="tclock-scale-heading" className="text-3xl font-bold text-white">
              From 20 NIA ITP Mouse Drugs to Human Framingham &amp; UK Biobank Validation
            </h2>
          </div>

          <figure className="bg-[#0A0F1D]/80 border border-white/10 rounded-2xl p-6 md:p-8 space-y-5">
            {tClockData.scaleMetrics.map((m, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-2"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="font-bold text-white text-sm md:text-base">{m.label}</span>
                  <span className="font-mono text-sm font-black text-teal-300">{m.value}</span>
                </div>
                <div className="h-2.5 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-teal-500 to-cyan-400"
                    style={{ width: `${m.pct}%` }}
                  />
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">{m.detail}</p>
              </div>
            ))}

            <figcaption className="text-xs text-gray-400 pt-2 border-t border-white/10">
              Proportional summary bars displaying dataset coverage and validation correlation
              benchmarks (scaled 0–100%) across 4 mammals, single-cell Tabula Muris Senis metacells,
              and human prospective cohorts.
            </figcaption>

            <table className="sr-only">
              <caption>Cross-species transcriptomic clock benchmarks</caption>
              <thead>
                <tr>
                  <th scope="col">Benchmark</th>
                  <th scope="col">Value</th>
                  <th scope="col">Details</th>
                </tr>
              </thead>
              <tbody>
                {tClockData.scaleMetrics.map((m, i) => (
                  <tr key={i}>
                    <th scope="row">{m.label}</th>
                    <td>{m.value}</td>
                    <td>{m.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </figure>
        </section>

        {/* Interactive Modular Aging & Validation Explorer */}
        <section aria-labelledby="tclock-modules-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-teal-400 inline-flex items-center gap-1.5 mb-2">
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Modular Architecture, Human Validation &amp; Rejuvenation</span>
            </span>
            <h2 id="tclock-modules-heading" className="text-3xl font-bold text-white">
              Explore ITP Regimens, Pathway Module Clocks &amp; Embryonic Reset
            </h2>
          </div>

          <AccessibleTabs
            ariaLabel="Universal transcriptomic clocks deep dive"
            tabs={explorerTabs}
            accentColor="teal"
          />
        </section>

        {/* Scrollable Conserved Mortality Biomarker Table */}
        <section aria-labelledby="tclock-genes-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-teal-400 inline-flex items-center gap-1.5 mb-2">
              <Dna className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Universal Mammalian Mortality Markers (Figs. 1n, 2b, 5d, 5h)</span>
            </span>
            <h2 id="tclock-genes-heading" className="text-3xl font-bold text-white">
              Core Conserved Genes &amp; UK Biobank Plasma Mortality Proteins
            </h2>
          </div>

          <div
            className="levl-table-region rounded-2xl border border-white/10 bg-[#0A0F1D]/80"
            tabIndex={0}
            role="region"
            aria-label="Conserved mammalian mortality biomarker genes"
          >
            <table className="w-full min-w-[720px] text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03] text-xs uppercase tracking-wider text-gray-400">
                  <th scope="col" className="px-5 py-3.5">
                    Gene / Protein
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Mortality Direction
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Primary Cellular Role
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Cross-Species &amp; Human Validation
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {tClockData.biomarkerTable.map((row, idx) => {
                  const isProMortality = row.direction.startsWith('↑');
                  return (
                    <tr key={idx} className="hover:bg-white/[0.02]">
                      <th scope="row" className="px-5 py-4 font-mono font-bold text-white align-top">
                        {row.gene}
                      </th>
                      <td className="px-5 py-4 align-top whitespace-nowrap">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold border ${
                            isProMortality
                              ? 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                              : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                          }`}
                        >
                          {row.direction}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-gray-300 align-top">{row.biology}</td>
                      <td className="px-5 py-4 text-gray-300 leading-relaxed align-top">
                        {row.validation}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Key Findings Grid */}
        <section aria-labelledby="tclock-findings-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-teal-400 inline-flex items-center gap-1.5 mb-2">
              <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Evidence Highlights</span>
            </span>
            <h2 id="tclock-findings-heading" className="text-3xl font-bold text-white">
              Key Findings
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {tClockData.keyFindings.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-teal-500/40 transition-colors"
              >
                <div className="flex items-center gap-2 text-teal-400 text-xs font-mono uppercase tracking-wider mb-2">
                  <Activity className="w-4 h-4" aria-hidden="true" />
                  <span>Finding 0{idx + 1}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Critical Appraisal & Limitations */}
        <LimitationsDisclosure
          paperTitle="Tyshkovskiy, Gladyshev et al. (2026)"
          limitations={tClockData.limitations}
          accentColor="teal"
        />

        {/* Standardized Conclusions & Related Research */}
        <ConclusionsSection
          paperId="transcriptomic-clocks"
          conclusions={tClockData.conclusions}
          protocolImplications={tClockData.protocolImplications}
        />
      </main>

      <Footer />
    </div>
  );
};
