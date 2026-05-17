'use client';

import { use, useState, useEffect, useRef } from 'react';
import Link from 'next/link';

/* ─── DATA ──────────────────────────────────────────────────────────────── */

// `phases` data removed (section deleted)

const researchInsights = [
  { label: 'Users conflated "Save" with "Publish" — semantic labels were the root cause.', pct: 82 },
  { label: 'Mobile task completion lagged desktop by 24 pp — drove a mobile-first pivot.', pct: 67 },
  { label: 'Empty-state screens were the single highest-friction touchpoint in all sessions.', pct: 74 },
  { label: 'Progressive disclosure cut perceived cognitive load scores by 31 %.', pct: 55 },
];

const metrics = [
  { value: '+47%', label: 'Task completion rate', sub: 'vs. pre-redesign baseline' },
  { value: '2.1x', label: 'User retention', sub: '30-day cohort uplift' },
  { value: '-38%', label: 'Support tickets', sub: 'month-over-month' },
  { value: '4.8*', label: 'App Store rating', sub: 'up from 3.6 pre-launch' },
];

const takeaways = [
  {
    title: 'Scaling a Design System',
    body: 'Managing tokens across five platforms taught me how to balance consistency with platform-specific flexibility. A robust naming convention saved weeks of re-work during engineering sprints and made cross-team collaboration significantly smoother.',
  },
  {
    title: 'Bridging Design & Code',
    body: 'Pairing daily with engineers broke down the handoff wall. Speaking the language of components — not screens — accelerated delivery, improved implementation fidelity, and permanently shifted my mental model of what "done" means.',
  },
  {
    title: 'Research as a North Star',
    body: 'Every major design decision was grounded in user data. Holding that line under deadline pressure was the hardest and most valuable professional habit I developed on this project. Intuition has a place; data earns the final vote.',
  },
];

const productFeatures = [
  {
    id: 0,
    name: '[Funkce 1 — npr. Barvy & Materialy]',
    description: '[Popis prvni funkce. 2-3 vety o klicovem designovem rozhodnuti — co vedlo k tomuto reseni, jak vyzkum identifikoval potrebu a proc tato funkce rezonuje s uzivateli.]',
    dotColor: 'bg-primary-glow',
    dotGlow: 'shadow-[0_0_10px_rgba(56,189,248,0.9)]',
    screenGradient: 'from-sky-400/30 via-primary-glow/15 to-transparent',
    screenAccent: 'bg-sky-400/25',
    bgGlow: 'bg-primary-glow/[0.07]',
  },
  {
    id: 1,
    name: '[Funkce 2 — nazev vlastnosti]',
    description: '[Popis druhe funkce. Konkretni problem, ktery tato funkce resi, jak iterace prispela k finalnimu designu a co si z tohoto rozhodnuti odnasiš jako klicove pouceni.]',
    dotColor: 'bg-violet-400',
    dotGlow: 'shadow-[0_0_10px_rgba(167,139,250,0.9)]',
    screenGradient: 'from-violet-400/30 via-purple-500/15 to-transparent',
    screenAccent: 'bg-violet-400/25',
    bgGlow: 'bg-violet-400/[0.06]',
  },
  {
    id: 2,
    name: '[Funkce 3 — nazev vlastnosti]',
    description: '[Popis treti funkce. Co bylo technicky nebo designove nejnarocnejsi, jak bylo testovano a jaky byl dopad na vyslednou uzivatelskou zkusenost produktu.]',
    dotColor: 'bg-emerald-400',
    dotGlow: 'shadow-[0_0_10px_rgba(52,211,153,0.9)]',
    screenGradient: 'from-emerald-400/30 via-teal-500/15 to-transparent',
    screenAccent: 'bg-emerald-400/25',
    bgGlow: 'bg-emerald-400/[0.06]',
  },
  {
    id: 3,
    name: '[Funkce 4 — nazev vlastnosti]',
    description: '[Popis ctvrte funkce. Jaky dopad mela na klicove metriky. Zahrnout lze A/B testovaci vysledky nebo prime citace uzivatelu z usability sessions.]',
    dotColor: 'bg-amber-400',
    dotGlow: 'shadow-[0_0_10px_rgba(251,191,36,0.9)]',
    screenGradient: 'from-amber-400/30 via-orange-500/15 to-transparent',
    screenAccent: 'bg-amber-400/25',
    bgGlow: 'bg-amber-400/[0.06]',
  },
  {
    id: 4,
    name: '[Funkce 5 — nazev vlastnosti]',
    description: '[Popis pate funkce. Kontext — pro jaky typ uzivatele je tato funkce nejkritictejsi a jak ovlivnila celkovy zazitok z produktu a miru jeho adopce.]',
    dotColor: 'bg-rose-400',
    dotGlow: 'shadow-[0_0_10px_rgba(251,113,133,0.9)]',
    screenGradient: 'from-rose-400/30 via-pink-500/15 to-transparent',
    screenAccent: 'bg-rose-400/25',
    bgGlow: 'bg-rose-400/[0.06]',
  },
  {
    id: 5,
    name: '[Funkce 6 — nazev vlastnosti]',
    description: '[Popis seste funkce. Zaverecna vlastnost uzavirajici celek. Co dela produkt kompletnim a jak prispiva k celkove designove vizi a konzistenci projektu.]',
    dotColor: 'bg-teal-400',
    dotGlow: 'shadow-[0_0_10px_rgba(45,212,191,0.9)]',
    screenGradient: 'from-teal-400/30 via-cyan-500/15 to-transparent',
    screenAccent: 'bg-teal-400/25',
    bgGlow: 'bg-teal-400/[0.06]',
  },
];

/* ─── PHONE MOCKUP ───────────────────────────────────────────────────────── */

// Phone mockup component removed with the phases section

type ProductFeature = (typeof productFeatures)[0];

function FeaturePhone({ feature }: { feature: ProductFeature }) {
  return (
    <div className="relative w-36 sm:w-44">
      <div className="relative rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.01] shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_24px_48px_rgba(0,0,0,0.6)]">
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-12 h-1.5 rounded-full bg-white/15" />
        <div className="overflow-hidden rounded-[2.4rem] p-1.5 pt-2">
          <div className={`aspect-[9/19.5] rounded-[2rem] bg-gradient-to-b ${feature.screenGradient} overflow-hidden relative`}>
            <div className="flex items-center justify-between px-4 pt-5 pb-2">
              <div className="h-1 w-6 rounded-full bg-white/25" />
              <div className="h-1 w-3 rounded-full bg-white/20" />
            </div>
            <div className="px-4 space-y-2 mt-2">
              <div className="h-2 w-3/4 rounded-full bg-white/20" />
              <div className="h-1.5 w-1/2 rounded-full bg-white/12" />
            </div>
            <div className={`mx-3 mt-4 rounded-2xl ${feature.screenAccent} p-3 space-y-2`}>
              <div className="h-1.5 w-full rounded-full bg-white/25" />
              <div className="h-1.5 w-4/5 rounded-full bg-white/18" />
              <div className="h-1.5 w-2/3 rounded-full bg-white/12" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 flex justify-around px-5 py-3 border-t border-white/10">
              {[...Array(4)].map((_, i) => (
                <div key={i} className={`h-3.5 w-3.5 rounded-md ${i === 0 ? 'bg-white/40' : 'bg-white/12'}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── PAGE ───────────────────────────────────────────────────────────────── */

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  // phases UI removed
  const [activeFeature, setActiveFeature] = useState(0);
  const currentFeature = productFeatures[activeFeature];

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp')
        setActiveFeature((f) => Math.max(0, f - 1));
      if (e.key === 'ArrowDown')
        setActiveFeature((f) => Math.min(productFeatures.length - 1, f + 1));
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = Math.abs(e.changedTouches[0].clientY - touchStartY.current);
    if (Math.abs(dx) > 50 && Math.abs(dx) > dy) {
      if (dx < 0) setActiveFeature((f) => Math.min(productFeatures.length - 1, f + 1));
      else setActiveFeature((f) => Math.max(0, f - 1));
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  return (
    <article className="mx-auto max-w-6xl px-6 pb-32">

      {/* ================================================================
          1. HERO
          ================================================================ */}
      <section className="pt-16 pb-20 sm:pt-24">
        <div className="mb-8 flex items-center gap-2 text-xs text-white/30">
          <Link href="/projects" className="transition-colors hover:text-primary-glow">Projects</Link>
          <span>/</span>
          <span className="text-white/50">{slug}</span>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {['Mobile App', 'UX Research', 'Design System', '2024'].map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-primary-glow/20 px-3 py-1 text-xs font-medium text-primary-glow/70"
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="text-4xl font-black tracking-tighter text-white sm:text-5xl lg:text-6xl max-w-4xl leading-tight">
          Redesigning the Core Experience for a High-Growth SaaS Product
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/60">
          A zero-to-one UX transformation spanning research, prototyping, and a full design-system rollout — resulting in measurable uplift across every key metric within 90 days of launch.
        </p>

        <div className="mt-10 flex flex-wrap gap-6 border-t border-white/[0.05] pt-8 text-sm">
          {[
            { label: 'Role', value: 'Lead Product Designer' },
            { label: 'Team', value: '3 Designers · 6 Engineers' },
            { label: 'Timeline', value: 'Q1 – Q2 2024' },
            { label: 'Platform', value: 'iOS · Android · Web' },
          ].map(({ label, value }) => (
            <div key={label} className="flex flex-col gap-0.5">
              <span className="text-xs text-white/30">{label}</span>
              <span className="font-semibold text-white/80">{value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* cover banner placeholder */}
      <div className="mb-24 aspect-[21/9] w-full overflow-hidden rounded-2xl border border-white/[0.05] bg-gradient-to-br from-primary-glow/10 via-white/[0.02] to-violet-500/10 flex items-center justify-center text-sm text-white/20">
        [Cover image projektu — doporuceno 21:9]
      </div>

      {/* ================================================================
          2. O PROJEKTU
          ================================================================ */}
      <section className="mb-24">
        <SectionLabel>About the Project</SectionLabel>
        <h2 className="mt-3 mb-10 text-3xl font-black tracking-tighter text-white sm:text-4xl">
          The problem worth solving
        </h2>

        <div className="grid gap-5 sm:grid-cols-3">
          {[
            {
              title: 'My Role',
              items: ['End-to-end UX strategy', 'User research & synthesis', 'High-fidelity prototyping', 'Design system architecture'],
            },
            {
              title: 'The Team',
              items: ['2 Junior Designers', '1 UX Researcher', '3 Front-end Engineers', '1 Product Manager'],
            },
            {
              title: 'Key Activities',
              items: ['Stakeholder interviews x 14', 'Usability sessions x 12', 'Journey & service mapping', 'Component library (Figma)'],
            },
          ].map(({ title, items }) => (
            <div
              key={title}
              className="rounded-2xl border border-white/[0.05] bg-white/[0.02] p-6 backdrop-blur-md"
            >
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-primary-glow/70">{title}</h3>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-white/70">
                    <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-primary-glow/50" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================
          3. RESEARCH & DISCOVERY
          ================================================================ */}
      <section className="mb-24">
        <SectionLabel>Research & Discovery</SectionLabel>
        <h2 className="mt-3 mb-10 text-3xl font-black tracking-tighter text-white sm:text-4xl">
          What the data actually revealed
        </h2>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            {researchInsights.map(({ label, pct }) => (
              <div
                key={label}
                className="rounded-2xl border border-white/[0.05] bg-white/[0.02] p-5 backdrop-blur-md"
              >
                <p className="mb-3 text-sm leading-relaxed text-white/70">{label}</p>
                <div className="flex items-center gap-3">
                  <div className="h-1 flex-1 rounded-full bg-white/[0.06]">
                    <div
                      className="h-1 rounded-full bg-gradient-to-r from-primary-glow/70 to-primary-glow/40"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-primary-glow/60">{pct}%</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-5">
            <div className="rounded-2xl border border-white/[0.05] bg-white/[0.02] p-6 backdrop-blur-md flex-1">
              <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-white/40">
                Method mix · 8-week sprint
              </p>
              <div className="space-y-4">
                {[
                  { method: 'Moderated usability tests', n: 12, color: 'bg-primary-glow/60' },
                  { method: 'Stakeholder interviews', n: 14, color: 'bg-violet-400/60' },
                  { method: 'Contextual inquiries', n: 6, color: 'bg-emerald-400/60' },
                  { method: 'Survey responses', n: 218, color: 'bg-sky-300/50' },
                ].map(({ method, n, color }) => (
                  <div key={method} className="flex items-center gap-3">
                    <div className={`h-2 w-2 rounded-full flex-shrink-0 ${color}`} />
                    <span className="flex-1 text-sm text-white/60">{method}</span>
                    <span className="text-sm font-black text-white">{n}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.05] bg-white/[0.02] p-6 backdrop-blur-md">
              <p className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-3">
                Baseline NPS before redesign
              </p>
              <p className="text-5xl font-black tracking-tighter text-white">
                24
                <span className="ml-1 text-lg text-white/40">/ 100</span>
              </p>
              <p className="mt-1 text-sm text-white/40">Industry average: 42 — significant gap identified</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          4. KEY DESIGN FEATURES — carousel (mobile) / accordion+grid (desktop)
          ================================================================ */}
      <section className="mb-24" aria-label="Key design features">

        {/* ARIA live region */}
        <div aria-live="polite" className="sr-only">
          {currentFeature.name}: {currentFeature.description}
        </div>

        <SectionLabel>Key Design Features</SectionLabel>
        <h2 className="mt-3 mb-3 text-3xl font-black tracking-tighter text-white sm:text-4xl">
          Take a closer look
        </h2>

        <div className="relative rounded-[2.5rem] border border-white/10 bg-neutral-950/40 backdrop-blur-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_25px_50px_-12px_rgba(0,0,0,0.5)] p-8 sm:p-12">

        {/* ══════════════════════════════════════════════════════════
            MOBILNI VETEV — karusel s plovouci kartou (skryty od lg)
            ══════════════════════════════════════════════════════════ */}
        <div
          className="relative overflow-hidden rounded-3xl lg:hidden"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="relative min-h-[540px] sm:min-h-[600px]">

            {/* Telefony + zare — fade prechod */}
            {productFeatures.map((feature, i) => (
              <div
                key={feature.id}
                aria-hidden={activeFeature !== i}
                className={`absolute inset-0 flex items-center justify-center pb-44 transition-all duration-500 ${
                  activeFeature === i
                    ? 'z-10 opacity-100 scale-100'
                    : 'z-0 opacity-0 scale-[0.97] pointer-events-none'
                }`}
              >
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className={`h-72 w-72 rounded-full ${feature.bgGlow} blur-[80px]`} />
                </div>
                <div className="relative flex items-end justify-center">
                  <div className="relative z-10 -mr-5">
                    <FeaturePhone feature={feature} />
                  </div>
                  <div className="relative z-0 translate-y-5 scale-[0.82] opacity-60 origin-bottom">
                    <FeaturePhone feature={feature} />
                  </div>
                </div>
              </div>
            ))}

            {/* Sipka vlevo */}
            <button
              onClick={() => setActiveFeature((f) => Math.max(0, f - 1))}
              disabled={activeFeature === 0}
              aria-label="Predchozi funkce"
              className={`absolute left-3 top-[38%] z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border transition-all duration-200 ${
                activeFeature === 0
                  ? 'cursor-not-allowed border-white/[0.04] text-white/15'
                  : 'border-white/15 bg-canvas/70 text-white/50 backdrop-blur-sm hover:border-white/35 hover:text-white/80'
              }`}
            >
              <svg width="9" height="14" viewBox="0 0 9 14" fill="none" aria-hidden="true">
                <path d="M7.5 1L1.5 7L7.5 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {/* Sipka vpravo */}
            <button
              onClick={() => setActiveFeature((f) => Math.min(productFeatures.length - 1, f + 1))}
              disabled={activeFeature === productFeatures.length - 1}
              aria-label="Dalsi funkce"
              className={`absolute right-3 top-[38%] z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border transition-all duration-200 ${
                activeFeature === productFeatures.length - 1
                  ? 'cursor-not-allowed border-white/[0.04] text-white/15'
                  : 'border-white/15 bg-canvas/70 text-white/50 backdrop-blur-sm hover:border-white/35 hover:text-white/80'
              }`}
            >
              <svg width="9" height="14" viewBox="0 0 9 14" fill="none" aria-hidden="true">
                <path d="M1.5 1L7.5 7L1.5 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {/* Dots indikator */}
            <div className="absolute bottom-[168px] left-0 right-0 z-20 flex justify-center gap-2">
              {productFeatures.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveFeature(i)}
                  aria-label={`Funkce ${i + 1}`}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    activeFeature === i
                      ? 'w-5 bg-primary-glow'
                      : 'w-1.5 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            {/* Plovouci glassmorphic karta s textem aktivni funkce */}
            <div className="absolute bottom-0 left-0 right-0 z-20 p-4">
              <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-canvas/85 backdrop-blur-md">
                {productFeatures.map((feature, i) => (
                  <div
                    key={feature.id}
                    aria-hidden={activeFeature !== i}
                    className={`overflow-hidden transition-all duration-500 ${
                      activeFeature === i ? 'max-h-[160px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="px-5 py-4">
                      <p className="text-sm leading-relaxed text-white/65">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════════
            DESKTOPOVA VETEV — grid 4/8 s accordion menu (skryty pod lg)
            ══════════════════════════════════════════════════════════ */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-10">

          {/* Levy sloupec — col-span-4: sipky + accordion */}
          <div className="lg:col-span-4 flex gap-3">

            {/* Sipky nahoru / dolu */}
            <div className="flex flex-col items-center justify-center gap-2 pt-1">
              <button
                onClick={() => setActiveFeature((f) => Math.max(0, f - 1))}
                disabled={activeFeature === 0}
                aria-label="Predchozi vlastnost"
                className={`flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-200 ${
                  activeFeature === 0
                    ? 'cursor-not-allowed border-white/[0.04] text-white/15'
                    : 'border-white/10 text-white/40 hover:border-white/25 hover:text-white/70'
                }`}
              >
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                  <path d="M5 2L9 7H1L5 2Z" fill="currentColor" />
                </svg>
              </button>
              <button
                onClick={() => setActiveFeature((f) => Math.min(productFeatures.length - 1, f + 1))}
                disabled={activeFeature === productFeatures.length - 1}
                aria-label="Dalsi vlastnost"
                className={`flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-200 ${
                  activeFeature === productFeatures.length - 1
                    ? 'cursor-not-allowed border-white/[0.04] text-white/15'
                    : 'border-white/10 text-white/40 hover:border-white/25 hover:text-white/70'
                }`}
              >
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                  <path d="M5 8L1 3H9L5 8Z" fill="currentColor" />
                </svg>
              </button>
            </div>

            {/* Accordion feature list */}
            <div className="flex-1" role="list" aria-label="Seznam designovych funkci">
              {productFeatures.map((feature, i) => (
                <div key={feature.id} role="listitem" className="mb-2">

                  {/* Pill button — grid 1fr→0fr pro plynulou výšku */}
                  <div className={`grid transition-[grid-template-rows,opacity] duration-[420ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
                    activeFeature === i ? 'grid-rows-[0fr] opacity-0' : 'grid-rows-[1fr] opacity-100'
                  }`}>
                    <div className="overflow-hidden">
                      <button
                        onClick={() => setActiveFeature(i)}
                        aria-expanded={activeFeature === i}
                        aria-controls={`feature-panel-${i}`}
                        className="flex w-full items-center gap-3 rounded-full px-4 py-3 pb-[13px] text-left bg-white/[0.05] hover:bg-white/[0.08] transition-colors duration-200"
                      >
                        <span
                          className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border border-white/25 text-white/40"
                          aria-hidden="true"
                        >
                          <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                            <path d="M4 1V7M1 4H7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                          </svg>
                        </span>
                        <span className="text-sm font-semibold text-white/70">{feature.name}</span>
                      </button>
                    </div>
                  </div>

                  {/* Description card — grid 0fr→1fr + translateY slide */}
                  <div
                    id={`feature-panel-${i}`}
                    role="region"
                    aria-hidden={activeFeature !== i}
                    className={`grid transition-[grid-template-rows,opacity] duration-[420ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
                      activeFeature === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className={`rounded-2xl bg-white/[0.07] px-4 py-4 transition-transform duration-[420ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
                        activeFeature === i ? 'translate-y-0' : 'translate-y-2'
                      }`}>
                        <p className="text-sm leading-relaxed text-white/80">{feature.description}</p>
                      </div>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          </div>

          {/* Pravy sloupec — col-span-8: media */}
          <div className="relative min-h-[500px] lg:col-span-8">
            {productFeatures.map((feature, i) => (
              <div
                key={feature.id}
                aria-hidden={activeFeature !== i}
                className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
                  activeFeature === i
                    ? 'z-10 opacity-100 scale-100'
                    : 'z-0 opacity-0 scale-[0.97] pointer-events-none'
                }`}
              >
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className={`h-80 w-80 rounded-full ${feature.bgGlow} blur-[90px]`} />
                </div>
                <div className="relative flex items-end justify-center">
                  <div className="relative z-10 -mr-6">
                    <FeaturePhone feature={feature} />
                  </div>
                  <div className="relative z-0 translate-y-6 scale-[0.82] opacity-60 origin-bottom">
                    <FeaturePhone feature={feature} />
                  </div>
                </div>
              </div>
            ))}
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 flex justify-center">
              <span className="rounded-full border border-white/[0.06] bg-canvas/60 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-white/20 backdrop-blur-sm">
                Media placeholder · WebGL / Video
              </span>
            </div>
          </div>
        </div>
        </div>{/* /liquid-glass */}
      </section>

      {/* The Solution section removed */}

      {/* ================================================================
          6. VYSLEDKY & DOPADY
          ================================================================ */}
      <section className="mb-24">
        <SectionLabel>Results & Impact</SectionLabel>
        <h2 className="mt-3 mb-10 text-3xl font-black tracking-tighter text-white sm:text-4xl">
          Numbers that matter
        </h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map(({ value, label, sub }) => (
            <div
              key={label}
              className="rounded-2xl border border-white/[0.05] bg-white/[0.02] p-6 backdrop-blur-md transition-all duration-300 hover:border-primary-glow/20 hover:shadow-[0_0_30px_rgba(56,189,248,0.1)]"
            >
              <p className="text-4xl font-black tracking-tighter text-white">{value}</p>
              <p className="mt-2 text-sm font-semibold text-white/70">{label}</p>
              <p className="mt-1 text-xs text-white/35">{sub}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-white/[0.05] bg-white/[0.02] p-7 backdrop-blur-md">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-3">Business outcome</p>
          <p className="text-base leading-relaxed text-white/65 max-w-3xl">
            The redesign shipped to 100 % of the user base within 6 weeks of design handoff — ahead of schedule by 11 days. The product team attributed a 19 % reduction in churn and a 2.1x improvement in Day-30 retention directly to the onboarding overhaul. The design system has since been adopted as the company-wide standard across all three product lines.
          </p>
        </div>
      </section>

      {/* ================================================================
          7. OSOBNI TAKEAWAYS
          ================================================================ */}
      <section className="mb-24">
        <SectionLabel>Personal Takeaways</SectionLabel>
        <h2 className="mt-3 mb-10 text-3xl font-black tracking-tighter text-white sm:text-4xl">
          What this project gave me
        </h2>

        <div className="grid gap-5 sm:grid-cols-3">
          {takeaways.map(({ title, body }) => (
            <div
              key={title}
              className="rounded-2xl border border-white/[0.05] bg-white/[0.02] p-6 backdrop-blur-md transition-all duration-300 hover:border-white/10 hover:bg-white/[0.05]"
            >
              <div className="mb-4 h-8 w-8 rounded-xl bg-primary-glow/10 border border-primary-glow/20 flex items-center justify-center">
                <div className="h-2 w-2 rounded-full bg-primary-glow/70" />
              </div>
              <h3 className="mb-3 text-base font-black tracking-tight text-white">{title}</h3>
              <p className="text-sm leading-relaxed text-white/55">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* back navigation */}
      <div className="border-t border-white/[0.05] pt-10 flex items-center justify-between">
        <Link
          href="/projects"
          className="text-sm font-medium text-white/40 transition-colors duration-300 hover:text-primary-glow"
        >
          Back to projects
        </Link>
        <Link
          href="/contact"
          className="rounded-xl border border-primary-glow/30 bg-primary-glow/10 px-5 py-2.5 text-sm font-semibold text-primary-glow transition-all duration-300 hover:border-primary-glow hover:shadow-[0_0_20px_rgba(56,189,248,0.2)]"
        >
          Let's work together
        </Link>
      </div>

    </article>
  );
}

/* ─── HELPER ─────────────────────────────────────────────────────────────── */

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-widest text-primary-glow/60">
      {children}
    </p>
  );
}
