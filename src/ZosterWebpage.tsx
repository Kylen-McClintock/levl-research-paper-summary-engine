import React from 'react';
import {
  Brain,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  TrendingDown,
} from 'lucide-react';
import zosterData from './data/zosterData.json';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { StudyScorecard } from './components/StudyScorecard';
import { ConclusionsSection } from './components/ConclusionsSection';
import { AccessibleTabs, type TabDefinition } from './components/AccessibleTabs';
import { LimitationsDisclosure } from './components/LimitationsDisclosure';

export const ZosterWebpage: React.FC = () => {
  const explorerTabs: TabDefinition[] = zosterData.explorerTabs.map((tab) => ({
    id: tab.id,
    label: tab.label,
    badge: tab.badge,
    sublabel: tab.sublabel,
    content: (
      <div className="space-y-6">
        <div className="pb-5 border-b border-white/10">
          <span className="text-xs font-mono uppercase tracking-wider text-indigo-400">
            {tab.badge}
          </span>
          <h3 className="text-2xl font-bold text-white mt-1 mb-2">{tab.headline}</h3>
          <p className="text-sm text-gray-300 leading-relaxed max-w-4xl">{tab.summary}</p>
        </div>

        <ul className="space-y-4">
          {tab.highlights.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/10"
            >
              <CheckCircle2
                className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span className="text-sm text-gray-200 leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    ),
  }));

  return (
    <div className="min-h-screen bg-[#060A12] text-gray-100 font-sans selection:bg-indigo-500 selection:text-white overflow-x-hidden">
      <Header />

      {/* Hero Section */}
      <header className="relative pt-28 pb-16 px-6 border-b border-white/10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-950/35 via-[#060A12] to-[#060A12]">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
            <a
              href={`https://doi.org/${zosterData.titleBlock.doi}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider hover:bg-indigo-500/20 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {zosterData.titleBlock.journal} ({zosterData.titleBlock.year}) • DOI:{' '}
                {zosterData.titleBlock.doi}
              </span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={`https://pubmed.ncbi.nlm.nih.gov/${zosterData.titleBlock.pmid}/`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/15 text-gray-300 text-xs font-mono hover:bg-white/10 transition-colors"
            >
              <span>PMID: {zosterData.titleBlock.pmid}</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={`https://pmc.ncbi.nlm.nih.gov/articles/${zosterData.titleBlock.pmcid}/`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono hover:bg-emerald-500/20 transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{zosterData.titleBlock.pmcid} • N = 282,541 Adults</span>
            </a>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.12] max-w-5xl mx-auto">
            Shingles Vaccination Natural Experiment:{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-400">
              20% Lower Dementia Risk
            </span>
          </h1>

          <div className="max-w-4xl mx-auto bg-white/[0.03] border border-white/10 rounded-2xl p-6 md:p-8 text-left mb-6 shadow-2xl">
            <p className="text-base md:text-lg text-gray-200 leading-relaxed">
              {zosterData.titleBlock.summary}
            </p>
          </div>

          <p className="text-xs font-mono text-gray-400 max-w-3xl mx-auto">
            Authors: {zosterData.titleBlock.authors}
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-20">
        {/* Standardized Study Scorecard */}
        <StudyScorecard paperId="zoster-dementia" studyOverview={zosterData.studyOverview} />

        {/* Regression Discontinuity Visual + Accessible Summary Table */}
        <section aria-labelledby="rd-visual-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 block mb-2">
              Quasi-Randomization Across the 2 September 1933 Cutoff (Wales NHS SAIL)
            </span>
            <h2 id="rd-visual-heading" className="text-3xl font-bold text-white">
              Abrupt Vaccine Uptake Jump &amp; Causal Effect Estimates
            </h2>
          </div>

          {/* Visual Discontinuity Meter */}
          <figure className="bg-[#0B1220] border border-white/10 rounded-2xl p-6 md:p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-gray-400">Born 1 Wk BEFORE 2 Sept 1933 (Ineligible)</span>
                    <span className="text-gray-300 font-bold">0.01% Vaccinated</span>
                  </div>
                  <div className="w-full h-7 bg-black/50 rounded-lg border border-white/10 overflow-hidden">
                    <div className="h-full bg-slate-500" style={{ width: '1%' }} />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-indigo-300 font-semibold">
                      Born 1 Wk AFTER 2 Sept 1933 (Eligible)
                    </span>
                    <span className="text-indigo-300 font-bold">47.2% Vaccinated (p &lt; 0.001)</span>
                  </div>
                  <div className="w-full h-7 bg-black/50 rounded-lg border border-white/10 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-indigo-600 to-cyan-400 flex items-center justify-end pr-2"
                      style={{ width: '47.2%' }}
                    >
                      <span className="text-[11px] font-mono font-black text-slate-950">47.2%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-center">
                  <div className="text-3xl font-black text-indigo-300">-3.5 pp</div>
                  <div className="text-xs text-gray-300 mt-1">
                    Absolute 7-Yr Dementia Drop (95% CI 0.6–7.1; p = 0.019)
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center">
                  <div className="text-3xl font-black text-emerald-300">-20.0%</div>
                  <div className="text-xs text-gray-300 mt-1">
                    Relative Reduction Among Vaccinated (95% CI 6.5–33.4)
                  </div>
                </div>
              </div>
            </div>

            <figcaption className="text-xs text-gray-400 leading-relaxed pt-3 border-t border-white/10">
              First-stage vaccine discontinuity and two-stage least-squares Complier Average Causal
              Effect (CACE) from Eyting et al., Nature (2025). Among 282,541 dementia-free Welsh
              adults, 35,307 developed new dementia over 7 years; crossing the birthdate cutoff
              created an abrupt +47.2 pp surge in vaccination with balanced baseline health.
            </figcaption>
          </figure>

          {/* Accessible Keyboard-Scrollable Data Table */}
          <div
            tabIndex={0}
            role="region"
            aria-labelledby="zoster-table-caption"
            className="levl-table-region rounded-2xl border border-white/10 bg-[#0B1220]"
          >
            <table className="text-left text-xs md:text-sm">
              <caption
                id="zoster-table-caption"
                className="text-left px-6 py-4 text-sm font-bold text-white border-b border-white/10"
              >
                Causal Effect Estimates Across Regression Discontinuity &amp; DID-IV Specifications
              </caption>
              <thead className="bg-[#0F172A] text-gray-300 font-mono text-xs uppercase">
                <tr>
                  <th scope="col" className="px-6 py-3.5 border-b border-white/10">
                    Endpoint / Estimator
                  </th>
                  <th scope="col" className="px-6 py-3.5 border-b border-white/10">
                    Comparison
                  </th>
                  <th scope="col" className="px-6 py-3.5 border-b border-white/10">
                    Causal Effect Size
                  </th>
                  <th scope="col" className="px-6 py-3.5 border-b border-white/10">
                    95% CI &amp; Precision
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-gray-300">
                {zosterData.discontinuityStats.map((row) => (
                  <tr key={row.metric} className="hover:bg-white/[0.02]">
                    <th scope="row" className="px-6 py-4 font-semibold text-white">
                      {row.metric}
                    </th>
                    <td className="px-6 py-4 text-gray-400">
                      {row.ineligible} &rarr; {row.eligible}
                    </td>
                    <td className="px-6 py-4 font-mono font-bold text-indigo-300">{row.effect}</td>
                    <td className="px-6 py-4 font-mono text-xs text-gray-300">{row.ci}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Interactive Causal Inference & Mechanism Explorer */}
        <section aria-labelledby="zoster-explorer-heading" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 block mb-2">
                Causal Design, Mechanisms &amp; Stress Tests
              </span>
              <h2 id="zoster-explorer-heading" className="text-3xl font-bold text-white">
                How the Study Proved Causality &amp; Tested Biological Mechanisms
              </h2>
            </div>
            <p className="text-xs text-gray-400 max-w-md">
              Explore the four analytical pillars using the tabs below (all tabs remain searchable
              via browser Find-in-Page).
            </p>
          </div>

          <AccessibleTabs
            ariaLabel="Herpes Zoster Natural Experiment Analytical Pillars"
            tabs={explorerTabs}
            defaultTabId="natural_experiment"
            accentColor="indigo"
          />
        </section>

        {/* Key Findings Grid */}
        <section aria-labelledby="zoster-findings-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 block mb-2">
              Core Scientific Discoveries
            </span>
            <h2 id="zoster-findings-heading" className="text-3xl font-bold text-white">
              Key Findings from Eyting &amp; Geldsetzer (Nature 2025)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {zosterData.keyFindings.map((finding, idx) => (
              <div
                key={idx}
                className="bg-white/[0.02] border border-white/10 rounded-2xl p-6 hover:border-indigo-500/40 transition-colors"
              >
                <div className="flex items-center gap-2 text-xs font-mono text-indigo-400 mb-2">
                  {idx % 2 === 0 ? (
                    <Brain className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <TrendingDown className="w-4 h-4" aria-hidden="true" />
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
          paperTitle="Eyting et al. (Nature, 2025)"
          limitations={zosterData.limitations}
          accentColor="indigo"
        />

        {/* Standardized Conclusions & Related Research */}
        <ConclusionsSection
          paperId="zoster-dementia"
          conclusions={zosterData.conclusions}
          protocolImplications={zosterData.protocolImplications}
        />
      </main>

      <Footer />
    </div>
  );
};
