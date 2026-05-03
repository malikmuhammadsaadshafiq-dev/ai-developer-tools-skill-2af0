import Link from 'next/link'
import { Clock, Code2, ChevronRight, CheckCircle } from 'lucide-react'

export interface Challenge {
  id: string
  title: string
  difficulty: 'easy' | 'medium' | 'hard'
  topic: string
  timeEstimate: number
  language: string
  completionRate: number
  completed?: boolean
}

const DIFF_CONFIG = {
  easy: {
    label: 'Easy',
    className: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    dot: 'bg-emerald-400',
  },
  medium: {
    label: 'Medium',
    className: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    dot: 'bg-amber-400',
  },
  hard: {
    label: 'Hard',
    className: 'text-red-400 bg-red-500/10 border-red-500/20',
    dot: 'bg-red-400',
  },
}

export default function ChallengeCard({ challenge }: { challenge: Challenge }) {
  const diff = DIFF_CONFIG[challenge.difficulty]

  return (
    <Link href={`/practice/${challenge.id}`}>
      <div className="group bg-surface border border-white/6 hover:border-sky-500/25 rounded-xl p-5 transition-all duration-200 cursor-pointer relative overflow-hidden">
        {challenge.completed && (
          <div className="absolute top-4 right-4">
            <CheckCircle size={15} className="text-emerald-500" />
          </div>
        )}

        <div className="flex items-center gap-2 flex-wrap mb-3">
          <span className={`inline-flex items-center gap-1.5 text-xs font-mono px-2 py-0.5 rounded-full border ${diff.className}`}>
            <span className={`w-1 h-1 rounded-full ${diff.dot}`} />
            {diff.label}
          </span>
          <span className="text-xs text-zinc-500 bg-zinc-800/80 px-2 py-0.5 rounded-full font-mono border border-white/5">
            {challenge.topic}
          </span>
        </div>

        <h3 className="text-sm font-semibold text-zinc-200 group-hover:text-white transition-colors mb-4 pr-6">
          {challenge.title}
        </h3>

        <div className="flex items-center gap-4 pt-3 border-t border-white/5">
          <span className="flex items-center gap-1.5 text-xs text-zinc-600 font-mono">
            <Clock size={11} /> {challenge.timeEstimate}m
          </span>
          <span className="flex items-center gap-1.5 text-xs text-zinc-600 font-mono">
            <Code2 size={11} /> {challenge.language}
          </span>
          <span className="text-xs text-zinc-700 font-mono ml-auto">
            {challenge.completionRate}% solved
          </span>
          <ChevronRight
            size={13}
            className="text-zinc-700 group-hover:text-sky-400 group-hover:translate-x-0.5 transition-all duration-150"
          />
        </div>
      </div>
    </Link>
  )
}
