import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView, animate } from 'framer-motion';
import { Zap, Check, ArrowRight, Lock } from 'lucide-react';

/**
 * EdgeProShowcase
 * A self-contained, light-themed recreation of mlbedgepro.dev, built to show the
 * real product's design language inside the case study. Fully interactive:
 * switchable tabs, animated win-probability bars, a moving football, and
 * count-up stats. Intentionally light regardless of the portfolio theme so it
 * reads as the live app.
 */

// ── Diamond logo (matches the site mark) ──────────────────────────────────────
function EdgeLogo({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden>
      <defs>
        <linearGradient id="ep-logo" x1="0" y1="0" x2="48" y2="48">
          <stop offset="0" stopColor="#60a5fa" />
          <stop offset="1" stopColor="#2563eb" />
        </linearGradient>
      </defs>
      <path d="M24 3 L43 18 L24 45 L5 18 Z" fill="url(#ep-logo)" />
      <path d="M24 3 L43 18 L24 45 L5 18 Z" fill="none" stroke="#1e40af" strokeOpacity="0.35" strokeWidth="1.2" />
      <path d="M5 18 H43 M24 3 V45 M15 18 L24 45 L33 18" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.1" fill="none" />
    </svg>
  );
}

// ── Count-up stat ─────────────────────────────────────────────────────────────
function CountStat({ to, suffix = '', label }: { to: number; suffix?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setVal(v),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <div ref={ref} className="rounded-2xl border border-slate-200 bg-white px-4 py-5 text-center shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
      <div className="font-display text-3xl font-extrabold tracking-tight text-slate-900">
        {Math.round(val)}
        {suffix}
      </div>
      <div className="mt-1 text-xs font-medium text-slate-500">{label}</div>
    </div>
  );
}

// ── Animated probability bar ──────────────────────────────────────────────────
function ProbBar({ pct, from = '#3b82f6', to = '#14b8a6', delay = 0 }: { pct: number; from?: string; to?: string; delay?: number }) {
  return (
    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
      <motion.div
        className="h-full rounded-full"
        style={{ background: `linear-gradient(90deg, ${from}, ${to})` }}
        initial={{ width: 0 }}
        whileInView={{ width: `${pct}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay }}
      />
    </div>
  );
}

// ── Tabs config ───────────────────────────────────────────────────────────────
type TabId = 'nfl' | 'props' | 'soccer' | 'nba';
const TABS: { id: TabId; label: string; url: string }[] = [
  { id: 'nfl', label: 'NFL live tracker', url: 'edgepro.app/nfl/game' },
  { id: 'props', label: 'Real prop lines', url: 'edgepro.app/nba/props' },
  { id: 'soccer', label: 'Soccer match centre', url: 'edgepro.app/soccer' },
  { id: 'nba', label: 'NBA shot chart', url: 'edgepro.app/nba/game' },
];

const panelMotion = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
};

// ── NFL tab ───────────────────────────────────────────────────────────────────
function NflPanel() {
  return (
    <div className="grid gap-4 sm:grid-cols-[1.5fr_1fr]">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500 px-2.5 py-1 text-[11px] font-bold text-white">
            <motion.span
              className="h-1.5 w-1.5 rounded-full bg-white"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />
            Q2 8:21
          </span>
          <span className="text-xs font-medium text-slate-500">1st &amp; 10 at MIA 42</span>
        </div>
        <div className="mt-3 flex items-end justify-between">
          <div>
            <div className="text-[11px] font-bold tracking-wide text-slate-400">DET</div>
            <div className="font-display text-4xl font-extrabold text-slate-900">10</div>
          </div>
          <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">Drive · 5 plays · 27 yds</div>
          <div className="text-right">
            <div className="text-[11px] font-bold tracking-wide text-slate-400">MIA</div>
            <div className="font-display text-4xl font-extrabold text-slate-900">7</div>
          </div>
        </div>
        {/* Field */}
        <div className="relative mt-4 h-28 overflow-hidden rounded-xl">
          <div className="absolute inset-0 flex">
            <div className="h-full w-[12%] bg-blue-500" />
            <div className="relative h-full flex-1 bg-green-600">
              {[...Array(7)].map((_, i) => (
                <div key={i} className="absolute top-0 bottom-0 w-px bg-white/30" style={{ left: `${(i + 1) * 12.5}%` }} />
              ))}
              <div className="absolute top-0 bottom-0 left-[62%] w-1 bg-yellow-400" />
            </div>
            <div className="h-full w-[12%] bg-teal-500" />
          </div>
          {/* animated dashed path + ball */}
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 300 112" preserveAspectRatio="none" aria-hidden>
            <motion.path
              d="M70 86 Q150 20 196 64"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeDasharray="5 6"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: 'easeInOut' }}
            />
          </svg>
          <motion.div
            className="absolute h-3 w-4 rounded-[50%] bg-[#b45309] shadow"
            initial={{ offsetDistance: '0%' }}
            animate={{ left: ['22%', '48%', '65%'], top: ['74%', '20%', '56%'] }}
            transition={{ duration: 2.4, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
          />
        </div>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="text-[11px] font-bold uppercase tracking-wide text-slate-400">Win probability</div>
        <div className="mt-2 font-display text-5xl font-extrabold text-slate-900">66%</div>
        <div className="mt-1 text-sm font-medium text-slate-500">DET to win</div>
        <div className="mt-4">
          <ProbBar pct={66} />
        </div>
        <div className="mt-4 text-xs text-slate-400">Updates every 30s from the live feed</div>
      </div>
    </div>
  );
}

// ── Props tab ─────────────────────────────────────────────────────────────────
function PropCard({ initials, name, move, pct, grade, line, proj, delay }: {
  initials: string; name: string; move?: string; pct: number; grade: string; line: string; proj: string; delay: number;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">{initials}</div>
          <div>
            <div className="font-display text-base font-bold text-slate-900">{name}</div>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-bold tracking-wide text-green-600">DRAFTKINGS</span>
              {move && <span className="rounded-md bg-orange-50 px-1.5 py-0.5 text-[10px] font-semibold text-orange-600">▲ {move}</span>}
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="font-display text-2xl font-extrabold text-green-600">{pct}%</div>
          <div className="text-[11px] font-medium text-slate-500">{grade} · hit chance</div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between text-sm">
        <span className="font-semibold text-slate-800">{line}</span>
        <span className="text-slate-400">Model proj. {proj}</span>
      </div>
      <div className="mt-2">
        <ProbBar pct={pct} from="#4ade80" to="#16a34a" delay={delay} />
      </div>
    </div>
  );
}

function PropsPanel() {
  return (
    <div className="space-y-3">
      <PropCard initials="TM" name="Tyrese Maxey" move="24.5 → 26.5" pct={64} grade="A+" line="Over 26.5 Points" proj="29.4" delay={0} />
      <PropCard initials="JT" name="Jonathan Taylor" move="60.5 → 68.5" pct={62} grade="A+" line="Over 68.5 Rush Yds" proj="79.2" delay={0.1} />
      <PropCard initials="JB" name="Jalen Brunson" pct={59} grade="A" line="Over 6.5 Assists" proj="7.4" delay={0.2} />
    </div>
  );
}

// ── Soccer tab ────────────────────────────────────────────────────────────────
function SoccerPanel() {
  return (
    <div className="grid gap-4 sm:grid-cols-[1.5fr_1fr]">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-green-600 px-2.5 py-1 font-bold text-white">
            <motion.span className="h-1.5 w-1.5 rounded-full bg-white" animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.4, repeat: Infinity }} />
            48&apos;
          </span>
          <span className="font-semibold text-slate-500">Premier League</span>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div className="font-display text-lg font-bold text-slate-900">Arsenal</div>
          <div className="font-display text-3xl font-extrabold text-slate-900">1 – 0</div>
          <div className="font-display text-lg font-bold text-slate-900">Chelsea</div>
        </div>
        <div className="mt-4 text-[11px] font-bold uppercase tracking-wide text-slate-400">Momentum by 15&apos;</div>
        <div className="mt-2 flex h-10 items-end gap-1">
          {[40, 55, 70, 35, 60, 80, 50, 30].map((h, i) => (
            <motion.div
              key={i}
              className="flex-1 rounded-sm bg-blue-500/70"
              initial={{ height: 0 }}
              whileInView={{ height: `${h}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            />
          ))}
        </div>
        <div className="mt-4 text-xs text-slate-400">Expected goals 1.9 – 1.1 · likeliest score 2–1</div>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="text-[11px] font-bold uppercase tracking-wide text-slate-400">Win probability now</div>
        {[
          { label: 'ARS', pct: 49, color: '#ef4444' },
          { label: 'Draw', pct: 35, color: '#94a3b8' },
          { label: 'CHE', pct: 16, color: '#2563eb' },
        ].map((r, i) => (
          <div key={r.label} className="mt-3">
            <div className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-600">
              <span>{r.label}</span>
              <span>{r.pct}%</span>
            </div>
            <ProbBar pct={r.pct} from={r.color} to={r.color} delay={i * 0.1} />
          </div>
        ))}
      </div>
    </div>
  );
}

// ── NBA tab ───────────────────────────────────────────────────────────────────
function NbaPanel() {
  const shots = [
    { x: 20, y: 30, made: true }, { x: 35, y: 55, made: false }, { x: 50, y: 25, made: true },
    { x: 62, y: 60, made: true }, { x: 75, y: 40, made: false }, { x: 45, y: 70, made: true },
    { x: 30, y: 45, made: true }, { x: 68, y: 28, made: false }, { x: 55, y: 50, made: true },
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-[1.5fr_1fr]">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wide text-slate-400">Shot chart</span>
          <span className="rounded-full bg-orange-50 px-2 py-0.5 text-[11px] font-semibold text-orange-600">BOS on a 12–0 run</span>
        </div>
        <div className="relative mt-3 h-36 overflow-hidden rounded-xl bg-gradient-to-b from-amber-50 to-amber-100/60 ring-1 ring-amber-200/60">
          {/* key + arc */}
          <div className="absolute left-1/2 top-0 h-14 w-20 -translate-x-1/2 rounded-b-xl border-x-2 border-b-2 border-orange-300/70" />
          <div className="absolute left-1/2 top-14 h-10 w-24 -translate-x-1/2 rounded-b-full border-2 border-t-0 border-orange-300/60" />
          {shots.map((s, i) => (
            <motion.div
              key={i}
              className={`absolute h-3 w-3 rounded-full ${s.made ? 'bg-green-500' : 'border-2 border-red-400 bg-transparent'}`}
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.06 }}
            />
          ))}
        </div>
        <div className="mt-3 text-xs text-slate-400">Shot chart, scoring runs &amp; lead tracker</div>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="text-[11px] font-bold uppercase tracking-wide text-slate-400">Win probability</div>
        <div className="mt-2 font-display text-5xl font-extrabold text-slate-900">71%</div>
        <div className="mt-1 text-sm font-medium text-slate-500">BOS to win</div>
        <div className="mt-4"><ProbBar pct={71} /></div>
        <div className="mt-4 text-xs text-slate-400">Edge Power rank: BOS +8.4</div>
      </div>
    </div>
  );
}

const PANELS: Record<TabId, React.FC> = {
  nfl: NflPanel,
  props: PropsPanel,
  soccer: SoccerPanel,
  nba: NbaPanel,
};

// ── Main ──────────────────────────────────────────────────────────────────────
const EdgeProShowcase: React.FC = () => {
  const [tab, setTab] = useState<TabId>('nfl');
  const Panel = PANELS[tab];
  const active = TABS.find((t) => t.id === tab)!;

  return (
    <div
      className="overflow-hidden rounded-3xl border border-slate-200 p-6 sm:p-10"
      style={{
        background:
          'radial-gradient(1200px 400px at 80% -10%, rgba(37,99,235,0.08), transparent 60%), linear-gradient(180deg, #f1f5f9, #eef2f7)',
        backgroundColor: '#eef2f7',
      }}
    >
      {/* Brand + headline */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-2.5">
          <EdgeLogo />
          <span className="font-display text-xl font-extrabold tracking-tight text-slate-900">
            Edge <span className="text-blue-600">Pro</span>
          </span>
        </div>

        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-bold tracking-wide text-blue-700">
          <Zap size={13} strokeWidth={2.5} aria-hidden />
          LIVE NBA · NFL · SOCCER
        </div>

        <h3 className="mt-4 font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-slate-900 sm:text-5xl">
          Every live game.
          <br />
          Real prop lines.
          <br />
          <span className="text-blue-600">Your edge.</span>
        </h3>

        <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Live game trackers, real DraftKings prop lines and model-graded picks for the NBA, NFL and soccer,
          built for serious bettors who want every advantage.
        </p>

        <ul className="mt-5 space-y-2">
          {[
            'Every NBA, NFL & soccer game, free forever',
            'Live game trackers & win probability',
            'Standings, power rankings & the NBA Cup',
          ].map((f) => (
            <li key={f} className="flex items-center gap-2.5 text-sm text-slate-700">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-100">
                <Check size={12} strokeWidth={3} className="text-green-600" aria-hidden />
              </span>
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a
            href="https://mlbedgepro.dev/sign-up"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(37,99,235,0.7)] transition-all duration-300 hover:bg-blue-700 hover:shadow-[0_16px_38px_-10px_rgba(37,99,235,0.8)]"
          >
            Start free, no card
            <ArrowRight size={15} strokeWidth={2.5} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </a>
          <a
            href="https://mlbedgepro.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 transition-colors hover:text-blue-600"
          >
            See it live
            <ArrowRight size={14} strokeWidth={2.5} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </a>
        </div>
      </motion.div>

      {/* Browser mockup */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_30px_80px_-40px_rgba(15,23,42,0.35)]"
      >
        {/* chrome */}
        <div className="flex items-center gap-3 border-b border-slate-100 bg-slate-50 px-4 py-3">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-amber-400" />
            <span className="h-3 w-3 rounded-full bg-green-400" />
          </div>
          <div className="mx-auto flex w-full max-w-sm items-center justify-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs text-slate-400 ring-1 ring-slate-200">
            <Lock size={11} strokeWidth={2.5} aria-hidden />
            {active.url}
          </div>
        </div>

        {/* tabs */}
        <div className="flex flex-wrap gap-2 px-4 pt-4">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`relative rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                tab === t.id ? 'text-white' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {tab === t.id && (
                <motion.span
                  layoutId="ep-tab"
                  className="absolute inset-0 rounded-full bg-blue-600"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10">{t.label}</span>
            </button>
          ))}
        </div>

        {/* panel */}
        <div className="p-4">
          <AnimatePresence mode="wait">
            <motion.div key={tab} {...panelMotion}>
              <Panel />
            </motion.div>
          </AnimatePresence>
          <p className="mt-4 text-center text-xs text-slate-400">Sample data · the real tool updates live</p>
        </div>
      </motion.div>

      {/* stat strip */}
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <CountStat to={3} label="sports in full swing" />
        <CountStat to={10} label="soccer leagues" />
        <CountStat to={18} label="NFL weeks, every score" />
        <CountStat to={1000} suffix="+" label="markets per game" />
      </div>
    </div>
  );
};

export default EdgeProShowcase;
