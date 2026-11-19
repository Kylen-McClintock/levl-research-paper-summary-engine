import React from 'react';
import {
  Activity,
  ExternalLink,
  FlaskConical,
  Scale,
  Sparkles,
} from 'lucide-react';
import canaData from './data/canagliflozinData.json';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { StudyScorecard } from './components/StudyScorecard';
import { ConclusionsSection } from './components/ConclusionsSection';
import { AccessibleTabs, type TabDefinition } from './components/AccessibleTabs';
import { LimitationsDisclosure } from './components/LimitationsDisclosure';

export const CanagliflozinWebpage: React.FC = () => {
  const explorerTabs: TabDefinition[] = canaData.sexSiteExplorer.map((arm) => ({
    id: arm.id,
    label: arm.label,
    badge: arm.badge,
    sublabel: arm.sublabel,
    content: (
      <div className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-rose-400">
              {arm.pVal}
            </span>
            <h3 className="text-2xl font-bold text-white mt-1">{arm.label}</h3>
            <p className="text-sm text-gray-300 mt-2 max-w-3xl leading-relaxed">
              {arm.interpretation}
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <div className="px-4 py-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-center min-w-[120px]">
              <div className="text-2xl font-black text-rose-300">+{arm.medianDeltaPct}%</div>
              <div className="text-[11px] text-gray-300">Median Lifespan</div>
            </div>
            <div className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-center min-w-[120px]">
              <div className="text-2xl font-black text-white">+{arm.max90DeltaPct}%</div>
              <div className="text-[11px] text-gray-400">90th Percentile</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {arm.siteBreakdown.map((s) => (
            <div
              key={s.site}
              className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-1.5"
            >
              <div className="text-xs font-mono text-rose-300 uppercase tracking-wider">
                {s.site}
              </div>
              <div className="text-lg font-black text-white">{s.max90Delta}</div>
              <div className="text-xs font-mono text-gray-400">
                {s.logRankP} • {s.waSig}
              </div>
            </div>
          ))}
        </div>

        <div className="p-5 rounded-xl bg-rose-500/5 border border-rose-500/20">
          <h4 className="text-xs font-mono uppercase tracking-wider text-rose-300 mb-2">
            Pharmacokinetics, Body Composition &amp; Glycemic Profile
          </h4>
          <p className="text-sm text-gray-200 leading-relaxed">{arm.pkAndMetabolic}</p>
        </div>
      </div>
    ),
  }));

  return (
    <div className="min-h-screen bg-[#060A12] text-gray-100 font-sans selection:bg-rose-500 selection:text-white overflow-x-hidden">
      <Header />

      {/* Hero Section */}
      <header className="relative pt-28 pb-16 px-6 border-b border-white/10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-rose-950/35 via-[#060A12] to-[#060A12]">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
            <a
              href={`https://doi.org/${canaData.titleBlock.doi}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold uppercase tracking-wider hover:bg-rose-500/20 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {canaData.titleBlock.journal} ({canaData.titleBlock.year}) • DOI:{' '}
                {canaData.titleBlock.doi}
              </span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={`https://pubmed.ncbi.nlm.nih.gov/${canaData.titleBlock.pmid}/`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/15 text-gray-300 text-xs font-mono hover:bg-white/10 transition-colors"
            >
              <span>PMID: {canaData.titleBlock.pmid}</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={`https://pmc.ncbi.nlm.nih.gov/articles/${canaData.titleBlock.pmcid}/`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono hover:bg-amber-500/20 transition-colors"
            >
              <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{canaData.titleBlock.pmcid} • 3-Site NIA ITP</span>
            </a>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.12] max-w-5xl mx-auto">
            Canagliflozin (SGLT2 Inhibitor):{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-amber-300 to-cyan-400">
              +14% Male Median Lifespan
            </span>{' '}
            Across 3 NIA ITP Sites
          </h1>

          <div className="max-w-4xl mx-auto bg-white/[0.03] border border-white/10 rounded-2xl p-6 md:p-8 text-left mb-6 shadow-2xl">
            <p className="text-base md:text-lg text-gray-200 leading-relaxed">
              {canaData.titleBlock.summary}
            </p>
          </div>

          <p className="text-xs font-mono text-gray-400 max-w-4xl mx-auto">
            Authors: {canaData.titleBlock.authors}
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-20">
        {/* Standardized Study Scorecard */}
        <StudyScorecard paperId="canagliflozin-itp" studyOverview={canaData.studyOverview} />

        {/* Interactive Sex, Multi-Site & Peak-Glucose Explorer */}
        <section aria-labelledby="cana-explorer-heading" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-rose-400 block mb-2">
                NIA Interventions Testing Program (UM-HET3 Genetically Heterogeneous Mice)
              </span>
              <h2 id="cana-explorer-heading" className="text-3xl font-bold text-white">
                Male Survival Replication, Female Paradox &amp; Peak-Glucose Mechanism
              </h2>
            </div>
            <p className="text-xs text-gray-400 max-w-md">
              Explore pooled and site-specific survival across TJL, UM, and UT alongside how
              canagliflozin compares with acarbose and 17α-estradiol.
            </p>
          </div>

          <AccessibleTabs
            ariaLabel="Canagliflozin NIA ITP Survival and Mechanism Explorer"
            tabs={explorerTabs}
            defaultTabId="males_pooled"
            accentColor="rose"
          />
        </section>

        {/* Sex-Dimorphism Pharmacokinetic & Metabolic Paradox Table */}
        <section aria-labelledby="cana-table-heading" className="space-y-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-rose-400 block mb-2">
              Sex-Stratified Survival, Drug Exposure &amp; Body Composition
            </span>
            <h2 id="cana-table-heading" className="text-2xl md:text-3xl font-bold text-white">
              The Sexual Dimorphism Paradox at 180 ppm Canagliflozin
            </h2>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="cana-table-caption"
            className="levl-table-region rounded-2xl border border-white/10 bg-[#0B1220]"
          >
            <table className="text-left text-xs md:text-sm">
              <caption
                id="cana-table-caption"
                className="text-left px-6 py-4 text-xs text-gray-400 border-b border-white/10"
              >
                Verbatim primary measurements from Miller et al., JCI Insight (2020): females
                accumulated 3.7× higher plasma drug levels and lost 41% fat mass without lifespan
                extension, whereas males extended both median (+14%) and 90th-percentile (+9%)
                lifespan.
              </caption>
              <thead className="bg-[#0F172A] text-gray-300 font-mono text-xs uppercase">
                <tr>
                  <th scope="col" className="px-5 py-3.5 border-b border-white/10">
                    Endpoint / Measurement
                  </th>
                  <th scope="col" className="px-5 py-3.5 border-b border-white/10">
                    Male UM-HET3 Mice
                  </th>
                  <th scope="col" className="px-5 py-3.5 border-b border-white/10">
                    Female UM-HET3 Mice
                  </th>
                  <th scope="col" className="px-5 py-3.5 border-b border-white/10">
                    Biological Implication
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-gray-300 text-xs">
                {canaData.pkComparisonTable.map((row) => (
                  <tr key={row.metric} className="hover:bg-white/[0.02]">
                    <th scope="row" className="px-5 py-3.5 font-semibold text-white">
                      {row.metric}
                    </th>
                    <td className="px-5 py-3.5 font-mono text-rose-300 font-bold">{row.males}</td>
                    <td className="px-5 py-3.5 font-mono text-amber-300">{row.females}</td>
                    <td className="px-5 py-3.5 text-gray-300">{row.implication}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Key Findings Grid */}
        <section aria-labelledby="cana-findings-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-rose-400 block mb-2">
              Core Scientific Discoveries
            </span>
            <h2 id="cana-findings-heading" className="text-3xl font-bold text-white">
              Key Findings from Miller &amp; NIA ITP (JCI Insight 2020)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {canaData.keyFindings.map((finding, idx) => (
              <div
                key={idx}
                className="bg-white/[0.02] border border-white/10 rounded-2xl p-6 hover:border-rose-500/40 transition-colors"
              >
                <div className="flex items-center gap-2 text-xs font-mono text-rose-400 mb-2">
                  {idx % 2 === 0 ? (
                    <Scale className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Activity className="w-4 h-4" aria-hidden="true" />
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
          paperTitle="Miller et al. (JCI Insight, 2020)"
          limitations={canaData.limitations}
          accentColor="rose"
        />

        {/* Standardized Conclusions & Related Research */}
        <ConclusionsSection
          paperId="canagliflozin-itp"
          conclusions={canaData.conclusions}
          protocolImplications={canaData.protocolImplications}
        />
      </main>

      <Footer />
    </div>
  );
};
