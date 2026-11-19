import React from 'react';
import {
  Brain,
  ExternalLink,
  Flame,
  FlaskConical,
  Microscope,
  ShieldAlert,
  Sparkles,
  Zap,
} from 'lucide-react';
import cgasData from './data/cgasStingData.json';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { StudyScorecard } from './components/StudyScorecard';
import { ConclusionsSection } from './components/ConclusionsSection';
import { AccessibleTabs, type TabDefinition } from './components/AccessibleTabs';
import { LimitationsDisclosure } from './components/LimitationsDisclosure';

export const CgasStingWebpage: React.FC = () => {
  const modelTabs: TabDefinition[] = cgasData.evidenceModels.map((model) => ({
    id: model.id,
    label: model.label,
    badge: model.badge,
    sublabel: model.sublabel,
    content: (
      <div className="space-y-6">
        <div className="pb-5 border-b border-white/10">
          <span className="text-xs font-mono uppercase tracking-wider text-fuchsia-400">
            {model.badge} • {model.sublabel}
          </span>
          <h3 className="text-2xl font-bold text-white mt-1">{model.headline}</h3>
        </div>

        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
          <div className="text-xs font-mono uppercase tracking-wider text-cyan-300 mb-1">
            Experimental Protocol
          </div>
          <p className="text-sm text-gray-300 leading-relaxed">{model.protocol}</p>
        </div>

        <div className="space-y-3">
          {model.outcomes.map((outcome, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 p-4 rounded-xl bg-fuchsia-500/5 border border-fuchsia-500/20"
            >
              <span className="font-mono text-xs font-bold text-fuchsia-300 mt-0.5">
                0{idx + 1}
              </span>
              <p className="text-sm text-gray-200 leading-relaxed">{outcome}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  }));

  return (
    <div className="min-h-screen bg-[#060A12] text-gray-100 font-sans selection:bg-fuchsia-500 selection:text-white overflow-x-hidden">
      <Header />

      {/* Hero Section */}
      <header className="relative pt-28 pb-16 px-6 border-b border-white/10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-fuchsia-950/35 via-[#060A12] to-[#060A12]">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
            <a
              href={`https://doi.org/${cgasData.titleBlock.doi}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/30 text-fuchsia-300 text-xs font-semibold uppercase tracking-wider hover:bg-fuchsia-500/20 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {cgasData.titleBlock.journal} ({cgasData.titleBlock.year}) • DOI:{' '}
                {cgasData.titleBlock.doi}
              </span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={`https://pubmed.ncbi.nlm.nih.gov/${cgasData.titleBlock.pmid}/`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/15 text-gray-300 text-xs font-mono hover:bg-white/10 transition-colors"
            >
              <span>PMID: {cgasData.titleBlock.pmid}</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={`https://pmc.ncbi.nlm.nih.gov/articles/${cgasData.titleBlock.pmcid}/`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono hover:bg-cyan-500/20 transition-colors"
            >
              <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{cgasData.titleBlock.pmcid} (Open Access)</span>
            </a>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.12] max-w-5xl mx-auto">
            cGAS–STING Drives{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-pink-300 to-rose-400">
              Inflammaging &amp; Neurodegeneration
            </span>
          </h1>

          <div className="max-w-4xl mx-auto bg-white/[0.03] border border-white/10 rounded-2xl p-6 md:p-8 text-left mb-6 shadow-2xl">
            <p className="text-base md:text-lg text-gray-200 leading-relaxed">
              {cgasData.titleBlock.summary}
            </p>
          </div>

          <p className="text-xs font-mono text-gray-400 max-w-4xl mx-auto">
            Authors: {cgasData.titleBlock.authors}
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-20">
        {/* Standardized Study Scorecard */}
        <StudyScorecard paperId="cgas-sting-aging" studyOverview={cgasData.studyOverview} />

        {/* 5-Step Molecular Signaling Cascade */}
        <section aria-labelledby="cgas-cascade-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-fuchsia-400 inline-flex items-center gap-1.5 mb-2">
              <Zap className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mechanistic Signaling Axis (Figs. 2–4)</span>
            </span>
            <h2 id="cgas-cascade-heading" className="text-3xl font-bold text-white">
              From Mitochondrial mtDNA Leak to Microglial TNF Neurotoxicity
            </h2>
          </div>

          <figure className="bg-[#0A0F1D]/80 border border-white/10 rounded-2xl p-6 md:p-8 space-y-5">
            <ol className="grid grid-cols-1 lg:grid-cols-5 gap-4">
              {cgasData.cascadeSteps.map((step) => (
                <li
                  key={step.step}
                  className="p-5 rounded-xl bg-white/[0.02] border border-white/10 hover:border-fuchsia-500/40 transition-colors flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2 py-0.5 rounded-md bg-fuchsia-500/15 border border-fuchsia-500/30 text-fuchsia-300 text-xs font-mono font-bold">
                        STEP {step.step}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white mb-1.5">{step.title}</h3>
                    <div className="text-[11px] font-mono text-cyan-300 mb-2.5 leading-snug">
                      {step.molecule}
                    </div>
                    <p className="text-xs text-gray-300 leading-relaxed">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>

            <figcaption className="text-xs text-gray-400 pt-2 border-t border-white/10">
              Five-stage causal pathway mapped by Gulen et al. (2023) using serial EM, 3D Airyscan
              imaging, 2′3′-cGAMP ELISA, hippocampal snRNA-seq, pharmacological H-151/VBIT-4
              blockade, and neuron–microglia co-cultures.
            </figcaption>
          </figure>
        </section>

        {/* Interactive 4-Model Evidence Explorer */}
        <section aria-labelledby="cgas-models-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-fuchsia-400 inline-flex items-center gap-1.5 mb-2">
              <Microscope className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Multi-Scale Experimental Proof</span>
            </span>
            <h2 id="cgas-models-heading" className="text-3xl font-bold text-white">
              Human Explants, 26-Month Mice &amp; Inducible Microglial Gain-of-Function
            </h2>
          </div>

          <AccessibleTabs
            ariaLabel="cGAS-STING experimental evidence models"
            tabs={modelTabs}
            accentColor="fuchsia"
          />
        </section>

        {/* Scrollable Pharmacological & Genetic Perturbation Matrix */}
        <section aria-labelledby="cgas-perturbations-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-fuchsia-400 inline-flex items-center gap-1.5 mb-2">
              <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Causal Dissection Matrix</span>
            </span>
            <h2 id="cgas-perturbations-heading" className="text-3xl font-bold text-white">
              Pharmacological &amp; Genetic Perturbations Across the Axis
            </h2>
          </div>

          <div
            className="levl-table-region rounded-2xl border border-white/10 bg-[#0A0F1D]/80"
            tabIndex={0}
            role="region"
            aria-label="Pharmacological and genetic perturbations in Gulen et al."
          >
            <table className="w-full min-w-[680px] text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03] text-xs uppercase tracking-wider text-gray-400">
                  <th scope="col" className="px-5 py-3.5">
                    Agent / Genetic Model
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Molecular Target
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Observed Biological &amp; Functional Outcome
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {cgasData.interventionTable.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02]">
                    <th scope="row" className="px-5 py-4 font-semibold text-white align-top">
                      {row.agent}
                    </th>
                    <td className="px-5 py-4 text-fuchsia-300 font-mono text-xs align-top">
                      {row.target}
                    </td>
                    <td className="px-5 py-4 text-gray-300 leading-relaxed align-top">
                      {row.effect}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Key Findings Grid */}
        <section aria-labelledby="cgas-findings-heading" className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-fuchsia-400 inline-flex items-center gap-1.5 mb-2">
              <Brain className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mechanistic Breakthroughs</span>
            </span>
            <h2 id="cgas-findings-heading" className="text-3xl font-bold text-white">
              Key Findings
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {cgasData.keyFindings.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-fuchsia-500/40 transition-colors"
              >
                <div className="flex items-center gap-2 text-fuchsia-400 text-xs font-mono uppercase tracking-wider mb-2">
                  <Flame className="w-4 h-4" aria-hidden="true" />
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
          paperTitle="Gulen et al. (2023)"
          limitations={cgasData.limitations}
          accentColor="fuchsia"
        />

        {/* Standardized Conclusions & Related Research */}
        <ConclusionsSection
          paperId="cgas-sting-aging"
          conclusions={cgasData.conclusions}
          protocolImplications={cgasData.protocolImplications}
        />
      </main>

      <Footer />
    </div>
  );
};
