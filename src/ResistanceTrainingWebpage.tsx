import React from 'react';
import {
  Activity,
  BarChart3,
  Dumbbell,
  ExternalLink,
  FlaskConical,
  HeartPulse,
  Sparkles,
  TrendingDown,
} from 'lucide-react';
import resData from './data/resistanceTrainingData.json';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { StudyScorecard } from './components/StudyScorecard';
import { ConclusionsSection } from './components/ConclusionsSection';
import { AccessibleTabs, type TabDefinition } from './components/AccessibleTabs';
import { LimitationsDisclosure } from './components/LimitationsDisclosure';

export const ResistanceTrainingWebpage: React.FC = () => {
  const maxRiskDrop = 50; // 50% scale for Strength Alone vs Combined bars

  // Unitless SVG coordinate mapper for dose-response spline panels (0–150 min/wk; RR 0.70–1.05)
  const chartW = 560;
  const chartH = 210;
  const padL = 52;
  const padR = 24;
  const padT = 20;
  const padB = 34;

  const mapX = (min: number) => padL + (min / 150) * (chartW - padL - padR);
  const mapY = (rr: number) => padT + ((1.05 - rr) / (1.05 - 0.7)) * (chartH - padT - padB);

  const doseTabs: TabDefinition[] = resData.doseResponseCurves.map((curve) => {
    const polylinePoints = curve.points
      .map((pt) => `${mapX(pt.min).toFixed(1)},${mapY(pt.rr).toFixed(1)}`)
      .join(' ');
    const optPoint =
      curve.points.find((p) => p.min === curve.optimalMinutes) || curve.points[2];

    return {
      id: curve.id,
      label: curve.label,
      badge: curve.badge,
      sublabel: curve.sublabel,
      content: (
        <div className="space-y-6">
          <div className="pb-5 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-orange-400">
                {curve.shape} • Restricted Cubic Spline
              </span>
              <h3 className="text-2xl font-bold text-white mt-1">{curve.label}</h3>
              <p className="text-xs text-gray-400 mt-1">{curve.casesParticipants}</p>
            </div>
            <div className="px-4 py-2.5 rounded-xl bg-orange-500/10 border border-orange-500/30 self-start md:self-center">
              <div className="text-[11px] font-mono uppercase text-orange-300">
                Peak / Nadir Dose
              </div>
              <div className="text-lg font-black text-white">
                {curve.optimalMinutes} min/wk{' '}
                <span className="text-sm font-mono text-orange-300">
                  (RR {curve.nadirRr.toFixed(2)})
                </span>
              </div>
            </div>
          </div>

          <figure className="rounded-xl bg-black/40 border border-white/10 p-4 md:p-6 space-y-4">
            <svg
              viewBox={`0 0 ${chartW} ${chartH}`}
              className="w-full h-auto max-h-[260px]"
              role="img"
              aria-label={`${curve.label} non-linear dose-response curve across weekly resistance training minutes`}
            >
              {/* Horizontal RR gridlines */}
              {[1.0, 0.9, 0.8, 0.75].map((rrVal) => {
                const y = mapY(rrVal);
                return (
                  <g key={rrVal}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={chartW - padR}
                      y2={y}
                      stroke={rrVal === 1.0 ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.08)'}
                      strokeDasharray={rrVal === 1.0 ? '4 4' : undefined}
                      strokeWidth="1"
                      vectorEffect="non-scaling-stroke"
                    />
                    <text
                      x={padL - 8}
                      y={y + 4}
                      textAnchor="end"
                      fill="#9ca3af"
                      fontSize="11"
                      fontFamily="monospace"
                    >
                      {rrVal.toFixed(2)}
                    </text>
                  </g>
                );
              })}

              {/* Vertical minute ticks */}
              {[0, 30, 60, 90, 120, 150].map((m) => {
                const x = mapX(m);
                return (
                  <g key={m}>
                    <line
                      x1={x}
                      y1={padT}
                      x2={x}
                      y2={chartH - padB}
                      stroke="rgba(255,255,255,0.05)"
                      strokeWidth="1"
                      vectorEffect="non-scaling-stroke"
                    />
                    <text
                      x={x}
                      y={chartH - 12}
                      textAnchor="middle"
                      fill="#9ca3af"
                      fontSize="11"
                      fontFamily="monospace"
                    >
                      {m}m
                    </text>
                  </g>
                );
              })}

              {/* Spline polyline */}
              <polyline
                fill="none"
                stroke="#fb923c"
                strokeWidth="3"
                vectorEffect="non-scaling-stroke"
                points={polylinePoints}
              />

              {/* Data nodes */}
              {curve.points.map((pt) => {
                const isOpt = pt.min === optPoint.min;
                return (
                  <circle
                    key={pt.min}
                    cx={mapX(pt.min)}
                    cy={mapY(pt.rr)}
                    r={isOpt ? 5.5 : 3.5}
                    fill={isOpt ? '#fb923c' : '#0b1220'}
                    stroke="#fb923c"
                    strokeWidth="2"
                  />
                );
              })}
            </svg>

            <figcaption className="text-xs text-gray-400">
              Illustrative restricted cubic spline trajectory anchored to reported key reference
              points in Momma et al. (2022) Fig. 4 (baseline RR = 1.00 at 0 min/wk; nadir RR{' '}
              {curve.nadirRr.toFixed(2)} [95% CI {curve.nadirCi}] at {curve.optimalMinutes}{' '}
              min/wk; favorable range: {curve.benefitCutoff}).
            </figcaption>

            <table className="sr-only">
              <caption>{curve.label} dose-response reference points</caption>
              <thead>
                <tr>
                  <th scope="col">Weekly Minutes</th>
                  <th scope="col">Relative Risk (RR)</th>
                </tr>
              </thead>
              <tbody>
                {curve.points.map((pt) => (
                  <tr key={pt.min}>
                    <th scope="row">{pt.min} min/week</th>
                    <td>{pt.rr.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </figure>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
              <div className="text-xs font-mono uppercase text-orange-300 mb-1">
                Favorable Dose Window
              </div>
              <div className="text-sm font-semibold text-white">{curve.benefitCutoff}</div>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
              <div className="text-xs font-mono uppercase text-cyan-300 mb-1">Nadir 95% CI</div>
              <div className="text-sm font-semibold text-white">
                RR {curve.nadirRr.toFixed(2)} ({curve.nadirCi})
              </div>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
              <div className="text-xs font-mono uppercase text-amber-300 mb-1">GRADE Certainty</div>
              <div className="text-xs text-gray-300 leading-snug">{curve.grade}</div>
            </div>
          </div>

          <p className="text-sm text-gray-300 leading-relaxed max-w-[75ch]">
            {curve.interpretation}
          </p>
        </div>
      ),
    };
  });

  return (
    <div className="min-h-screen bg-[#060A12] text-gray-100 font-sans selection:bg-orange-500 selection:text-white overflow-x-hidden">
      <Header />

      {/* Hero Section */}
      <header className="relative pt-28 pb-16 px-6 border-b border-white/10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-orange-950/35 via-[#060A12] to-[#060A12]">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
            <a
              href={`https://doi.org/${resData.titleBlock.doi}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-300 text-xs font-semibold uppercase tracking-wider hover:bg-orange-500/20 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {resData.titleBlock.journal} ({resData.titleBlock.year}) • DOI:{' '}
                {resData.titleBlock.doi}
              </span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={`https://pubmed.ncbi.nlm.nih.gov/${resData.titleBlock.pmid}/`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/15 text-gray-300 text-xs font-mono hover:bg-white/10 transition-colors"
            >
              <span>PMID: {resData.titleBlock.pmid}</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={`https://pmc.ncbi.nlm.nih.gov/articles/${resData.titleBlock.pmcid}/`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono hover:bg-cyan-500/20 transition-colors"
            >
              <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{resData.titleBlock.pmcid} (Open Access)</span>
            </a>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.12] max-w-5xl mx-auto">
            Muscle-Strengthening Activities:{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-yellow-300">
              30–60 Min/Wk Peak
            </span>{' '}
            &amp; -40% Combined Mortality
          </h1>

          <div className="max-w-4xl mx-auto bg-white/[0.03] border border-white/10 rounded-2xl p-6 md:p-8 text-left mb-6 shadow-2xl">
            <p className="text-base md:text-lg text-gray-200 leading-relaxed">
              {resData.titleBlock.summary}
            </p>
          </div>

          <p className="text-xs font-mono text-gray-400 max-w-4xl mx-auto">
            Authors: {resData.titleBlock.authors}
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-20">
        {/* Standardized Study Scorecard */}
        <StudyScorecard paperId="resistance-mortality" studyOverview={resData.studyOverview} />

        {/* Proportional Bar Chart: Strength Alone vs Combined Strength + Aerobic */}
        <section aria-labelledby="resistance-bars-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-orange-400 inline-flex items-center gap-1.5 mb-2">
              <BarChart3 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Pooled Relative Risk Reductions (Figs. 2 &amp; 5)</span>
            </span>
            <h2 id="resistance-bars-heading" className="text-3xl font-bold text-white">
              Strength Training Alone vs. Combined Strength + Aerobic Activity
            </h2>
          </div>

          <figure className="bg-[#0A0F1D]/80 border border-white/10 rounded-2xl p-6 md:p-8 space-y-5">
            {resData.comparisonBars.map((row, idx) => {
              const alonePct = (row.strengthAloneDrop / maxRiskDrop) * 100;
              const combPct = row.combinedDrop ? (row.combinedDrop / maxRiskDrop) * 100 : 0;
              return (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-white">{row.outcome}</h3>
                    <span className="text-xs font-mono text-gray-400">
                      Adjusted for aerobic activity in all standalone cohorts
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-gray-300">
                          Muscle-Strengthening Alone ({row.strengthAloneCi})
                        </span>
                        <span className="font-mono font-bold text-orange-300">
                          -{row.strengthAloneDrop}% (RR {row.strengthAloneRr.toFixed(2)})
                        </span>
                      </div>
                      <div className="h-3 rounded-full bg-white/5 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-orange-400"
                          style={{ width: `${alonePct}%` }}
                        />
                      </div>
                    </div>

                    {row.combinedDrop !== null && row.combinedRr !== null ? (
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-gray-200 font-medium">
                            Combined Strength + Aerobic vs. Neither ({row.combinedCi})
                          </span>
                          <span className="font-mono font-bold text-emerald-300">
                            -{row.combinedDrop}% (RR {row.combinedRr.toFixed(2)})
                          </span>
                        </div>
                        <div className="h-3 rounded-full bg-white/5 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-emerald-400"
                            style={{ width: `${combPct}%` }}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="text-xs text-gray-400 italic">{row.combinedCi}</div>
                    )}
                  </div>
                </div>
              );
            })}

            <figcaption className="text-xs text-gray-400 pt-2 border-t border-white/10">
              Proportional risk-reduction bars linearly scaled to a 50% maximum axis. All standalone
              relative risks reflect random-effects DerSimonian–Laird pooling of any vs. no
              muscle-strengthening activity independent of aerobic activity.
            </figcaption>

            <table className="sr-only">
              <caption>Relative risk reductions for strength alone versus strength plus aerobic</caption>
              <thead>
                <tr>
                  <th scope="col">Outcome</th>
                  <th scope="col">Strength Alone RR</th>
                  <th scope="col">Combined Strength + Aerobic RR</th>
                </tr>
              </thead>
              <tbody>
                {resData.comparisonBars.map((r, i) => (
                  <tr key={i}>
                    <th scope="row">{r.outcome}</th>
                    <td>
                      RR {r.strengthAloneRr.toFixed(2)} (-{r.strengthAloneDrop}%)
                    </td>
                    <td>
                      {r.combinedRr !== null
                        ? `RR ${r.combinedRr.toFixed(2)} (-${r.combinedDrop}%)`
                        : 'Not pooled'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </figure>
        </section>

        {/* Interactive J-Shaped vs L-Shaped Dose-Response Explorer */}
        <section aria-labelledby="resistance-dose-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-orange-400 inline-flex items-center gap-1.5 mb-2">
              <TrendingDown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Dose–Response Meta-Analysis (Fig. 4)</span>
            </span>
            <h2 id="resistance-dose-heading" className="text-3xl font-bold text-white">
              J-Shaped Mortality Curves vs. L-Shaped Diabetes Curve
            </h2>
          </div>

          <AccessibleTabs
            ariaLabel="Dose-response curves by health outcome"
            tabs={doseTabs}
            accentColor="orange"
          />
        </section>

        {/* Scrollable Full Quantitative Meta-Analysis Table */}
        <section aria-labelledby="resistance-table-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-orange-400 inline-flex items-center gap-1.5 mb-2">
              <HeartPulse className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Complete GRADE Evidence Summary (Table 1)</span>
            </span>
            <h2 id="resistance-table-heading" className="text-3xl font-bold text-white">
              Quantitative Summary Across All 9 Meta-Analyzed Endpoints
            </h2>
          </div>

          <div
            className="levl-table-region rounded-2xl border border-white/10 bg-[#0A0F1D]/80"
            tabIndex={0}
            role="region"
            aria-label="Full meta-analysis quantitative results"
          >
            <table className="w-full min-w-[820px] text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03] text-xs uppercase tracking-wider text-gray-400">
                  <th scope="col" className="px-4 py-3.5">
                    Outcome
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    Studies &amp; Sample
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    Any vs. None (95% CI)
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    I²
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    Dose–Response Optimum
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    + Aerobic
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    GRADE
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {resData.summaryTable.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02]">
                    <th scope="row" className="px-4 py-4 font-semibold text-white align-top">
                      {row.outcome}
                    </th>
                    <td className="px-4 py-4 text-xs text-gray-300 align-top">{row.studies}</td>
                    <td className="px-4 py-4 font-mono text-xs text-orange-300 font-semibold align-top">
                      {row.anyVsNone}
                    </td>
                    <td className="px-4 py-4 font-mono text-xs text-gray-400 align-top">
                      {row.i2}
                    </td>
                    <td className="px-4 py-4 text-xs text-gray-300 align-top">{row.doseOptimum}</td>
                    <td className="px-4 py-4 font-mono text-xs text-emerald-300 align-top">
                      {row.combined}
                    </td>
                    <td className="px-4 py-4 text-xs text-amber-300 font-medium align-top">
                      {row.grade}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Key Findings Grid */}
        <section aria-labelledby="resistance-findings-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-orange-400 inline-flex items-center gap-1.5 mb-2">
              <Dumbbell className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Evidence Highlights</span>
            </span>
            <h2 id="resistance-findings-heading" className="text-3xl font-bold text-white">
              Key Findings
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {resData.keyFindings.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-orange-500/40 transition-colors"
              >
                <div className="flex items-center gap-2 text-orange-400 text-xs font-mono uppercase tracking-wider mb-2">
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
          paperTitle="Momma et al. (2022)"
          limitations={resData.limitations}
          accentColor="orange"
        />

        {/* Standardized Conclusions & Related Research */}
        <ConclusionsSection
          paperId="resistance-mortality"
          conclusions={resData.conclusions}
          protocolImplications={resData.protocolImplications}
        />
      </main>

      <Footer />
    </div>
  );
};
