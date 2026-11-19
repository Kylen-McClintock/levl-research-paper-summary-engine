import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ResearchHub } from './ResearchHub';
import hubDataRaw from './data/hubData.json';
import { type HubPaper } from './types/paper';

// Lazy-loaded study pages for optimal initial bundle size & Core Web Vitals
const TranscriptomicClocksWebpage = lazy(() =>
  import('./TranscriptomicClocksWebpage').then((m) => ({ default: m.TranscriptomicClocksWebpage }))
);
const DietPatternsWebpage = lazy(() =>
  import('./DietPatternsWebpage').then((m) => ({ default: m.DietPatternsWebpage }))
);
const ExposomeWebpage = lazy(() =>
  import('./ExposomeWebpage').then((m) => ({ default: m.ExposomeWebpage }))
);
const CgasStingWebpage = lazy(() =>
  import('./CgasStingWebpage').then((m) => ({ default: m.CgasStingWebpage }))
);
const ResistanceTrainingWebpage = lazy(() =>
  import('./ResistanceTrainingWebpage').then((m) => ({ default: m.ResistanceTrainingWebpage }))
);
const SemaglutideWebpage = lazy(() =>
  import('./SemaglutideWebpage').then((m) => ({ default: m.SemaglutideWebpage }))
);
const ZosterWebpage = lazy(() =>
  import('./ZosterWebpage').then((m) => ({ default: m.ZosterWebpage }))
);
const TpeIvigWebpage = lazy(() =>
  import('./TpeIvigWebpage').then((m) => ({ default: m.TpeIvigWebpage }))
);
const KlothoPrimateWebpage = lazy(() =>
  import('./KlothoPrimateWebpage').then((m) => ({ default: m.KlothoPrimateWebpage }))
);
const CanagliflozinWebpage = lazy(() =>
  import('./CanagliflozinWebpage').then((m) => ({ default: m.CanagliflozinWebpage }))
);
const AgingClocksWebpage = lazy(() =>
  import('./AgingClocksWebpage').then((m) => ({ default: m.AgingClocksWebpage }))
);
const MetabolitesWebpage = lazy(() =>
  import('./MetabolitesWebpage').then((m) => ({ default: m.MetabolitesWebpage }))
);
const CrExWebpage = lazy(() =>
  import('./CrExWebpage').then((m) => ({ default: m.CrExWebpage }))
);
const IL11Webpage = lazy(() =>
  import('./IL11Webpage').then((m) => ({ default: m.IL11Webpage }))
);
const CarTWebpage = lazy(() =>
  import('./CarTWebpage').then((m) => ({ default: m.CarTWebpage }))
);
const Pf4Webpage = lazy(() =>
  import('./Pf4Webpage').then((m) => ({ default: m.Pf4Webpage }))
);
const EpigeneticWebpage = lazy(() =>
  import('./EpigeneticWebpage').then((m) => ({ default: m.EpigeneticWebpage }))
);
const RapamycinWebpage = lazy(() =>
  import('./RapamycinWebpage').then((m) => ({ default: m.RapamycinWebpage }))
);
const UrolithinWebpage = lazy(() =>
  import('./UrolithinWebpage').then((m) => ({ default: m.UrolithinWebpage }))
);
const NadWebpage = lazy(() =>
  import('./NadWebpage').then((m) => ({ default: m.NadWebpage }))
);
const SenolyticsWebpage = lazy(() =>
  import('./SenolyticsWebpage').then((m) => ({ default: m.SenolyticsWebpage }))
);
const MetforminWebpage = lazy(() =>
  import('./MetforminWebpage').then((m) => ({ default: m.MetforminWebpage }))
);
const DoHealthWebpage = lazy(() =>
  import('./DoHealthWebpage').then((m) => ({ default: m.DoHealthWebpage }))
);
const RapaTramWebpage = lazy(() =>
  import('./RapaTramWebpage').then((m) => ({ default: m.RapaTramWebpage }))
);
const NonlinearAgingWebpage = lazy(() =>
  import('./NonlinearAgingWebpage').then((m) => ({ default: m.NonlinearAgingWebpage }))
);
const CalerieWebpage = lazy(() =>
  import('./CalerieWebpage').then((m) => ({ default: m.CalerieWebpage }))
);
const TaurineWebpage = lazy(() =>
  import('./TaurineWebpage').then((m) => ({ default: m.TaurineWebpage }))
);
const GeneticsDietWebpage = lazy(() =>
  import('./GeneticsDietWebpage').then((m) => ({ default: m.GeneticsDietWebpage }))
);
const Vo2maxWebpage = lazy(() =>
  import('./Vo2maxWebpage').then((m) => ({ default: m.Vo2maxWebpage }))
);
const SpermidineWebpage = lazy(() =>
  import('./SpermidineWebpage').then((m) => ({ default: m.SpermidineWebpage }))
);
const GlynacWebpage = lazy(() =>
  import('./GlynacWebpage').then((m) => ({ default: m.GlynacWebpage }))
);
const App = lazy(() => import('./App'));

const hubPapers = hubDataRaw as HubPaper[];

function PageLoadingFallback() {
  return (
    <div
      className="min-h-screen bg-[#060913] text-gray-300 flex items-center justify-center p-6"
      role="status"
      aria-label="Loading research summary"
    >
      <div className="text-center space-y-3">
        <div className="w-8 h-8 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin mx-auto" />
        <p className="text-xs font-mono uppercase tracking-widest text-gray-400">
          Loading peer-reviewed briefing
        </p>
      </div>
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    const cleanPath = pathname.replace(/\/+$/, '') || '/';
    const matched = hubPapers.find((p) => p.path.replace(/\/+$/, '') === cleanPath);

    const nextTitle = matched
      ? `${matched.title} (${matched.journal}, ${matched.year}) | LEVL Research`
      : 'LEVL Research Hub | Peer-Reviewed Longevity Study Breakdowns';
    const nextDesc = matched
      ? matched.summary
      : 'Structured, citation-verified breakdowns of landmark peer-reviewed longevity clinical trials, Pace of Aging clocks, senolytics, and cellular rejuvenation studies by LEVL Health.';
    const nextCanonical = matched
      ? `https://www.levlhealth.com/research${cleanPath}/`
      : 'https://www.levlhealth.com/research/';

    document.title = nextTitle;

    let descTag = document.querySelector('meta[name="description"]');
    if (!descTag) {
      descTag = document.createElement('meta');
      descTag.setAttribute('name', 'description');
      document.head.appendChild(descTag);
    }
    descTag.setAttribute('content', nextDesc);

    let canonTag = document.querySelector('link[rel="canonical"]');
    if (!canonTag) {
      canonTag = document.createElement('link');
      canonTag.setAttribute('rel', 'canonical');
      document.head.appendChild(canonTag);
    }
    canonTag.setAttribute('href', nextCanonical);
  }, [pathname]);
  return null;
}

export const Router = () => {
  return (
    <BrowserRouter basename="/research">
      <ScrollToTop />
      <Suspense fallback={<PageLoadingFallback />}>
        <Routes>
          {/* Research Hub Directory */}
          <Route path="/" element={<ResearchHub />} />

          {/* New Landmark Studies (Batch 2026) */}
          <Route
            path="/universal-transcriptomic-mortality-clocks"
            element={<TranscriptomicClocksWebpage />}
          />
          <Route path="/optimal-dietary-patterns-aging" element={<DietPatternsWebpage />} />
          <Route path="/exposome-vs-genetics-aging" element={<ExposomeWebpage />} />
          <Route path="/cgas-sting-inflammaging" element={<CgasStingWebpage />} />
          <Route path="/muscle-strengthening-mortality" element={<ResistanceTrainingWebpage />} />
          <Route path="/semaglutide-lifespan-mice" element={<SemaglutideWebpage />} />
          <Route path="/shingles-vaccine-dementia" element={<ZosterWebpage />} />
          <Route path="/tpe-ivig-biological-age-rct" element={<TpeIvigWebpage />} />
          <Route path="/klotho-nonhuman-primate-cognition" element={<KlothoPrimateWebpage />} />
          <Route path="/canagliflozin-sglt2-itp-lifespan" element={<CanagliflozinWebpage />} />

          {/* Existing Individual Paper Summaries */}
          <Route path="/taurine-deficiency-aging" element={<TaurineWebpage />} />
          <Route path="/dietary-restriction-genetic-diversity" element={<GeneticsDietWebpage />} />
          <Route path="/vo2max-cardiorespiratory-mortality" element={<Vo2maxWebpage />} />
          <Route path="/spermidine-fasting-autophagy" element={<SpermidineWebpage />} />
          <Route path="/glynac-glutathione-rct" element={<GlynacWebpage />} />
          <Route path="/do-health-omega3-clocks" element={<DoHealthWebpage />} />
          <Route path="/trametinib-rapamycin-combination" element={<RapaTramWebpage />} />
          <Route path="/nonlinear-multiomic-aging-waves" element={<NonlinearAgingWebpage />} />
          <Route path="/calerie-dunedinpace-rct" element={<CalerieWebpage />} />
          <Route path="/organ-specific-aging-clocks" element={<AgingClocksWebpage />} />
          <Route path="/endogenous-metabolites-longevity" element={<MetabolitesWebpage />} />
          <Route path="/diet-vs-exercise-aging" element={<CrExWebpage />} />
          <Route path="/il-11-lifespan-extension" element={<IL11Webpage />} />
          <Route path="/car-t-senolytics" element={<CarTWebpage />} />
          <Route path="/pf4-systemic-rejuvenation" element={<Pf4Webpage />} />
          <Route path="/epigenetic-reprogramming" element={<EpigeneticWebpage />} />
          <Route path="/rapamycin-mtor" element={<RapamycinWebpage />} />
          <Route path="/urolithin-a-mitophagy" element={<UrolithinWebpage />} />
          <Route path="/nad-communication" element={<NadWebpage />} />
          <Route path="/dq-senolytics" element={<SenolyticsWebpage />} />
          <Route path="/metformin-tame" element={<MetforminWebpage />} />

          {/* Original Poster Generator */}
          <Route path="/poster" element={<App />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};
