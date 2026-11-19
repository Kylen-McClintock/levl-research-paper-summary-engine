import React from 'react';
import {
  Activity,
  Award,
  ExternalLink,
  FlaskConical,
  HeartPulse,
  Leaf,
  Salad,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import dietData from './data/dietPatternsData.json';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { StudyScorecard } from './components/StudyScorecard';
import { ConclusionsSection } from './components/ConclusionsSection';
import { AccessibleTabs, type TabDefinition } from './components/AccessibleTabs';
import { LimitationsDisclosure } from './components/LimitationsDisclosure';

export const DietPatternsWebpage: React.FC = () => {
  const maxHealthyPct = 15;

  const domainTabs: TabDefinition[] = dietData.healthyAgingDomains.map((dom) => ({
    id: dom.id,
    label: dom.label.replace(' (All 5 Criteria)', ''),
    badge: `${dom.achievedPct}% Achieved`,
    sublabel: `Top: ${dom.topDiet.split(' ')[0]}`,
    content: (
      <div className="space-y-6">
        <div className="pb-5 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
              30-Year Healthy Aging Domain • N = 105,015
            </span>
            <h3 className="text-2xl font-bold text-white mt-1">{dom.label}</h3>
            <p className="text-xs text-gray-400 mt-1">{dom.cohortSplit}</p>
          </div>
          <div className="px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 self-start md:self-center">
            <div className="text-[11px] font-mono uppercase text-emerald-300">Achieved Domain</div>
            <div className="text-xl font-black text-white">
              {dom.achievedCount.toLocaleString()}{' '}
              <span className="text-sm font-semibold text-emerald-300">({dom.achievedPct}%)</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
            <div className="text-xs font-mono uppercase tracking-wider text-emerald-300 mb-1">
              #1 Best Dietary Pattern
            </div>
            <div className="text-lg font-bold text-white">{dom.topDiet}</div>
            <div className="text-sm font-mono font-bold text-emerald-300 mt-1">{dom.topOr}</div>
          </div>
          <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10">
            <div className="text-xs font-mono uppercase tracking-wider text-amber-300 mb-1">
              Weakest of 8 Patterns
            </div>
            <div className="text-sm font-semibold text-gray-200 mt-1">{dom.lowestDiet}</div>
            <p className="text-xs text-gray-400 mt-2">
              All 8 healthy dietary patterns remained statistically significant (P &lt; 0.0001).
            </p>
          </div>
          <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10">
            <div className="text-xs font-mono uppercase tracking-wider text-cyan-300 mb-1">
              Endpoint Assessment
            </div>
            <p className="text-xs text-gray-300 leading-relaxed mt-1">{dom.definition}</p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-sm text-gray-200 leading-relaxed">
          <strong className="text-emerald-300">Key Takeaway:</strong> {dom.age75Note}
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
              href={`https://doi.org/${dietData.titleBlock.doi}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold uppercase tracking-wider hover:bg-emerald-500/20 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {dietData.titleBlock.journal} ({dietData.titleBlock.year}) • DOI:{' '}
                {dietData.titleBlock.doi}
              </span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={`https://pubmed.ncbi.nlm.nih.gov/${dietData.titleBlock.pmid}/`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/15 text-gray-300 text-xs font-mono hover:bg-white/10 transition-colors"
            >
              <span>PMID: {dietData.titleBlock.pmid}</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={`https://pmc.ncbi.nlm.nih.gov/articles/${dietData.titleBlock.pmcid}/`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono hover:bg-cyan-500/20 transition-colors"
            >
              <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{dietData.titleBlock.pmcid} (Open Access)</span>
            </a>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.12] max-w-5xl mx-auto">
            Optimal Dietary Patterns for{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
              Healthy Aging
            </span>{' '}
            Over 30 Years
          </h1>

          <div className="max-w-4xl mx-auto bg-white/[0.03] border border-white/10 rounded-2xl p-6 md:p-8 text-left mb-6 shadow-2xl">
            <p className="text-base md:text-lg text-gray-200 leading-relaxed">
              {dietData.titleBlock.summary}
            </p>
          </div>

          <p className="text-xs font-mono text-gray-400 max-w-4xl mx-auto">
            Authors: {dietData.titleBlock.authors}
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-20">
        {/* Standardized Study Scorecard */}
        <StudyScorecard paperId="diet-patterns-aging" studyOverview={dietData.studyOverview} />

        {/* Proportional 8-Diet Comparison Chart */}
        <section aria-labelledby="diet-ranking-heading" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 inline-flex items-center gap-1.5 mb-2">
                <Salad className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Head-to-Head 30-Year Ranking (Table 1 &amp; Fig. 2)</span>
              </span>
              <h2 id="diet-ranking-heading" className="text-3xl font-bold text-white">
                All 8 Dietary Patterns: Q1 vs. Q5 Healthy Aging Prevalence
              </h2>
            </div>
            <div className="px-4 py-2 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-200">
              <strong className="text-rose-300">Ultraprocessed Foods (Q5 vs. Q1):</strong> -32% odds
              of healthy aging (95% CI 27–37%)
            </div>
          </div>

          <figure className="bg-[#0A0F1D]/80 border border-white/10 rounded-2xl p-6 md:p-8 space-y-6">
            <div className="space-y-4">
              {dietData.dietaryPatterns.map((diet) => {
                const q1Width = (diet.q1HealthyPct / maxHealthyPct) * 100;
                const q5Width = (diet.q5HealthyPct / maxHealthyPct) * 100;
                const isTop = diet.rank === 1;
                return (
                  <div
                    key={diet.id}
                    className={`p-4 rounded-xl border ${
                      isTop
                        ? 'bg-emerald-500/10 border-emerald-500/30'
                        : 'bg-white/[0.02] border-white/10'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[11px] font-mono text-gray-300">
                          #{diet.rank}
                        </span>
                        <span className="font-bold text-white text-base">{diet.name}</span>
                        <span className="text-xs text-gray-400">{diet.fullName}</span>
                      </div>
                      <span className="text-xs font-mono text-emerald-300 font-semibold">
                        {diet.headlineOr}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-2">
                      <div>
                        <div className="flex justify-between text-[11px] text-gray-400 mb-1">
                          <span>Lowest Quintile (Q1: {diet.q1Score})</span>
                          <span className="font-mono text-gray-300">{diet.q1HealthyPct}%</span>
                        </div>
                        <div className="h-2.5 rounded-full bg-white/5 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-slate-500"
                            style={{ width: `${q1Width}%` }}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-[11px] text-gray-300 mb-1">
                          <span>Highest Quintile (Q5: {diet.q5Score})</span>
                          <span className="font-mono font-bold text-emerald-300">
                            {diet.q5HealthyPct}%
                          </span>
                        </div>
                        <div className="h-2.5 rounded-full bg-white/5 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              isTop ? 'bg-emerald-400' : 'bg-teal-500'
                            }`}
                            style={{ width: `${q5Width}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-gray-400 leading-relaxed">{diet.emphasis}</p>
                  </div>
                );
              })}
            </div>

            <figcaption className="text-xs text-gray-400 pt-2 border-t border-white/10">
              Proportional bars display age-standardized healthy aging prevalence in the lowest (Q1,
              n = 21,003) vs. highest (Q5, n = 21,003) energy-adjusted score quintiles across pooled
              NHS + HPFS cohorts (Table 1; ordered by multivariable-adjusted OR ranking in Discussion
              and Fig. 2). All bar lengths are linearly scaled to a 15% axis maximum.
            </figcaption>

            <table className="sr-only">
              <caption>
                Healthy aging prevalence in lowest (Q1) and highest (Q5) quintiles across 8 dietary
                patterns
              </caption>
              <thead>
                <tr>
                  <th scope="col">Rank</th>
                  <th scope="col">Dietary Pattern</th>
                  <th scope="col">Q1 Healthy Agers (%)</th>
                  <th scope="col">Q5 Healthy Agers (%)</th>
                  <th scope="col">Multivariable Summary</th>
                </tr>
              </thead>
              <tbody>
                {dietData.dietaryPatterns.map((d) => (
                  <tr key={d.id}>
                    <td>{d.rank}</td>
                    <th scope="row">{d.name}</th>
                    <td>{d.q1HealthyPct}%</td>
                    <td>{d.q5HealthyPct}%</td>
                    <td>{d.headlineOr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </figure>
        </section>

        {/* Interactive 5-Domain Explorer */}
        <section aria-labelledby="diet-domains-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 inline-flex items-center gap-1.5 mb-2">
              <HeartPulse className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Multidimensional Outcome Breakdown</span>
            </span>
            <h2 id="diet-domains-heading" className="text-3xl font-bold text-white">
              Explore Which Dietary Pattern Won Each Healthy Aging Domain
            </h2>
          </div>

          <AccessibleTabs
            ariaLabel="Healthy aging domains comparison"
            tabs={domainTabs}
            accentColor="emerald"
          />
        </section>

        {/* Scrollable Foods & Subgroup Interactions Table */}
        <section aria-labelledby="diet-subgroups-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 inline-flex items-center gap-1.5 mb-2">
              <Leaf className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Food Constituents &amp; Subgroup Interactions (Figs. 4–5)</span>
            </span>
            <h2 id="diet-subgroups-heading" className="text-3xl font-bold text-white">
              Individual Food Drivers &amp; Who Benefited Most
            </h2>
          </div>

          <div
            className="levl-table-region rounded-2xl border border-white/10 bg-[#0A0F1D]/80"
            tabIndex={0}
            role="region"
            aria-label="Food groups and subgroup interaction findings"
          >
            <table className="w-full min-w-[680px] text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03] text-xs uppercase tracking-wider text-gray-400">
                  <th scope="col" className="px-5 py-3.5">
                    Dimension
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Primary Finding (N = 105,015)
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Statistical &amp; Translational Context
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {dietData.foodAndSubgroupRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02]">
                    <th scope="row" className="px-5 py-4 font-semibold text-white align-top">
                      {row.category}
                    </th>
                    <td className="px-5 py-4 text-emerald-300 font-medium align-top">
                      {row.finding}
                    </td>
                    <td className="px-5 py-4 text-gray-300 leading-relaxed align-top">
                      {row.detail}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Key Findings Grid */}
        <section aria-labelledby="diet-findings-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 inline-flex items-center gap-1.5 mb-2">
              <Award className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Evidence Highlights</span>
            </span>
            <h2 id="diet-findings-heading" className="text-3xl font-bold text-white">
              Four Core Takeaways From 30 Years of Follow-Up
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {dietData.keyFindings.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-emerald-500/40 transition-colors"
              >
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono uppercase tracking-wider mb-2">
                  {idx % 2 === 0 ? (
                    <TrendingUp className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Activity className="w-4 h-4" aria-hidden="true" />
                  )}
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
          paperTitle="Tessier et al. (2025)"
          limitations={dietData.limitations}
          accentColor="emerald"
        />

        {/* Standardized Conclusions & Related Research */}
        <ConclusionsSection
          paperId="diet-patterns-aging"
          conclusions={dietData.conclusions}
          protocolImplications={dietData.protocolImplications}
        />
      </main>

      <Footer />
    </div>
  );
};
