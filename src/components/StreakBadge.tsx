import { Flame, TrendingUp } from 'lucide-react'

interface Props {
  streak: number
  longest: number
  weeklyGoal?: number
  weeklyDone?: number
}

export default function StreakBadge({ streak, longest, weeklyGoal = 5, weeklyDone = 3 }: Props) {
  const pct = Math.min((weeklyDone / weeklyGoal) * 100, 100)
  const isHot = streak >= 7

  return (
    <div className="bg-surface border border-white/6 rounded-2xl p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest mb-1">Current Streak</p>
          <div className="flex items-end gap-2">
            <span className="text-4xl font-bold text-white mono-num">{streak}</span>
            <span className="text-zinc-500 mb-0.5 text-sm">days</span>
          </div>
        </div>
        <div
          className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
            isHot ? 'bg-orange-500/15' : 'bg-zinc-800'
          }`}
        >
          <Flame size={22} className={isHot ? 'text-orange-400' : 'text-zinc-500'} />
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-xs font-mono mb-1.5">
            <span className="text-zinc-500">This week</span>
            <span className="text-zinc-400">
              {weeklyDone}<span className="text-zinc-700">/{weeklyGoal}</span>
            </span>
          </div>
          <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-sky-500 rounded-full transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-white/5">
          <span className="text-xs text-zinc-600 font-mono">Personal best</span>
          <span className="flex items-center gap-1 text-xs text-zinc-400 font-mono">
            <TrendingUp size={11} className="text-emerald-500" />
            {longest} days
          </span>
        </div>
      </div>
    </div>
  )
}
