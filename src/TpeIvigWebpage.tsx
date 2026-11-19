import React from 'react';
import {
  Activity,
  Droplets,
  ExternalLink,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import tpeData from './data/tpeIvigData.json';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { StudyScorecard } from './components/StudyScorecard';
import { ConclusionsSection } from './components/ConclusionsSection';
import { AccessibleTabs, type TabDefinition } from './components/AccessibleTabs';
import { LimitationsDisclosure } from './components/LimitationsDisclosure';

export const TpeIvigWebpage: React.FC = () => {
  const regimenTabs: TabDefinition[] = tpeData.regimenArms.map((arm) => ({
    id: arm.id,
    label: arm.label,
    badge: arm.badge,
    sublabel: arm.sublabel,
    content: (
      <div className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-cyan-400">
              {arm.n}
            </span>
            <h3 className="text-2xl font-bold text-white mt-1">{arm.label}</h3>
            <p className="text-xs text-gray-400 mt-1">{arm.schedule}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="px-4 py-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-center min-w-[160px]">
              <div className="text-2xl font-black text-cyan-300">
                {arm.meanClockDelta === 0 ? '0.00 yr' : `${arm.meanClockDelta} yr`}
              </div>
              <div className="text-[11px] text-gray-300">Mean 35-Clock Δ (TP2)</div>
            </div>
            <div className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-left min-w-[200px]">
              <div className="text-xs font-mono text-emerald-300 font-semibold">
                {arm.fdrVsSham}
              </div>
              <div className="text-xs text-gray-400 mt-1">{arm.systemsAgeDelta}</div>
              <div className="text-[11px] font-mono text-gray-500 mt-0.5">
                {arm.sigClocksCount}
              </div>
            </div>
          </div>
        </div>

        {/* Proportional Clock Bar Breakdown */}
        <div className="space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-gray-300">
            Selected Individual Clock Deltas at Time Point 2 (Pre-Session 4, Mean Years Δ)
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {arm.topClocks.map((c) => {
              const absMax = 10.5;
              const widthPct = Math.min(100, Math.max(4, Math.round((Math.abs(c.delta) / absMax) * 100)));
              const isRejuvenating = c.delta < 0;
              return (
                <div
                  key={c.clock}
                  className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-white">{c.clock}</span>
                    <span
                      className={`font-mono font-bold ${
                        isRejuvenating ? 'text-cyan-300' : 'text-amber-300'
                      }`}
                    >
                      {c.delta > 0 ? `+${c.delta.toFixed(2)}` : c.delta.toFixed(2)} yr
                      <span className="text-gray-500 font-normal"> (±{c.sd})</span>
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-black/50 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        isRejuvenating
                          ? 'bg-gradient-to-r from-cyan-500 to-emerald-400'
                          : 'bg-amber-400/70'
                      }`}
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                  <div className="text-[11px] font-mono text-gray-400">{c.vsShamFdr}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-2">
          <div className="lg:col-span-2 p-5 rounded-xl bg-cyan-500/5 border border-cyan-500/20">
            <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-300 mb-2">
              Multi-Omic &amp; Cytomic Mechanistic Profile
            </h4>
            <p className="text-sm text-gray-200 leading-relaxed">{arm.omicsSignature}</p>
          </div>
          <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 flex flex-col justify-center">
            <h4 className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-2">
              Baseline Responder Classification
            </h4>
            <p className="text-base font-bold text-white">{arm.responderAuc}</p>
            <p className="text-xs text-gray-400 mt-1">
              Derived from 57 pre-treatment clinical lab markers (10-fold cross-validated Elastic Net).
            </p>
          </div>
        </div>
      </div>
    ),
  }));

  return (
    <div className="min-h-screen bg-[#060A12] text-gray-100 font-sans selection:bg-cyan-500 selection:text-white overflow-x-hidden">
      <Header />

      {/* Hero Section */}
      <header className="relative pt-28 pb-16 px-6 border-b border-white/10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-950/35 via-[#060A12] to-[#060A12]">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
            <a
              href={`https://doi.org/${tpeData.titleBlock.doi}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider hover:bg-cyan-500/20 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {tpeData.titleBlock.journal} ({tpeData.titleBlock.year}) • DOI:{' '}
                {tpeData.titleBlock.doi}
              </span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={`https://pubmed.ncbi.nlm.nih.gov/${tpeData.titleBlock.pmid}/`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/15 text-gray-300 text-xs font-mono hover:bg-white/10 transition-colors"
            >
              <span>PMID: {tpeData.titleBlock.pmid}</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={`https://pmc.ncbi.nlm.nih.gov/articles/${tpeData.titleBlock.pmcid}/`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono hover:bg-emerald-500/20 transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{tpeData.titleBlock.nct} • {tpeData.titleBlock.pmcid}</span>
            </a>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.12] max-w-5xl mx-auto">
            Therapeutic Plasma Exchange + IVIG:{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400">
              -2.61 Years Biological Age
            </span>{' '}
            in Sham-Controlled RCT
          </h1>

          <div className="max-w-4xl mx-auto bg-white/[0.03] border border-white/10 rounded-2xl p-6 md:p-8 text-left mb-6 shadow-2xl">
            <p className="text-base md:text-lg text-gray-200 leading-relaxed">
              {tpeData.titleBlock.summary}
            </p>
          </div>

          <p className="text-xs font-mono text-gray-400 max-w-4xl mx-auto">
            Authors: {tpeData.titleBlock.authors}
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-20">
        {/* Standardized Study Scorecard */}
        <StudyScorecard paperId="tpe-ivig-rct" studyOverview={tpeData.studyOverview} />

        {/* Interactive 4-Arm Regimen & Organ-Clock Explorer */}
        <section aria-labelledby="tpe-regimen-heading" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 block mb-2">
                4-Arm Single-Blinded Sham-Controlled Trial (n = 42 Completers)
              </span>
              <h2 id="tpe-regimen-heading" className="text-3xl font-bold text-white">
                Compare TPE Regimens, Organ-System Clocks &amp; Cytomic Shifts
              </h2>
            </div>
            <p className="text-xs text-gray-400 max-w-md">
              Inspect verbatim Time Point 2 (pre-session 4) epigenetic deltas from Tables 3 &amp; 4
              across all four study arms.
            </p>
          </div>

          <AccessibleTabs
            ariaLabel="Therapeutic Plasma Exchange Trial Arms"
            tabs={regimenTabs}
            defaultTabId="tpe_ivig"
            accentColor="cyan"
          />
        </section>

        {/* Verbatim Table 3 & 4 Cross-Arm Summary Table */}
        <section aria-labelledby="tpe-table-heading" className="space-y-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 block mb-2">
              Verbatim Primary Data (Tables 3 &amp; 4 — Time Point 2 Minus Baseline)
            </span>
            <h2 id="tpe-table-heading" className="text-2xl md:text-3xl font-bold text-white">
              Cross-Arm Biological Age Acceleration Changes (Mean Years ± SD)
            </h2>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="tpe-table-caption"
            className="levl-table-region rounded-2xl border border-white/10 bg-[#0B1220]"
          >
            <table className="text-left text-xs md:text-sm">
              <caption
                id="tpe-table-caption"
                className="text-left px-6 py-4 text-xs text-gray-400 border-b border-white/10"
              >
                Negative values indicate biological age deceleration from baseline (TP1) to
                pre-session 4 (TP2). Note: Between-group FDR values (Table 4) compare Bi-weekly TPE
                + IVIG vs. Sham across 36 clocks; no differences vs. Sham persisted at TP3.
              </caption>
              <thead className="bg-[#0F172A] text-gray-300 font-mono text-xs uppercase">
                <tr>
                  <th scope="col" className="px-5 py-3.5 border-b border-white/10">
                    Epigenetic / Systems Clock
                  </th>
                  <th scope="col" className="px-5 py-3.5 border-b border-white/10">
                    Bi-Weekly TPE + IVIG
                  </th>
                  <th scope="col" className="px-5 py-3.5 border-b border-white/10">
                    Monthly TPE
                  </th>
                  <th scope="col" className="px-5 py-3.5 border-b border-white/10">
                    Bi-Weekly TPE
                  </th>
                  <th scope="col" className="px-5 py-3.5 border-b border-white/10">
                    Sham Placebo
                  </th>
                  <th scope="col" className="px-5 py-3.5 border-b border-white/10">
                    IVIG vs. Sham FDR
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-gray-300 font-mono text-xs">
                {tpeData.table3Summary.map((row) => (
                  <tr key={row.clock} className="hover:bg-white/[0.02]">
                    <th scope="row" className="px-5 py-3.5 font-sans font-semibold text-white">
                      {row.clock}
                    </th>
                    <td className="px-5 py-3.5 text-cyan-300 font-bold">{row.tpeIvig}</td>
                    <td className="px-5 py-3.5 text-emerald-300">{row.monthlyTpe}</td>
                    <td className="px-5 py-3.5 text-gray-300">{row.biweeklyTpe}</td>
                    <td className="px-5 py-3.5 text-gray-400">{row.sham}</td>
                    <td className="px-5 py-3.5 text-white">{row.fdrIvigVsSham}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Key Findings Grid */}
        <section aria-labelledby="tpe-findings-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 block mb-2">
              Core Scientific Discoveries
            </span>
            <h2 id="tpe-findings-heading" className="text-3xl font-bold text-white">
              Key Findings from Fuentealba, Kiprov &amp; Furman (Aging Cell 2025)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tpeData.keyFindings.map((finding, idx) => (
              <div
                key={idx}
                className="bg-white/[0.02] border border-white/10 rounded-2xl p-6 hover:border-cyan-500/40 transition-colors"
              >
                <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-2">
                  {idx % 2 === 0 ? (
                    <Droplets className="w-4 h-4" aria-hidden="true" />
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
          paperTitle="Fuentealba et al. (Aging Cell, 2025)"
          limitations={tpeData.limitations}
          accentColor="cyan"
        />

        {/* Standardized Conclusions & Related Research */}
        <ConclusionsSection
          paperId="tpe-ivig-rct"
          conclusions={tpeData.conclusions}
          protocolImplications={tpeData.protocolImplications}
        />
      </main>

      <Footer />
    </div>
  );
};
