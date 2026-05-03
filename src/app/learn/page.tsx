import { BookOpen, Clock, Layers, ArrowRight, Lock } from 'lucide-react'

interface Path {
  id: string
  title: string
  description: string
  topic: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  modules: number
  hours: number
  progress: number
  locked?: boolean
  accent: string
  icon: string
}

const PATHS: Path[] = [
  {
    id: 'algo-refresh',
    title: 'Algorithm Recall Refresh',
    description: 'Rebuild intuition for sorting, searching, and graph traversal without referencing docs.',
    topic: 'Algorithms',
    level: 'Intermediate',
    modules: 8,
    hours: 6,
    progress: 37,
    accent: 'sky',
    icon: 'A',
  },
  {
    id: 'ds-fundamentals',
    title: 'Data Structure Fundamentals',
    description: 'Linked lists, trees, heaps, and hash maps — implemented from scratch, not imported.',
    topic: 'Data Structures',
    level: 'Beginner',
    modules: 12,
    hours: 9,
    progress: 0,
    accent: 'emerald',
    icon: 'D',
  },
  {
    id: 'sys-design-primer',
    title: 'System Design Primer',
    description: 'Distributed systems concepts you should be able to articulate without AI assist.',
    topic: 'System Design',
    level: 'Advanced',
    modules: 10,
    hours: 14,
    progress: 0,
    locked: true,
    accent: 'violet',
    icon: 'S',
  },
  {
    id: 'debugging-mindset',
    title: 'Debugging Without Autocomplete',
    description: 'Systematic approaches to isolating bugs when your AI assistant is unavailable.',
    topic: 'Debugging',
    level: 'Intermediate',
    modules: 6,
    hours: 4,
    progress: 83,
    accent: 'amber',
    icon: 'B',
  },
  {
    id: 'code-review-craft',
    title: 'Code Review as a Craft',
    description: 'What to look for, what to say, and how to leave reviews that actually improve code.',
    topic: 'Code Review',
    level: 'Intermediate',
    modules: 7,
    hours: 5,
    progress: 0,
    accent: 'rose',
    icon: 'R',
  },
  {
    id: 'testing-discipline',
    title: 'Testing Discipline',
    description: 'Unit, integration, and property-based testing — the habits that prevent production fires.',
    topic: 'Testing',
    level: 'Beginner',
    modules: 9,
    hours: 7,
    progress: 0,
    locked: true,
    accent: 'teal',
    icon: 'T',
  },
]

const LEVEL_BADGE: Record<string, string> = {
  Beginner: 'text-emerald-400 bg-emerald-500/10',
  Intermediate: 'text-sky-400 bg-sky-500/10',
  Advanced: 'text-violet-400 bg-violet-500/10',
}

const ACCENT_COLORS: Record<string, string> = {
  sky: 'bg-sky-500/10 text-sky-300 border-sky-500/20',
  emerald: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
  violet: 'bg-violet-500/10 text-violet-300 border-violet-500/20',
  amber: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
  rose: 'bg-rose-500/10 text-rose-300 border-rose-500/20',
  teal: 'bg-teal-500/10 text-teal-300 border-teal-500/20',
}

export default function LearnPage() {
  return (
    <div className="min-h-[100dvh] pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <p className="text-xs text-sky-400 font-mono uppercase tracking-widest mb-3">Learning paths</p>
          <h1 className="text-4xl font-bold tracking-tighter text-white mb-4">
            Context-aware curricula,<br />built around your gaps.
          </h1>
          <p className="text-zinc-400 max-w-[48ch] leading-relaxed">
            Paths adapt to your diagnostic report. Complete your assessment first
            for a personalized sequence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PATHS.map((path) => (
            <div
              key={path.id}
              className={`bg-surface border border-white/6 rounded-2xl p-6 flex flex-col justify-between gap-5 group transition-all duration-200 ${
                path.locked ? 'opacity-60' : 'hover:border-white/12'
              }`}
            >
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center text-sm font-bold font-mono ${ACCENT_COLORS[path.accent]}`}>
                    {path.icon}
                  </div>
                  {path.locked && (
                    <span className="flex items-center gap-1 text-[10px] text-zinc-600 font-mono bg-zinc-800/60 px-2 py-1 rounded-full border border-white/5">
                      <Lock size={9} /> Locked
                    </span>
                  )}
                  {!path.locked && path.progress > 0 && (
                    <span className="text-[10px] text-emerald-400 font-mono bg-emerald-500/10 px-2 py-1 rounded-full">
                      {path.progress}% done
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-white mb-2 tracking-tight leading-snug">
                  {path.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-4">{path.description}</p>

                <div className="flex items-center gap-3 flex-wrap">
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${LEVEL_BADGE[path.level]}`}>
                    {path.level}
                  </span>
                  <span className="flex items-center gap-1 text-[10px] text-zinc-600 font-mono">
                    <Layers size={10} /> {path.modules} modules
                  </span>
                  <span className="flex items-center gap-1 text-[10px] text-zinc-600 font-mono">
                    <Clock size={10} /> ~{path.hours}h
                  </span>
                </div>
              </div>

              <div>
                {path.progress > 0 && (
                  <div className="mb-4">
                    <div className="h-0.5 bg-zinc-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full"
                        style={{ width: `${path.progress}%` }}
                      />
                    </div>
                  </div>
                )}

                <button
                  disabled={path.locked}
                  className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                    path.locked
                      ? 'bg-zinc-800/60 text-zinc-600 cursor-not-allowed'
                      : path.progress > 0
                      ? 'bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border border-sky-500/20'
                      : 'border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white'
                  }`}
                >
                  {path.locked
                    ? 'Complete assessment to unlock'
                    : path.progress > 0
                    ? 'Continue path'
                    : 'Start learning'}
                  {!path.locked && <ArrowRight size={13} />}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-surface border border-white/6 rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <BookOpen size={18} className="text-sky-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-zinc-200 mb-1">Paths personalized to your diagnostic</p>
              <p className="text-sm text-zinc-500">Take the assessment to unlock a custom learning sequence based on your real gaps.</p>
            </div>
          </div>
          <a
            href="/assess"
            className="shrink-0 inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-400 text-white px-5 py-2.5 rounded-md text-sm font-medium transition-all duration-150 active:scale-[0.98]"
          >
            Take assessment <ArrowRight size={13} />
          </a>
        </div>
      </div>
    </div>
  )
}
