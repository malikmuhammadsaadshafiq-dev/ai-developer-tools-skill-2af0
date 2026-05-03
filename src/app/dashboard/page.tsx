import SkillRadar from '@/components/SkillRadar'
import StreakBadge from '@/components/StreakBadge'
import Link from 'next/link'
import { ArrowRight, TrendingDown, CheckCircle, XCircle, Clock } from 'lucide-react'

const WEAK_AREAS = ['Testing', 'Data Structures', 'Debugging']

const RECENT_ATTEMPTS = [
  { id: 'a1', title: 'Implement a max-heap from scratch', score: 84, passed: true, date: '2 hours ago', topic: 'Data Structures' },
  { id: 'a2', title: 'Write a recursive flatten function', score: 91, passed: true, date: 'Yesterday', topic: 'Algorithms' },
  { id: 'a3', title: 'Identify the memory leak', score: 38, passed: false, date: 'Yesterday', topic: 'Debugging' },
  { id: 'a4', title: 'Implement LRU cache', score: 72, passed: true, date: '3 days ago', topic: 'Data Structures' },
  { id: 'a5', title: 'Write unit tests for a parser', score: 44, passed: false, date: '3 days ago', topic: 'Testing' },
]

const TOP_STATS = [
  { label: 'Challenges completed', value: '47', delta: '+3 this week' },
  { label: 'Average score', value: '73.4', delta: '+4.2 vs last month', mono: true },
  { label: 'Total practice time', value: '14.2h', delta: 'this month' },
]

export default function DashboardPage() {
  return (
    <div className="min-h-[100dvh] pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs text-sky-400 font-mono uppercase tracking-widest mb-2">Dashboard</p>
            <h1 className="text-3xl font-bold tracking-tighter text-white">
              Good morning, Alex.
            </h1>
            <p className="text-zinc-500 text-sm mt-1">You have 3 recommended challenges waiting.</p>
          </div>
          <Link
            href="/practice"
            className="inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-400 active:scale-[0.98] text-white px-5 py-2.5 rounded-md text-sm font-medium transition-all duration-150 self-start"
          >
            Practice now <ArrowRight size={14} />
          </Link>
        </div>

        {/* Top stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {TOP_STATS.map(({ label, value, delta, mono }) => (
            <div key={label} className="bg-surface border border-white/6 rounded-xl p-5">
              <p className="text-xs text-zinc-500 font-mono uppercase tracking-wider mb-2">{label}</p>
              <p className={`text-3xl font-bold text-white mb-0.5 ${mono ? 'mono-num' : ''}`}>{value}</p>
              <p className="text-xs text-zinc-600 font-mono">{delta}</p>
            </div>
          ))}
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">
          <div className="space-y-6">
            {/* Skill radar */}
            <SkillRadar />

            {/* Recent attempts */}
            <div className="bg-surface border border-white/6 rounded-2xl overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
                <h3 className="text-sm font-semibold text-zinc-300">Recent attempts</h3>
                <Link href="/practice" className="text-xs text-sky-400 hover:text-sky-300 transition-colors font-mono">
                  View all
                </Link>
              </div>
              <div className="divide-y divide-white/5">
                {RECENT_ATTEMPTS.map((attempt) => (
                  <div key={attempt.id} className="flex items-center gap-4 px-6 py-3.5">
                    {attempt.passed
                      ? <CheckCircle size={14} className="text-emerald-500 shrink-0" />
                      : <XCircle size={14} className="text-red-400 shrink-0" />
                    }
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-zinc-200 truncate">{attempt.title}</p>
                      <p className="text-xs text-zinc-600 font-mono mt-0.5">{attempt.topic}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className={`text-sm font-bold mono-num ${attempt.passed ? 'text-emerald-400' : 'text-red-400'}`}>
                        {attempt.score}
                      </p>
                      <p className="text-[10px] text-zinc-600 font-mono flex items-center gap-1 justify-end">
                        <Clock size={9} /> {attempt.date}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-5">
            <StreakBadge streak={9} longest={23} weeklyGoal={5} weeklyDone={3} />

            {/* Weak areas */}
            <div className="bg-surface border border-white/6 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <TrendingDown size={14} className="text-red-400" />
                <h3 className="text-sm font-semibold text-zinc-300">Weakest areas</h3>
              </div>
              <div className="space-y-3">
                {WEAK_AREAS.map((area, i) => (
                  <div key={area} className="flex items-center justify-between">
                    <span className="text-sm text-zinc-300">{area}</span>
                    <div className="flex items-center gap-3">
                      <div className="w-20 h-1 bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-red-500/70 rounded-full"
                          style={{ width: `${[54, 58, 67][i]}%` }}
                        />
                      </div>
                      <span className="text-xs text-red-400 font-mono w-8 text-right mono-num">
                        {[54, 58, 67][i]}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/practice"
                className="mt-5 w-full flex items-center justify-center gap-1.5 border border-white/8 hover:border-white/15 text-zinc-400 hover:text-white text-sm py-2.5 rounded-lg transition-all duration-150 font-medium"
              >
                Practice weak areas <ArrowRight size={12} />
              </Link>
            </div>

            {/* Next assessment */}
            <div className="bg-sky-500/8 border border-sky-500/20 rounded-2xl p-5">
              <p className="text-xs text-sky-400 font-mono uppercase tracking-widest mb-2">Scheduled</p>
              <p className="text-sm font-semibold text-zinc-200 mb-1">Next full assessment</p>
              <p className="text-xs text-zinc-500 mb-4 font-mono">Recommended every 30 days</p>
              <Link
                href="/assess"
                className="inline-flex items-center gap-1.5 text-sm text-sky-400 hover:text-sky-300 transition-colors font-medium"
              >
                Reassess now <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
