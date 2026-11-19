import React from 'react';
import {
  Activity,
  BarChart3,
  Database,
  Dna,
  ExternalLink,
  Filter,
  FlaskConical,
  Globe,
  Sparkles,
} from 'lucide-react';
import exposomeData from './data/exposomeData.json';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { StudyScorecard } from './components/StudyScorecard';
import { ConclusionsSection } from './components/ConclusionsSection';
import { AccessibleTabs, type TabDefinition } from './components/AccessibleTabs';
import { LimitationsDisclosure } from './components/LimitationsDisclosure';

const BAR_TONE_CLASSES: Record<string, string> = {
  blue: 'bg-blue-500',
  cyan: 'bg-cyan-400',
  indigo: 'bg-indigo-400',
};

const TEXT_TONE_CLASSES: Record<string, string> = {
  blue: 'text-blue-300',
  cyan: 'text-cyan-300',
  indigo: 'text-indigo-300',
};

export const ExposomeWebpage: React.FC = () => {
  const maxPp = 20;

  const architectureTabs: TabDefinition[] = exposomeData.architectureTabs.map((tab) => ({
    id: tab.id,
    label: tab.label,
    badge: tab.badge,
    sublabel: tab.sublabel,
    content: (
      <div className="space-y-6">
        <div className="pb-5 border-b border-white/10">
          <span className="text-xs font-mono uppercase tracking-wider text-blue-400">
            {tab.badge}
          </span>
          <h3 className="text-2xl font-bold text-white mt-1">{tab.label}</h3>
          <p className="text-sm text-gray-300 mt-2 max-w-[75ch] leading-relaxed">{tab.summary}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tab.conditions.map((cond, idx) => (
            <div
              key={idx}
              className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-base font-bold text-white">{cond.name}</h4>
                <span className="px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-[11px] font-mono text-blue-300 shrink-0">
                  {cond.driver}
                </span>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed">{cond.note}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  }));

  return (
    <div className="min-h-screen bg-[#060A12] text-gray-100 font-sans selection:bg-blue-500 selection:text-white overflow-x-hidden">
      <Header />

      {/* Hero Section */}
      <header className="relative pt-28 pb-16 px-6 border-b border-white/10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-950/35 via-[#060A12] to-[#060A12]">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
            <a
              href={`https://doi.org/${exposomeData.titleBlock.doi}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-semibold uppercase tracking-wider hover:bg-blue-500/20 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {exposomeData.titleBlock.journal} ({exposomeData.titleBlock.year}) • DOI:{' '}
                {exposomeData.titleBlock.doi}
              </span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={`https://pubmed.ncbi.nlm.nih.gov/${exposomeData.titleBlock.pmid}/`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/15 text-gray-300 text-xs font-mono hover:bg-white/10 transition-colors"
            >
              <span>PMID: {exposomeData.titleBlock.pmid}</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={`https://pmc.ncbi.nlm.nih.gov/articles/${exposomeData.titleBlock.pmcid}/`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono hover:bg-cyan-500/20 transition-colors"
            >
              <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{exposomeData.titleBlock.pmcid} (Open Access)</span>
            </a>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.12] max-w-5xl mx-auto">
            Exposome vs. Genetics:{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400">
              +17 pp vs. &lt;2 pp
            </span>{' '}
            of Mortality Variance
          </h1>

          <div className="max-w-4xl mx-auto bg-white/[0.03] border border-white/10 rounded-2xl p-6 md:p-8 text-left mb-6 shadow-2xl">
            <p className="text-base md:text-lg text-gray-200 leading-relaxed">
              {exposomeData.titleBlock.summary}
            </p>
          </div>

          <p className="text-xs font-mono text-gray-400 max-w-4xl mx-auto">
            Authors: {exposomeData.titleBlock.authors}
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-20">
        {/* Standardized Study Scorecard */}
        <StudyScorecard paperId="exposome-genetics" studyOverview={exposomeData.studyOverview} />

        {/* Proportional Variance Explained Chart */}
        <section aria-labelledby="exposome-variance-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400 inline-flex items-center gap-1.5 mb-2">
              <BarChart3 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Incremental Cox R² Explained Beyond Age &amp; Sex (Scotland/Wales Validation)</span>
            </span>
            <h2 id="exposome-variance-heading" className="text-3xl font-bold text-white">
              Environment Outpaces Polygenic Risk by Nearly an Order of Magnitude
            </h2>
          </div>

          <figure className="bg-[#0A0F1D]/80 border border-white/10 rounded-2xl p-6 md:p-8 space-y-6">
            <div className="space-y-5">
              {exposomeData.varianceBars.map((bar, idx) => {
                const widthPct = (bar.ppGain / maxPp) * 100;
                const fillClass = BAR_TONE_CLASSES[bar.tone] || 'bg-blue-500';
                const textClass = TEXT_TONE_CLASSES[bar.tone] || 'text-blue-300';
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-2.5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span className="font-bold text-white text-sm md:text-base">{bar.label}</span>
                      <span className={`font-mono text-sm font-bold ${textClass}`}>
                        {bar.rangeLabel}
                      </span>
                    </div>
                    <div className="h-3.5 rounded-full bg-white/5 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${fillClass}`}
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed">{bar.detail}</p>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-white/10">
              <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/30">
                <div className="text-xs font-mono uppercase text-blue-300">Full Model Mortality R²</div>
                <div className="text-2xl font-black text-white mt-1">66%</div>
                <p className="text-xs text-gray-300 mt-1">
                  31× improvement over the 2.1% R² of prior small environment-wide mortality studies.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
                <div className="text-xs font-mono uppercase text-gray-400">Adding PRS Over Exposome</div>
                <div className="text-2xl font-black text-indigo-300 mt-1">&lt;1 pp</div>
                <p className="text-xs text-gray-400 mt-1">
                  Even after adding APOE (rs429358/rs7412) &amp; FOXO3 (rs2802292), mortality R² barely moved.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
                <div className="text-xs font-mono uppercase text-gray-400">Premature Deaths (&lt;75 yr)</div>
                <div className="text-2xl font-black text-cyan-300 mt-1">74.5%</div>
                <p className="text-xs text-gray-400 mt-1">
                  Of 31,716 England deaths (12.5-yr median follow-up; 5.4% women vs. 9.4% men).
                </p>
              </div>
            </div>

            <figcaption className="text-xs text-gray-400">
              Proportional bars scaled linearly against a 20 percentage-point axis comparing
              additional mortality R² explained beyond Age + Sex by 22 disease PRS (~2 pp), objective
              accelerometer activity bonus (+3 pp, n = 103,672), and the 25-factor exposome (+17 pp
              headline; 16–19 pp range).
            </figcaption>

            <table className="sr-only">
              <caption>Incremental mortality variance explained beyond age and sex</caption>
              <thead>
                <tr>
                  <th scope="col">Predictor Set</th>
                  <th scope="col">Incremental R² (Percentage Points)</th>
                  <th scope="col">Notes</th>
                </tr>
              </thead>
              <tbody>
                {exposomeData.varianceBars.map((b, i) => (
                  <tr key={i}>
                    <th scope="row">{b.label}</th>
                    <td>{b.rangeLabel}</td>
                    <td>{b.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </figure>
        </section>

        {/* 6-Stage XWAS Filtering Funnel */}
        <section aria-labelledby="exposome-funnel-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400 inline-flex items-center gap-1.5 mb-2">
              <Filter className="w-3.5 h-3.5" aria-hidden="true" />
              <span>De-Confounding &amp; Proteomic Clock Pipeline (Fig. 1b)</span>
            </span>
            <h2 id="exposome-funnel-heading" className="text-3xl font-bold text-white">
              How 164 Candidate Exposures Narrowed to 25 Independent Aging Drivers
            </h2>
          </div>

          <figure className="bg-[#0A0F1D]/80 border border-white/10 rounded-2xl p-6 md:p-8 space-y-4">
            {exposomeData.xwasFunnel.map((step, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm">
                  <span className="font-semibold text-white">{step.stage}</span>
                  <span className="font-mono text-xs text-blue-300 font-bold">
                    {step.count} exposures ({step.pct}%)
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                    style={{ width: `${step.pct}%` }}
                  />
                </div>
                <p className="text-xs text-gray-400">{step.note}</p>
              </div>
            ))}
            <figcaption className="text-xs text-gray-400 pt-3 border-t border-white/10">
              Proportional funnel bars scaled to 164 starting baseline external exposures. Requiring
              direction-concordant shifts on the 204-protein plasma aging clock eliminated 57
              mortality-linked exposures (including self-reported diet and pollution).
            </figcaption>
          </figure>
        </section>

        {/* Interactive Disease Architecture Tabs */}
        <section aria-labelledby="exposome-diseases-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400 inline-flex items-center gap-1.5 mb-2">
              <Dna className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Environment vs. Genome Across 25 Chronic Diseases (Figs. 4–5)</span>
            </span>
            <h2 id="exposome-diseases-heading" className="text-3xl font-bold text-white">
              Disease-Specific Architecture: Exposome vs. Polygenic Risk
            </h2>
          </div>

          <AccessibleTabs
            ariaLabel="Exposome versus polygenic disease architecture"
            tabs={architectureTabs}
            accentColor="blue"
          />
        </section>

        {/* Scrollable Cohort Architecture Table */}
        <section aria-labelledby="exposome-cohorts-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400 inline-flex items-center gap-1.5 mb-2">
              <Database className="w-3.5 h-3.5" aria-hidden="true" />
              <span>UK Biobank Study Architecture</span>
            </span>
            <h2 id="exposome-cohorts-heading" className="text-3xl font-bold text-white">
              Discovery, Replication, Proteomics &amp; Held-Out Validation Partitions
            </h2>
          </div>

          <div
            className="levl-table-region rounded-2xl border border-white/10 bg-[#0A0F1D]/80"
            tabIndex={0}
            role="region"
            aria-label="UK Biobank analytic partitions"
          >
            <table className="w-full min-w-[640px] text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03] text-xs uppercase tracking-wider text-gray-400">
                  <th scope="col" className="px-5 py-3.5">
                    Cohort Partition
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Sample Size
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Analytical Role
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {exposomeData.cohortArchitectureTable.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02]">
                    <th scope="row" className="px-5 py-4 font-semibold text-white">
                      {row.cohort}
                    </th>
                    <td className="px-5 py-4 font-mono text-blue-300 font-semibold whitespace-nowrap">
                      {row.n}
                    </td>
                    <td className="px-5 py-4 text-gray-300 leading-relaxed">{row.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Key Findings Grid */}
        <section aria-labelledby="exposome-findings-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400 inline-flex items-center gap-1.5 mb-2">
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Synthesis</span>
            </span>
            <h2 id="exposome-findings-heading" className="text-3xl font-bold text-white">
              Key Findings From Half a Million Adults
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {exposomeData.keyFindings.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-blue-500/40 transition-colors"
              >
                <div className="flex items-center gap-2 text-blue-400 text-xs font-mono uppercase tracking-wider mb-2">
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
          paperTitle="Argentieri et al. (2025)"
          limitations={exposomeData.limitations}
          accentColor="blue"
        />

        {/* Standardized Conclusions & Related Research */}
        <ConclusionsSection
          paperId="exposome-genetics"
          conclusions={exposomeData.conclusions}
          protocolImplications={exposomeData.protocolImplications}
        />
      </main>

      <Footer />
    </div>
  );
};
