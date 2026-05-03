'use client'

import { useState } from 'react'
import ChallengeCard, { Challenge } from '@/components/ChallengeCard'
import { Filter, Search } from 'lucide-react'

const ALL_CHALLENGES: Challenge[] = [
  { id: 'p-01', title: 'Implement a stack using two queues', difficulty: 'easy', topic: 'Data Structures', timeEstimate: 15, language: 'Python', completionRate: 78 },
  { id: 'p-02', title: 'Find all permutations of a string', difficulty: 'medium', topic: 'Algorithms', timeEstimate: 20, language: 'Python', completionRate: 54 },
  { id: 'p-03', title: 'Detect a cycle in a directed graph', difficulty: 'medium', topic: 'Algorithms', timeEstimate: 25, language: 'Python', completionRate: 41 },
  { id: 'p-04', title: 'Write tests for a rate limiter class', difficulty: 'medium', topic: 'Testing', timeEstimate: 20, language: 'Python', completionRate: 36, completed: true },
  { id: 'p-05', title: 'Implement merge sort without stdlib', difficulty: 'medium', topic: 'Algorithms', timeEstimate: 25, language: 'Python', completionRate: 62 },
  { id: 'p-06', title: 'SQL: find duplicate rows efficiently', difficulty: 'easy', topic: 'SQL', timeEstimate: 15, language: 'SQL', completionRate: 71 },
  { id: 'p-07', title: 'Diagnose a failing async pipeline', difficulty: 'hard', topic: 'Debugging', timeEstimate: 30, language: 'Python', completionRate: 23 },
  { id: 'p-08', title: 'Implement trie insert and search', difficulty: 'medium', topic: 'Data Structures', timeEstimate: 20, language: 'Python', completionRate: 49, completed: true },
  { id: 'p-09', title: 'Flatten a nested dictionary', difficulty: 'easy', topic: 'Algorithms', timeEstimate: 15, language: 'Python', completionRate: 83 },
  { id: 'p-10', title: 'Design a thread-safe counter', difficulty: 'hard', topic: 'System Design', timeEstimate: 30, language: 'Python', completionRate: 31 },
  { id: 'p-11', title: 'Write property-based tests for a parser', difficulty: 'hard', topic: 'Testing', timeEstimate: 30, language: 'Python', completionRate: 19 },
  { id: 'p-12', title: 'Implement a bloom filter', difficulty: 'hard', topic: 'Data Structures', timeEstimate: 30, language: 'Python', completionRate: 27 },
]

const DIFFICULTIES = ['All', 'easy', 'medium', 'hard'] as const
const TOPICS = ['All', 'Algorithms', 'Data Structures', 'Testing', 'Debugging', 'System Design', 'SQL']

type Diff = typeof DIFFICULTIES[number]

export default function PracticePage() {
  const [diff, setDiff] = useState<Diff>('All')
  const [topic, setTopic] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = ALL_CHALLENGES.filter((c) => {
    if (diff !== 'All' && c.difficulty !== diff) return false
    if (topic !== 'All' && c.topic !== topic) return false
    if (query && !c.title.toLowerCase().includes(query.toLowerCase())) return false
    return true
  })

  const DIFF_ACTIVE: Record<Diff, string> = {
    All: 'bg-zinc-700 text-zinc-100',
    easy: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    medium: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    hard: 'bg-red-500/20 text-red-300 border-red-500/30',
  }

  return (
    <div className="min-h-[100dvh] pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-10">
          <p className="text-xs text-sky-400 font-mono uppercase tracking-widest mb-3">Practice feed</p>
          <h1 className="text-4xl font-bold tracking-tighter text-white mb-3">
            Deliberate daily challenges.
          </h1>
          <p className="text-zinc-400 max-w-[46ch] leading-relaxed">
            Sorted by your weakest areas. Each challenge targets a specific skill and fits in under 30 minutes.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search challenges..."
              className="w-full bg-surface border border-white/8 focus:border-sky-500/40 rounded-lg pl-9 pr-4 py-2.5 text-sm text-zinc-300 placeholder-zinc-600 outline-none transition-colors font-mono"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <Filter size={13} className="text-zinc-600 shrink-0" />
            {DIFFICULTIES.map((d) => (
              <button
                key={d}
                onClick={() => setDiff(d)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-all duration-150 capitalize ${
                  diff === d
                    ? DIFF_ACTIVE[d]
                    : 'border-white/8 text-zinc-500 hover:border-white/15 hover:text-zinc-300'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Topic pills */}
        <div className="flex gap-2 flex-wrap mb-8 pb-8 border-b border-white/5">
          {TOPICS.map((t) => (
            <button
              key={t}
              onClick={() => setTopic(t)}
              className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all duration-150 ${
                topic === t
                  ? 'bg-sky-500/15 text-sky-400 border border-sky-500/30'
                  : 'bg-zinc-800/60 text-zinc-500 border border-white/5 hover:text-zinc-300 hover:border-white/15'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-24 border border-dashed border-white/8 rounded-2xl">
            <p className="text-zinc-500 font-mono text-sm mb-2">No challenges match your filters.</p>
            <button onClick={() => { setDiff('All'); setTopic('All'); setQuery('') }} className="text-xs text-sky-400 hover:text-sky-300 transition-colors font-mono">
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((c) => <ChallengeCard key={c.id} challenge={c} />)}
          </div>
        )}

        <p className="text-center text-xs text-zinc-700 font-mono mt-10">
          Showing {filtered.length} of {ALL_CHALLENGES.length} challenges
        </p>
      </div>
    </div>
  )
}
