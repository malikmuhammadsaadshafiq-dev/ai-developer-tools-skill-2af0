import { AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export interface SkillResult {
  name: string
  score: number
  delta: number
  status: 'strong' | 'average' | 'weak'
}

interface Props {
  stack: string
  results: SkillResult[]
  overallScore: number
}

const STATUS_CONFIG = {
  strong: { bar: 'bg-emerald-500', badge: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20', label: 'Strong' },
  average: { bar: 'bg-sky-500', badge: 'text-sky-400 bg-sky-500/10 border-sky-500/20', label: 'Average' },
  weak: { bar: 'bg-red-500', badge: 'text-red-400 bg-red-500/10 border-red-500/20', label: 'Weak' },
}

function scoreColor(score: number): string {
  if (score >= 70) return 'text-emerald-400'
  if (score >= 50) return 'text-sky-400'
  return 'text-red-400'
}

export default function DiagnosticReport({ stack, results, overallScore }: Props) {
  const weakAreas = results.filter((r) => r.status === 'weak').map((r) => r.name)
  const allStrong = results.every((r) => r.status === 'strong')

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest mb-1">Diagnostic Report</p>
          <h2 className="text-2xl font-bold text-white tracking-tight">{stack} Assessment</h2>
        </div>
        <div className="text-right shrink-0">
          <p className="text-xs text-zinc-500 font-mono mb-1">Overall</p>
          <p className={`text-4xl font-bold mono-num ${scoreColor(overallScore)}`}>
            {overallScore}
            <span className="text-base text-zinc-600 font-normal">/100</span>
          </p>
        </div>
      </div>

      <div className="space-y-2.5">
        {results.map((r) => {
          const cfg = STATUS_CONFIG[r.status]
          return (
            <div key={r.name} className="bg-surface rounded-xl border border-white/6 px-4 py-4">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-sm font-medium text-zinc-200">{r.name}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full border font-mono ${cfg.badge}`}>
                  {cfg.label}
                </span>
              </div>
              <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className={`h-full ${cfg.bar} rounded-full transition-all duration-700`}
                  style={{ width: `${r.score}%` }}
                />
              </div>
              <div className="flex justify-between mt-1.5">
                <span className="text-xs font-mono text-zinc-500 mono-num">{r.score}/100</span>
                <span className={`text-xs font-mono mono-num ${r.delta >= 0 ? 'text-emerald-500' : 'text-red-400'}`}>
                  {r.delta >= 0 ? '+' : ''}{r.delta}% vs avg
                </span>
              </div>
            </div>
          )
        })}
      </div>

      {weakAreas.length > 0 && (
        <div className="bg-amber-500/8 border border-amber-500/20 rounded-xl p-4 flex gap-3">
          <AlertCircle size={15} className="text-amber-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-amber-300 mb-1">Focus areas identified</p>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Your diagnostic shows gaps in{' '}
              <strong className="text-zinc-300">{weakAreas.join(', ')}</strong>.
              Start with the practice feed to rebuild them systematically.
            </p>
          </div>
        </div>
      )}

      {allStrong && (
        <div className="bg-emerald-500/8 border border-emerald-500/20 rounded-xl p-4 flex gap-3">
          <CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" />
          <p className="text-sm text-zinc-300">Solid fundamentals across the board. Keep the daily streak going.</p>
        </div>
      )}

      <div className="flex gap-3 pt-2">
        <Link
          href="/practice"
          className="flex-1 inline-flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-400 text-white px-4 py-2.5 rounded-md text-sm font-medium transition-all duration-150 active:scale-[0.98]"
        >
          Start practice feed <ArrowRight size={14} />
        </Link>
        <Link
          href="/dashboard"
          className="flex items-center justify-center gap-2 border border-white/10 hover:border-white/20 text-zinc-400 hover:text-white px-4 py-2.5 rounded-md text-sm font-medium transition-all duration-150"
        >
          View dashboard
        </Link>
      </div>
    </div>
  )
}
