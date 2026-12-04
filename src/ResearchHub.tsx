import { useEffect, useMemo, useRef, useState } from 'react';
import { Header } from './components/Header';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpDown,
  BookOpen,
  Check,
  ChevronDown,
  Database,
  ExternalLink,
  FlaskConical,
  GitCompareArrows,
  Microscope,
  Plus,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import hubDataRaw from './data/hubData.json';
import { Footer } from './components/Footer';
import { NewsletterCtaCard } from './components/NewsletterCtaCard';
import {
  ACCENT_STYLES,
  AGING_HALLMARKS,
  type AgingHallmark,
  type EvidenceTier,
  type HubPaper,
  type ResearchCategory,
} from './types/paper';

const hubData = hubDataRaw as HubPaper[];

const CATEGORIES: ('All' | ResearchCategory)[] = [
  'All',
  'Biomarkers & Multi-Omics',
  'Cellular Clearance & Senolytics',
  'Nutrient Sensing & Autophagy',
  'Metabolic & Mitochondrial',
  'Systemic & Epigenetic Rejuvenation',
];

const EVIDENCE_TIERS: ('All' | EvidenceTier)[] = [
  'All',
  'Tier 1: Human RCT / Biobank',
  'Tier 2: Mammalian Lifespan',
  'Tier 3: Preclinical / Mechanistic',
];

type SortOption = 'featured' | 'newest' | 'tier' | 'title';

const SORT_LABELS: Record<SortOption, string> = {
  featured: 'Featured / Editorial Order',
  newest: 'Newest Publication Year',
  tier: 'Evidence Tier (Tier 1 → Tier 3)',
  title: 'Study Title (A → Z)',
};

const COMPARE_PRESETS: { label: string; ids: string[] }[] = [
  {
    label: 'GLP-1 vs. SGLT2i vs. Rapamycin',
    ids: ['semaglutide-lifespan', 'canagliflozin-itp', 'rapamycin-trametinib'],
  },
  {
    label: 'Human Aging Clock RCTs',
    ids: ['do-health', 'calerie-pace', 'tpe-ivig-rct'],
  },
  {
    label: 'Brain & Neuro-Immune Rejuvenation',
    ids: ['zoster-dementia', 'klotho-primate', 'cgas-sting-aging'],
  },
  {
    label: 'Diet, Exposome & Strength Pillars',
    ids: ['diet-patterns-aging', 'exposome-genetics', 'resistance-mortality'],
  },
];

function getTierRank(tier: EvidenceTier): number {
  if (tier.startsWith('Tier 1')) return 1;
  if (tier.startsWith('Tier 2')) return 2;
  return 3;
}

export const ResearchHub = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ResearchCategory>('All');
  const [selectedTier, setSelectedTier] = useState<'All' | EvidenceTier>('All');
  const [selectedHallmark, setSelectedHallmark] = useState<'All' | AgingHallmark>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [sortAnnouncement, setSortAnnouncement] = useState('');
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const pointerDownOutsideRef = useRef(false);

  const filteredPapers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = hubData.filter((paper) => {
      const matchesCategory = selectedCategory === 'All' || paper.category === selectedCategory;
      const matchesTier = selectedTier === 'All' || paper.evidenceTier === selectedTier;
      const matchesHallmark =
        selectedHallmark === 'All' || Boolean(paper.hallmarks?.includes(selectedHallmark));
      const matchesSearch =
        !q ||
        paper.title.toLowerCase().includes(q) ||
        paper.subtitle.toLowerCase().includes(q) ||
        paper.summary.toLowerCase().includes(q) ||
        paper.authors.toLowerCase().includes(q) ||
        paper.journal.toLowerCase().includes(q) ||
        paper.tag.toLowerCase().includes(q) ||
        paper.modelSystem.toLowerCase().includes(q) ||
        Boolean(paper.hallmarks?.some((h) => h.toLowerCase().includes(q)));
      return matchesCategory && matchesTier && matchesHallmark && matchesSearch;
    });

    if (sortBy === 'featured') return filtered;
    return [...filtered].sort((a, b) => {
      if (sortBy === 'newest') return Number(b.year) - Number(a.year);
      if (sortBy === 'tier') {
        const diff = getTierRank(a.evidenceTier) - getTierRank(b.evidenceTier);
        return diff !== 0 ? diff : Number(b.year) - Number(a.year);
      }
      return a.title.localeCompare(b.title);
    });
  }, [selectedCategory, selectedTier, selectedHallmark, sortBy, searchQuery]);

  const comparePapers = useMemo(
    () =>
      compareIds
        .map((id) => hubData.find((p) => p.id === id))
        .filter((p): p is HubPaper => Boolean(p)),
    [compareIds]
  );

  // Safari fallback for closedby="any" (pointerdown + pointerup outside modal bounds)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
    };
    dialog.addEventListener('close', handleClose);

    if ('closedBy' in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener('close', handleClose);
    }

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownOutsideRef.current = isOutside(e);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (pointerDownOutsideRef.current && isOutside(e)) {
        dialog.close();
      }
      pointerDownOutsideRef.current = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  const handleSortChange = (nextSort: SortOption) => {
    const apply = () => {
      setSortBy(nextSort);
      setSortAnnouncement(
        `Sorted by ${SORT_LABELS[nextSort]}, showing ${filteredPapers.length} studies`
      );
    };

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (
      doc.startViewTransition &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
      filteredPapers.length <= 60
    ) {
      doc.startViewTransition(apply);
    } else {
      apply();
    }
  };

  const toggleCompare = (paperId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(paperId)) return prev.filter((id) => id !== paperId);
      if (prev.length >= 3) return [...prev.slice(1), paperId];
      return [...prev, paperId];
    });
  };

  const openComparisonModal = (ids?: string[]) => {
    if (ids) {
      const validIds = ids.filter((id) => hubData.some((p) => p.id === id)).slice(0, 3);
      setCompareIds(validIds);
    }
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const resetAllFilters = () => {
    setSelectedCategory('All');
    setSelectedTier('All');
    setSelectedHallmark('All');
    setSearchQuery('');
    setSortBy('featured');
  };

  const getTierIcon = (tier: string) => {
    if (tier.startsWith('Tier 1')) return <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
    if (tier.startsWith('Tier 2')) return <FlaskConical className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
    return <Microscope className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
  };

  const activeFilterCount =
    (selectedTier !== 'All' ? 1 : 0) +
    (selectedCategory !== 'All' ? 1 : 0) +
    (selectedHallmark !== 'All' ? 1 : 0);

  const hasActiveFilters = activeFilterCount > 0 || Boolean(searchQuery);

  return (
    <div className="min-h-screen bg-[var(--levl-bg)] text-white font-inter selection:bg-cyan-500 selection:text-white pb-28">
      <Header />

      {/* Hero Section */}
      <header className="relative w-full pt-32 pb-16 px-6 border-b border-[var(--levl-border)] overflow-hidden flex flex-col items-center text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500 opacity-[0.05] blur-[150px] rounded-full pointer-events-none" />

        <div className="mb-6 px-4 py-1.5 rounded-full border border-[var(--levl-border)] bg-[var(--levl-panel-bg)] text-[var(--levl-text-secondary)] text-xs tracking-widest uppercase font-semibold inline-flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-cyan-400" aria-hidden="true" /> LEVL Peer-Reviewed Research Library
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1] text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60">
          Longevity Science,
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-magenta">
            Decoded.
          </span>
        </h1>

        <p className="text-lg md:text-xl text-[var(--levl-text-secondary)] font-light max-w-2xl leading-relaxed mb-10">
          We audit, synthesize, and translate landmark peer-reviewed longevity studies into rigorous
          interactive briefings—distinguishing human clinical evidence from mammalian lifespan and
          preclinical discoveries.
        </p>

        {/* Summary Stats Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl w-full text-left">
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
            <div className="text-2xl font-black text-cyan-400">{hubData.length}</div>
            <div className="text-xs text-gray-400">Landmark Studies</div>
          </div>
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
            <div className="text-2xl font-black text-emerald-400">
              {hubData.filter((p) => p.evidenceTier.startsWith('Tier 1')).length}
            </div>
            <div className="text-xs text-gray-400">Human Cohort / RCTs</div>
          </div>
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
            <div className="text-2xl font-black text-amber-400">
              {hubData.filter((p) => p.evidenceTier.startsWith('Tier 2')).length}
            </div>
            <div className="text-xs text-gray-400">Mammalian Lifespan Proofs</div>
          </div>
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
            <div className="text-2xl font-black text-fuchsia-400">100%</div>
            <div className="text-xs text-gray-400">DOI &amp; PMID Verified</div>
          </div>
        </div>
      </header>

      <main>
        {/* Compact Outpace Aging Newsletter Bar (top of library, right below Hero stats) */}
        <section className="max-w-7xl mx-auto px-6 pt-6 pb-0">
          <NewsletterCtaCard
            variant="compact"
            source="research_hub_cta"
            headingLevel="h2"
            heading="Get New Longevity Studies Decoded Every Thursday"
            description="5 peer-reviewed breakthroughs, 1 protocol, and 1 modality—distilled weekly by LEVL."
          />
        </section>

        {/* Single-Line Search, Sort & Collapsible Filters Bar */}
        <section className="max-w-7xl mx-auto px-6 pt-4 pb-2" aria-label="Filter and compare studies">
          <search>
            <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-2.5 sm:px-3.5 sm:py-2.5">
              {/* Always-visible single-line toolbar */}
              <div className="flex flex-wrap lg:flex-nowrap items-center gap-2.5">
                <div className="relative flex-1 min-w-[200px]">
                  <Search
                    className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <label htmlFor="hub-search-input" className="visually-hidden">
                    Search research papers
                  </label>
                  <input
                    id="hub-search-input"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Search ${hubData.length} studies by molecule, hallmark, author, or journal...`}
                    className="w-full min-h-[40px] pl-9 pr-8 py-1.5 rounded-xl bg-black/50 border border-white/15 focus:border-cyan-400 text-sm text-white placeholder:text-gray-500 transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search query"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Filters & Quick-Compare Drawer Toggle */}
                <button
                  type="button"
                  aria-expanded={isFiltersOpen}
                  aria-controls="hub-filters-drawer"
                  onClick={() => setIsFiltersOpen((prev) => !prev)}
                  className={`inline-flex items-center gap-2 px-3.5 py-1.5 min-h-[40px] rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isFiltersOpen || activeFilterCount > 0
                      ? 'bg-cyan-500/15 border-cyan-400/60 text-cyan-200 hover:bg-cyan-500/25'
                      : 'bg-white/5 border-white/15 text-gray-200 hover:bg-white/10 hover:border-white/30'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Filters</span>
                  {activeFilterCount > 0 && (
                    <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-cyan-400 text-slate-950 text-[10px] font-extrabold">
                      {activeFilterCount}
                    </span>
                  )}
                  <ChevronDown
                    className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                      isFiltersOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {/* Sort Select */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <label
                    htmlFor="hub-sort-select"
                    className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-gray-400"
                  >
                    <ArrowUpDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="sr-only sm:not-sr-only">Sort:</span>
                  </label>
                  <select
                    id="hub-sort-select"
                    value={sortBy}
                    onChange={(e) => handleSortChange(e.target.value as SortOption)}
                    className="px-2.5 py-1.5 min-h-[40px] rounded-xl bg-black/60 border border-white/15 text-xs text-white focus:border-cyan-400 cursor-pointer"
                  >
                    {(Object.keys(SORT_LABELS) as SortOption[]).map((key) => (
                      <option key={key} value={key} className="bg-[#0B1220] text-white">
                        {SORT_LABELS[key]}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Inline Study Count + Reset */}
                <div className="flex items-center gap-2 text-xs text-gray-400 whitespace-nowrap shrink-0 pl-1">
                  <span>
                    <strong className="text-white">{filteredPapers.length}</strong>/{hubData.length}{' '}
                    <span className="hidden xl:inline">studies</span>
                  </span>
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={resetAllFilters}
                      className="text-cyan-400 hover:text-cyan-300 font-semibold underline cursor-pointer"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>

              {/* Collapsible Filter & Quick-Compare Drawer (collapsed by default) */}
              <div id="hub-filters-drawer" hidden={!isFiltersOpen}>
                <div className="mt-3 pt-3 border-t border-white/10 flex flex-col gap-3.5">
                  {/* Tier Pills */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-mono uppercase tracking-wider text-gray-400 mr-1">
                      Tier:
                    </span>
                    {EVIDENCE_TIERS.map((tier) => {
                      const isActive = selectedTier === tier;
                      return (
                        <button
                          type="button"
                          key={tier}
                          aria-pressed={isActive}
                          onClick={() => setSelectedTier(tier)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                            isActive
                              ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                              : 'bg-white/5 border-white/10 text-gray-400 hover:text-white hover:border-white/25'
                          }`}
                        >
                          {tier !== 'All' && getTierIcon(tier)}
                          <span>{tier === 'All' ? 'All Tiers' : tier.replace('Tier ', 'T')}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Biological Mechanism Category Pills */}
                  <div className="flex items-center gap-2 flex-wrap pt-3 border-t border-white/10">
                    <span className="text-xs font-mono uppercase tracking-wider text-gray-400 mr-1">
                      Domain:
                    </span>
                    {CATEGORIES.map((category) => {
                      const isActive = selectedCategory === category;
                      const count =
                        category === 'All'
                          ? hubData.length
                          : hubData.filter((p) => p.category === category).length;
                      return (
                        <button
                          type="button"
                          key={category}
                          aria-pressed={isActive}
                          onClick={() => setSelectedCategory(category)}
                          className={`px-3 py-1.5 min-h-[34px] rounded-full text-xs font-medium border transition-all cursor-pointer ${
                            isActive
                              ? 'bg-white text-black border-white font-semibold'
                              : 'bg-white/5 border-white/10 text-gray-300 hover:text-white hover:border-white/25'
                          }`}
                        >
                          {category} <span className="opacity-60 ml-1">({count})</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Hallmarks of Aging Filter Pills */}
                  <div className="flex items-center gap-2 flex-wrap pt-3 border-t border-white/10">
                    <span className="text-xs font-mono uppercase tracking-wider text-gray-400 mr-1">
                      Hallmark:
                    </span>
                    <button
                      type="button"
                      aria-pressed={selectedHallmark === 'All'}
                      onClick={() => setSelectedHallmark('All')}
                      className={`px-2.5 py-1 min-h-[30px] rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                        selectedHallmark === 'All'
                          ? 'bg-fuchsia-500/20 border-fuchsia-400 text-fuchsia-200'
                          : 'bg-white/5 border-white/10 text-gray-400 hover:text-white hover:border-white/25'
                      }`}
                    >
                      All Hallmarks
                    </button>
                    {AGING_HALLMARKS.map((hallmark) => {
                      const isActive = selectedHallmark === hallmark;
                      const count = hubData.filter((p) => p.hallmarks?.includes(hallmark)).length;
                      if (count === 0) return null;
                      return (
                        <button
                          type="button"
                          key={hallmark}
                          aria-pressed={isActive}
                          onClick={() => setSelectedHallmark(hallmark)}
                          className={`px-2.5 py-1 min-h-[30px] rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                            isActive
                              ? 'bg-fuchsia-500/20 border-fuchsia-400 text-fuchsia-200'
                              : 'bg-white/5 border-white/10 text-gray-400 hover:text-white hover:border-white/25'
                          }`}
                        >
                          {hallmark} <span className="opacity-60">({count})</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Quick-Compare Presets */}
                  <div className="flex items-center gap-2 flex-wrap pt-3 border-t border-white/10">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-cyan-400 mr-1">
                      <GitCompareArrows className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Quick Compare:</span>
                    </span>
                    {COMPARE_PRESETS.map((preset) => (
                      <button
                        type="button"
                        key={preset.label}
                        onClick={() => openComparisonModal(preset.ids)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[32px] rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-200 text-xs font-medium transition-colors cursor-pointer"
                      >
                        <Sparkles className="w-3 h-3" aria-hidden="true" />
                        <span>{preset.label}</span>
                      </button>
                    ))}
                    <span className="text-[11px] text-gray-400 ml-auto">
                      Or select up to 3 cards below to compare side-by-side
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </search>

          {/* Single live-region announcement for sort changes */}
          <p role="status" className="visually-hidden">
            {sortAnnouncement}
          </p>
        </section>

        {/* Study Directory Grid */}
        <section className="max-w-7xl mx-auto px-6 py-6" aria-label="Research study cards">
          {filteredPapers.length === 0 ? (
            <div className="text-center py-20 bg-white/[0.02] border border-white/10 rounded-2xl">
              <p className="text-gray-300 text-lg font-medium mb-2">
                No studies match your current filters.
              </p>
              <p className="text-gray-500 text-sm mb-6">
                Try clearing your search query or selecting a broader hallmark or evidence tier.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="px-4 py-2 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 text-sm font-semibold hover:bg-cyan-500/30 transition-colors cursor-pointer"
              >
                Show All {hubData.length} Studies
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredPapers.map((paper) => {
                const styles = ACCENT_STYLES[paper.accentColor] || ACCENT_STYLES.blue;
                const isCompared = compareIds.includes(paper.id);
                return (
                  <article
                    key={paper.id}
                    className={`group relative min-h-[420px] bg-[var(--levl-panel-bg)] border rounded-2xl p-7 flex flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)] ${
                      isCompared
                        ? 'border-cyan-400/70 shadow-[0_0_25px_rgba(6,182,212,0.18)]'
                        : `border-[var(--levl-border)] ${styles.cardHoverBorder}`
                    }`}
                  >
                    {/* Subtle hover background glow using static class map */}
                    <div
                      className={`absolute -top-12 -right-12 w-56 h-56 rounded-full blur-[70px] transition-all duration-500 pointer-events-none ${styles.cardGlow}`}
                    />

                    {/* Top: Journal Badge, Tier & Compare Toggle */}
                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 mb-5">
                      <div
                        className={`px-3 py-1 rounded-full border ${styles.badgeBorder} ${styles.badgeBg} ${styles.badgeText} text-[11px] tracking-wider uppercase font-bold inline-flex items-center gap-1.5`}
                      >
                        <Zap className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>
                          {paper.journal} ({paper.year})
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-medium text-gray-300">
                          {getTierIcon(paper.evidenceTier)}
                          <span>{paper.evidenceTier.split(':')[0]}</span>
                        </span>

                        <button
                          type="button"
                          aria-pressed={isCompared}
                          aria-label={
                            isCompared
                              ? `Remove ${paper.title} from comparison`
                              : `Compare ${paper.title}`
                          }
                          onClick={() => toggleCompare(paper.id)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 min-h-[28px] rounded-full text-[10px] font-semibold border transition-colors cursor-pointer ${
                            isCompared
                              ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200'
                              : 'bg-white/5 border-white/15 text-gray-300 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          {isCompared ? (
                            <Check className="w-3 h-3" aria-hidden="true" />
                          ) : (
                            <Plus className="w-3 h-3" aria-hidden="true" />
                          )}
                          <span>{isCompared ? 'Comparing' : 'Compare'}</span>
                        </button>
                      </div>
                    </div>

                    {/* Middle: Clickable Main Content */}
                    <Link to={paper.path} className="relative z-10 my-auto block focus:outline-none">
                      <div className="text-xs font-mono text-gray-400 mb-1.5">
                        {paper.authors} • <span className="text-gray-300">{paper.tag}</span>
                      </div>
                      <h2 className="text-2xl font-bold text-white mb-2.5 leading-snug group-hover:text-cyan-300 transition-colors duration-300">
                        {paper.title}
                      </h2>
                      <p className="text-sm text-[var(--levl-text-secondary)] font-light leading-relaxed line-clamp-4 mb-4">
                        {paper.summary}
                      </p>

                      {paper.hallmarks && paper.hallmarks.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {paper.hallmarks.slice(0, 3).map((h) => (
                            <span
                              key={h}
                              className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 text-[10px] text-gray-300"
                            >
                              {h}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="inline-flex items-center gap-1.5 text-[11px] text-gray-400 bg-black/40 border border-white/5 px-2.5 py-1 rounded-md mb-4 max-w-full">
                        <Database className="w-3 h-3 text-gray-400 shrink-0" aria-hidden="true" />
                        <span className="truncate">{paper.modelSystem}</span>
                      </div>
                    </Link>

                    {/* Bottom: Hero Metric & CTA */}
                    <div className="relative z-10 border-t border-white/10 pt-4 mt-2 flex items-center justify-between gap-3">
                      <div>
                        <div className={`text-xl font-black tracking-tight ${styles.metricText}`}>
                          {paper.heroMetric.value}
                        </div>
                        <div className="text-[11px] text-gray-400 leading-tight">
                          {paper.heroMetric.label}
                        </div>
                      </div>

                      <Link
                        to={paper.path}
                        aria-label={`Explore ${paper.title}`}
                        className="inline-flex items-center gap-2 text-xs font-semibold text-gray-300 group-hover:text-white transition-colors"
                      >
                        <span>Explore</span>
                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors duration-300">
                          <ArrowRight
                            className="w-4 h-4 text-white group-hover:translate-x-0.5 transition-transform"
                            aria-hidden="true"
                          />
                        </div>
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* Sticky Comparison Tray when >= 1 study selected */}
      {comparePapers.length > 0 && (
        <aside
          aria-label="Selected studies for comparison"
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[90] w-[calc(100%-2rem)] max-w-4xl bg-[#0B1220]/95 backdrop-blur-md border border-cyan-500/40 rounded-2xl px-4 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.75)] flex flex-wrap items-center justify-between gap-3"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-bold">
              Compare ({comparePapers.length}/3):
            </span>
            {comparePapers.map((p) => (
              <span
                key={p.id}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/15 text-xs text-white"
              >
                <span className="truncate max-w-[150px]">{p.title}</span>
                <button
                  type="button"
                  aria-label={`Remove ${p.title} from comparison`}
                  onClick={() => toggleCompare(p.id)}
                  className="text-gray-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCompareIds([])}
              className="px-3 py-1.5 rounded-lg text-xs text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              Clear
            </button>
            <button
              type="button"
              disabled={comparePapers.length < 2}
              onClick={() => openComparisonModal()}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                comparePapers.length >= 2
                  ? 'bg-cyan-500 text-slate-950 hover:bg-cyan-400 cursor-pointer'
                  : 'bg-white/10 text-gray-500 cursor-not-allowed'
              }`}
            >
              <GitCompareArrows className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {comparePapers.length < 2 ? 'Select 1 More' : 'Open Side-by-Side Matrix'}
              </span>
            </button>
          </div>
        </aside>
      )}

      {/* Native <dialog> Cross-Study Comparison Matrix (no redundant role="dialog" or aria-modal) */}
      <dialog
        ref={dialogRef}
        aria-labelledby="compare-matrix-title"
        className="levl-compare-dialog"
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <div className="bg-[#0B1220] border border-white/15 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[88vh]">
          <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/10 bg-[#070C17]">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-cyan-400 block">
                LEVL Cross-Study Evidence Comparator
              </span>
              <h2 id="compare-matrix-title" className="text-lg md:text-xl font-bold text-white">
                Side-by-Side Longevity Intervention Matrix ({comparePapers.length} Studies)
              </h2>
            </div>
            <form method="dialog">
              <button
                type="submit"
                value="close"
                autoFocus
                aria-label="Close comparison matrix"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>Close</span>
              </button>
            </form>
          </div>

          <div className="p-6 overflow-y-auto">
            {comparePapers.length > 0 && (
              <div
                tabIndex={0}
                role="region"
                aria-labelledby="compare-table-caption"
                className="levl-table-region rounded-xl border border-white/10 bg-black/30"
              >
                <table className="text-left text-xs md:text-sm">
                  <caption id="compare-table-caption" className="visually-hidden">
                    Side-by-side comparison of selected longevity studies across evidence tier,
                    model system, headline effect, sex specificity, translational readiness, and
                    hallmarks targeted.
                  </caption>
                  <thead className="bg-[#0F172A] text-white">
                    <tr>
                      <th
                        scope="col"
                        className="px-4 py-3.5 border-b border-white/10 text-xs font-mono uppercase text-gray-400 w-40"
                      >
                        Dimension
                      </th>
                      {comparePapers.map((p) => {
                        const s = ACCENT_STYLES[p.accentColor] || ACCENT_STYLES.cyan;
                        return (
                          <th
                            key={p.id}
                            scope="col"
                            className="px-4 py-3.5 border-b border-white/10 min-w-[220px]"
                          >
                            <span
                              className={`block text-[10px] font-mono uppercase tracking-wider ${s.badgeText}`}
                            >
                              {p.journal} ({p.year})
                            </span>
                            <span className="block text-sm font-bold text-white mt-0.5">
                              {p.title}
                            </span>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-gray-200 text-xs">
                    <tr>
                      <th scope="row" className="px-4 py-3 font-mono text-gray-400 bg-white/[0.02]">
                        Evidence Tier
                      </th>
                      {comparePapers.map((p) => (
                        <td key={p.id} className="px-4 py-3 font-semibold text-white">
                          {p.evidenceTier}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row" className="px-4 py-3 font-mono text-gray-400 bg-white/[0.02]">
                        Headline Effect
                      </th>
                      {comparePapers.map((p) => {
                        const s = ACCENT_STYLES[p.accentColor] || ACCENT_STYLES.cyan;
                        return (
                          <td key={p.id} className="px-4 py-3">
                            <span className={`block text-base font-black ${s.metricText}`}>
                              {p.heroMetric.value}
                            </span>
                            <span className="text-gray-300">{p.heroMetric.label}</span>
                          </td>
                        );
                      })}
                    </tr>
                    <tr>
                      <th scope="row" className="px-4 py-3 font-mono text-gray-400 bg-white/[0.02]">
                        Model &amp; Cohort
                      </th>
                      {comparePapers.map((p) => (
                        <td key={p.id} className="px-4 py-3">
                          <div className="font-medium text-white">{p.modelSystem}</div>
                          <div className="text-gray-400 mt-0.5">{p.sampleSize}</div>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row" className="px-4 py-3 font-mono text-gray-400 bg-white/[0.02]">
                        Sex Specificity
                      </th>
                      {comparePapers.map((p) => (
                        <td key={p.id} className="px-4 py-3 text-gray-200">
                          {p.sexSpecificity || 'See primary study'}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row" className="px-4 py-3 font-mono text-gray-400 bg-white/[0.02]">
                        Translational Status
                      </th>
                      {comparePapers.map((p) => (
                        <td key={p.id} className="px-4 py-3 text-emerald-300 font-medium">
                          {p.translationalStatus || 'Research stage'}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row" className="px-4 py-3 font-mono text-gray-400 bg-white/[0.02]">
                        Hallmarks Targeted
                      </th>
                      {comparePapers.map((p) => (
                        <td key={p.id} className="px-4 py-3">
                          <div className="flex flex-wrap gap-1">
                            {(p.hallmarks || [p.category]).map((h) => (
                              <span
                                key={h}
                                className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[11px] text-gray-300"
                              >
                                {h}
                              </span>
                            ))}
                          </div>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row" className="px-4 py-3 font-mono text-gray-400 bg-white/[0.02]">
                        Links
                      </th>
                      {comparePapers.map((p) => (
                        <td key={p.id} className="px-4 py-3">
                          <div className="flex flex-wrap gap-2">
                            <Link
                              to={p.path}
                              onClick={() => dialogRef.current?.close()}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-500/20 border border-cyan-400/40 text-cyan-200 font-semibold hover:bg-cyan-500/30"
                            >
                              <span>Open Briefing</span>
                              <ArrowRight className="w-3 h-3" aria-hidden="true" />
                            </Link>
                            <a
                              href={p.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 border border-white/15 text-gray-300 hover:text-white font-mono"
                            >
                              <span>DOI</span>
                              <ExternalLink className="w-3 h-3" aria-hidden="true" />
                            </a>
                          </div>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </dialog>

      {/* Footer */}
      <Footer />
    </div>
  );
};
