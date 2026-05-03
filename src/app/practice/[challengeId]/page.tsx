'use client'

import { useState, useEffect, useCallback } from 'react'
import CodeEditor from '@/components/CodeEditor'
import HintToggle from '@/components/HintToggle'
import { Clock, ChevronLeft, Play, Send, CheckCircle2, XCircle, Loader2 } from 'lucide-react'
import Link from 'next/link'

interface ChallengeDetail {
  id: string
  title: string
  description: string
  difficulty: 'easy' | 'medium' | 'hard'
  topic: string
  starter: string
  hint: string
  language: string
  examples: { input: string; output: string; note?: string }[]
  constraints: string[]
}

const MOCK: ChallengeDetail = {
  id: 'demo',
  title: 'Implement binary search',
  description: 'Given a sorted array of distinct integers and a target value, return the index of the target if found. Otherwise, return -1. You must write an algorithm with O(log n) runtime complexity.',
  difficulty: 'easy',
  topic: 'Algorithms',
  starter: 'def binary_search(nums: list[int], target: int) -> int:\n    left, right = 0, len(nums) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        # Complete the logic\n        pass\n    return -1\n',
  hint: 'Compare arr[mid] with target. If equal, return mid. If arr[mid] < target, the answer must be in the right half — move left = mid+1. Otherwise move right = mid-1.',
  language: 'python',
  examples: [
    { input: 'nums=[-1,0,3,5,9,12], target=9', output: '4', note: '9 exists at index 4' },
    { input: 'nums=[-1,0,3,5,9,12], target=2', output: '-1', note: '2 does not exist' },
  ],
  constraints: [
    '1 ≤ nums.length ≤ 10⁴',
    '-10⁴ < nums[i], target < 10⁴',
    'All integers in nums are unique',
    'nums is sorted in ascending order',
  ],
}

const DIFF_BADGE: Record<string, string> = {
  easy: 'text-emerald-400 bg-emerald-500/10',
  medium: 'text-amber-400 bg-amber-500/10',
  hard: 'text-red-400 bg-red-500/10',
}

type RunState = 'idle' | 'running' | 'passed' | 'failed'

function fmt(s: number) {
  return `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`
}

export default function ChallengePage({ params }: { params: { challengeId: string } }) {
  const challenge = MOCK
  const [code, setCode] = useState(challenge.starter)
  const [runState, setRunState] = useState<RunState>('idle')
  const [output, setOutput] = useState('')
  const [timeLeft, setTimeLeft] = useState(1200)

  void params.challengeId // reserved for API fetch

  useEffect(() => {
    const id = setInterval(() => setTimeLeft((t) => (t > 0 ? t - 1 : 0)), 1000)
    return () => clearInterval(id)
  }, [])

  const handleRun = useCallback(async () => {
    setRunState('running')
    setOutput('')
    await new Promise((r) => setTimeout(r, 1400))
    const passed = code.includes('mid') && code.includes('left') && code.includes('right')
    setRunState(passed ? 'passed' : 'failed')
    setOutput(
      passed
        ? 'All test cases passed.\n✓ [-1,0,3,5,9,12], target=9  → 4\n✓ [-1,0,3,5,9,12], target=2  → -1\n✓ [5], target=5              → 0\n✓ [], target=1               → -1'
        : 'Test case failed.\n✗ [-1,0,3,5,9,12], target=9  → expected 4, got None\n\nHint: Make sure you return mid when arr[mid] == target.'
    )
  }, [code])

  const handleSubmit = useCallback(async () => {
    await handleRun()
  }, [handleRun])

  return (
    <div className="min-h-[100dvh] pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-5 py-2">
          <div className="flex items-center gap-4">
            <Link href="/practice" className="text-zinc-600 hover:text-zinc-300 transition-colors">
              <ChevronLeft size={18} />
            </Link>
            <div>
              <h1 className="text-base font-bold text-white leading-tight">{challenge.title}</h1>
              <div className="flex items-center gap-2 mt-0.5">
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${DIFF_BADGE[challenge.difficulty]}`}>
                  {challenge.difficulty}
                </span>
                <span className="text-[10px] text-zinc-600 font-mono">{challenge.topic}</span>
              </div>
            </div>
          </div>
          <div className={`flex items-center gap-1.5 font-mono font-bold text-sm ${timeLeft < 300 ? 'text-red-400' : 'text-zinc-400'}`}>
            <Clock size={13} /> {fmt(timeLeft)}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-5">
          {/* Problem pane */}
          <div className="space-y-5 lg:max-h-[calc(100dvh-10rem)] lg:overflow-y-auto lg:pr-2 scrollbar-thin">
            <p className="text-sm text-zinc-300 leading-relaxed">{challenge.description}</p>

            <div>
              <p className="text-xs text-zinc-600 font-mono uppercase tracking-wide mb-3">Examples</p>
              <div className="space-y-3">
                {challenge.examples.map((ex, i) => (
                  <div key={i} className="bg-surface rounded-xl border border-white/6 p-4 font-mono text-xs">
                    <p className="text-zinc-500 mb-1">Input:</p>
                    <p className="text-zinc-300 mb-2">{ex.input}</p>
                    <p className="text-zinc-500 mb-1">Output:</p>
                    <p className="text-emerald-400">{ex.output}</p>
                    {ex.note && <p className="text-zinc-600 mt-2 italic">{ex.note}</p>}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs text-zinc-600 font-mono uppercase tracking-wide mb-3">Constraints</p>
              <ul className="space-y-1">
                {challenge.constraints.map((c) => (
                  <li key={c} className="text-xs text-zinc-500 font-mono flex gap-2">
                    <span className="text-sky-600">›</span>{c}
                  </li>
                ))}
              </ul>
            </div>

            <HintToggle hint={challenge.hint} />
          </div>

          {/* Editor pane */}
          <div className="flex flex-col gap-4">
            <CodeEditor value={code} onChange={(v) => setCode(v ?? '')} language={challenge.language} height={400} />

            {/* Output */}
            {output && (
              <div className={`rounded-xl border p-4 font-mono text-xs leading-6 ${
                runState === 'passed'
                  ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-300'
                  : 'bg-red-500/5 border-red-500/20 text-red-300'
              }`}>
                <div className="flex items-center gap-2 mb-2">
                  {runState === 'passed'
                    ? <CheckCircle2 size={13} className="text-emerald-400" />
                    : <XCircle size={13} className="text-red-400" />
                  }
                  <span className="font-medium text-zinc-300">
                    {runState === 'passed' ? 'All tests passed' : 'Tests failed'}
                  </span>
                </div>
                <pre className="whitespace-pre-wrap text-zinc-400">{output}</pre>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={handleRun}
                disabled={runState === 'running'}
                className="flex items-center gap-2 border border-white/10 hover:border-white/20 text-zinc-400 hover:text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 disabled:opacity-50"
              >
                {runState === 'running'
                  ? <Loader2 size={14} className="animate-spin" />
                  : <Play size={14} />
                }
                Run
              </button>
              <button
                onClick={handleSubmit}
                disabled={runState === 'running'}
                className="flex-1 flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-400 active:scale-[0.98] disabled:opacity-50 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-150"
              >
                <Send size={14} /> Submit solution
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
