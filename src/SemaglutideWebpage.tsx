import React from 'react';
import {
  Activity,
  Brain,
  Dna,
  ExternalLink,
  Flame,
  FlaskConical,
  Scale,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import semaglutideData from './data/semaglutideData.json';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { StudyScorecard } from './components/StudyScorecard';
import { ConclusionsSection } from './components/ConclusionsSection';
import { AccessibleTabs, type TabDefinition } from './components/AccessibleTabs';
import { LimitationsDisclosure } from './components/LimitationsDisclosure';

export const SemaglutideWebpage: React.FC = () => {
  const maxDays = 900;

  const comparatorTabs: TabDefinition[] = semaglutideData.headToHeadArms.map((arm) => ({
    id: arm.id,
    label: arm.label,
    badge: arm.badge,
    sublabel: arm.sublabel,
    content: (
      <div className="space-y-6">
        <div className="pb-5 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
              {arm.badge}
            </span>
            <h3 className="text-2xl font-bold text-white mt-1">{arm.label}</h3>
            <p className="text-xs text-gray-400 mt-1">{arm.sublabel}</p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono self-start md:self-center">
            <Scale className="w-3.5 h-3.5" aria-hidden="true" />
            <span>5-Month Longitudinal Trial (n = 10/arm)</span>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10">
            <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2">
              Feeding Pattern &amp; Metabolic Cage Rhythm
            </h4>
            <p className="text-sm text-gray-300 leading-relaxed">{arm.feedingPattern}</p>
          </div>
          <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10">
            <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2">
              Body Composition &amp; Energy Expenditure
            </h4>
            <p className="text-sm text-gray-300 leading-relaxed">{arm.bodyComposition}</p>
          </div>
          <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10">
            <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 mb-2">
              Motor &amp; Muscle Function (Rotarod, Screen, Treadmill)
            </h4>
            <p className="text-sm text-gray-300 leading-relaxed">{arm.physicalFunction}</p>
          </div>
          <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10">
            <h4 className="text-xs font-mono uppercase tracking-wider text-fuchsia-400 mb-2">
              Cognition, Exploratory Drive &amp; Glucose Control
            </h4>
            <p className="text-sm text-gray-300 leading-relaxed">{arm.cognitionAndMetabolism}</p>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
          <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-300 mb-2">
            Cellular &amp; Molecular Aging Hallmarks
          </h4>
          <p className="text-sm text-gray-200 leading-relaxed">{arm.hallmarksSummary}</p>
        </div>
      </div>
    ),
  }));

  return (
    <div className="min-h-screen bg-[#060A12] text-gray-100 font-sans selection:bg-emerald-500 selection:text-white overflow-x-hidden">
      <Header />

      {/* Hero Section */}
      <header className="relative pt-28 pb-16 px-6 border-b border-white/10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-950/35 via-[#060A12] to-[#060A12]">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
            <a
              href={`https://doi.org/${semaglutideData.titleBlock.doi}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold uppercase tracking-wider hover:bg-emerald-500/20 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {semaglutideData.titleBlock.journal} ({semaglutideData.titleBlock.year}) • DOI:{' '}
                {semaglutideData.titleBlock.doi}
              </span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={`https://pubmed.ncbi.nlm.nih.gov/${semaglutideData.titleBlock.pmid}/`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/15 text-gray-300 text-xs font-mono hover:bg-white/10 transition-colors"
            >
              <span>PMID: {semaglutideData.titleBlock.pmid}</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={`https://pmc.ncbi.nlm.nih.gov/articles/${semaglutideData.titleBlock.pmcid}/`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono hover:bg-cyan-500/20 transition-colors"
            >
              <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{semaglutideData.titleBlock.pmcid} (Open Access)</span>
            </a>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.12] max-w-5xl mx-auto">
            Late-Life Semaglutide:{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
              +12.4% Mammalian Lifespan
            </span>{' '}
            &amp; Effects Beyond Caloric Restriction
          </h1>

          <div className="max-w-4xl mx-auto bg-white/[0.03] border border-white/10 rounded-2xl p-6 md:p-8 text-left mb-6 shadow-2xl">
            <p className="text-base md:text-lg text-gray-200 leading-relaxed">
              {semaglutideData.titleBlock.summary}
            </p>
          </div>

          <p className="text-xs font-mono text-gray-400 max-w-4xl mx-auto">
            Authors: {semaglutideData.titleBlock.authors}
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-20">
        {/* Standardized Study Scorecard */}
        <StudyScorecard
          paperId="semaglutide-lifespan"
          studyOverview={semaglutideData.studyOverview}
        />

        {/* Proportional Lifespan Visualization */}
        <section aria-labelledby="semaglutide-lifespan-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 block mb-2">
              Late-Life Survival Endpoint (Initiated at 20 Months of Age)
            </span>
            <h2 id="semaglutide-lifespan-heading" className="text-3xl font-bold text-white">
              Overall Median Lifespan vs. Remaining Survival From 20 Months
            </h2>
          </div>

          <figure className="bg-[#0B1220] border border-white/10 rounded-2xl p-6 md:p-8 space-y-6">
            <div className="space-y-6">
              {semaglutideData.lifespanComparison.map((row) => {
                const barWidthPct = Math.round((row.medianDays / maxDays) * 100);
                const treatmentStartPct = Math.round((608 / maxDays) * 100);
                const isSema = row.deltaDays > 0;
                return (
                  <div key={row.group} className="space-y-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-sm font-bold text-white">
                        {row.group}{' '}
                        <span className="text-xs font-mono text-gray-400">(n = {row.n})</span>
                      </span>
                      <span
                        className={`text-sm font-mono font-bold ${
                          isSema ? 'text-emerald-300' : 'text-gray-300'
                        }`}
                      >
                        {row.medianDays} days — {row.deltaPct}
                      </span>
                    </div>

                    <div className="w-full h-10 bg-black/50 rounded-xl border border-white/10 relative overflow-hidden flex items-center">
                      <div
                        className="absolute top-0 bottom-0 border-r-2 border-dashed border-amber-400/70 z-20 pointer-events-none"
                        style={{ left: `${treatmentStartPct}%` }}
                        aria-hidden="true"
                      />
                      <div
                        className={`h-full rounded-r-lg transition-all duration-500 flex items-center justify-end pr-3 ${
                          isSema
                            ? 'bg-gradient-to-r from-emerald-800 via-emerald-500 to-teal-300'
                            : 'bg-gradient-to-r from-slate-700 to-slate-500'
                        }`}
                        style={{ width: `${barWidthPct}%` }}
                      >
                        <span
                          className={`text-xs font-mono font-black ${
                            isSema ? 'text-slate-950' : 'text-white'
                          }`}
                        >
                          {row.medianDays} d
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-gray-400 leading-relaxed">
                      {row.note} (Remaining median survival after 20-mo onset: ~
                      {row.remainingFrom20MoDays} days.)
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10 text-xs font-mono text-gray-400">
              <span>0 days</span>
              <span className="text-amber-300">Dashed line: Treatment onset (~608 days / 20 mo)</span>
              <span>900 days axis</span>
            </div>

            <figcaption className="text-xs text-gray-400 leading-relaxed">
              Proportional median lifespan comparison in aged female C57BL/6 mice (Feng et al.,
              Nature 2026, Fig. 1a). Initiating 10 nmol/kg/day s.c. semaglutide at 20 months raised
              overall median lifespan by +92 days (+12.4%, 742 to 834 days; log-rank p = 5.7×10⁻⁶),
              representing a +68.7% extension in remaining median survival from treatment onset.
            </figcaption>

            <table className="sr-only">
              <caption>Late-Life Semaglutide Lifespan Comparison in Female C57BL/6 Mice</caption>
              <thead>
                <tr>
                  <th scope="col">Treatment Group</th>
                  <th scope="col">Sample Size</th>
                  <th scope="col">Overall Median Lifespan (Days)</th>
                  <th scope="col">Remaining Median Survival From 20 Mo (Days)</th>
                  <th scope="col">Change vs. Control</th>
                </tr>
              </thead>
              <tbody>
                {semaglutideData.lifespanComparison.map((row) => (
                  <tr key={row.group}>
                    <th scope="row">{row.group}</th>
                    <td>{row.n}</td>
                    <td>{row.medianDays}</td>
                    <td>{row.remainingFrom20MoDays}</td>
                    <td>{row.deltaPct}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </figure>
        </section>

        {/* Interactive 3-Arm Longitudinal Head-to-Head Explorer */}
        <section aria-labelledby="sema-vs-cr-heading" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 block mb-2">
                Direct Head-to-Head Comparison (20-Mo Female Mice, 5 Months)
              </span>
              <h2 id="sema-vs-cr-heading" className="text-3xl font-bold text-white">
                Semaglutide vs. Matched 24% Caloric Restriction vs. Controls
              </h2>
            </div>
            <p className="text-xs text-gray-400 max-w-md">
              Use the tabs (or Left/Right arrow keys) to compare feeding rhythms, energy
              expenditure, cognition, and molecular hallmarks across all three arms.
            </p>
          </div>

          <AccessibleTabs
            ariaLabel="Comparison of Semaglutide, Matched 24% Caloric Restriction, and Vehicle Control"
            tabs={comparatorTabs}
            defaultTabId="semaglutide"
            accentColor="emerald"
          />
        </section>

        {/* Multi-Hallmark Molecular Reprogramming Grid */}
        <section aria-labelledby="molecular-axis-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 block mb-2">
              3-Month Multi-Organ Mechanistic Cohort (Bone Marrow, Brain, Liver, Muscle, vWAT)
            </span>
            <h2 id="molecular-axis-heading" className="text-3xl font-bold text-white">
              Hallmarks of Aging &amp; Conserved Longevity Regulators Modulated
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {semaglutideData.molecularPathways.map((item, idx) => (
              <div
                key={item.axis}
                className="bg-white/[0.02] border border-white/10 rounded-2xl p-6 hover:border-emerald-500/40 transition-colors"
              >
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-wider">
                    {idx === 0 && <Brain className="w-4 h-4" aria-hidden="true" />}
                    {idx === 1 && <Flame className="w-4 h-4" aria-hidden="true" />}
                    {idx === 2 && <Activity className="w-4 h-4" aria-hidden="true" />}
                    {idx === 3 && <Dna className="w-4 h-4" aria-hidden="true" />}
                    <span>AXIS 0{idx + 1}</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[11px] font-semibold">
                    {item.direction}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.axis}</h3>
                <p className="text-sm text-gray-300 leading-relaxed">{item.details}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Key Findings Grid */}
        <section aria-labelledby="sema-findings-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 block mb-2">
              Core Scientific Discoveries
            </span>
            <h2 id="sema-findings-heading" className="text-3xl font-bold text-white">
              Key Findings from Feng &amp; Chen (Nature 2026)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {semaglutideData.keyFindings.map((finding, idx) => (
              <div
                key={idx}
                className="bg-white/[0.02] border border-white/10 rounded-2xl p-6 hover:border-emerald-500/40 transition-colors"
              >
                <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 mb-2">
                  <TrendingUp className="w-4 h-4" aria-hidden="true" />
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
          paperTitle="Feng et al. (Nature, 2026)"
          limitations={semaglutideData.limitations}
          accentColor="emerald"
        />

        {/* Standardized Conclusions & Related Research */}
        <ConclusionsSection
          paperId="semaglutide-lifespan"
          conclusions={semaglutideData.conclusions}
          protocolImplications={semaglutideData.protocolImplications}
        />
      </main>

      <Footer />
    </div>
  );
};
