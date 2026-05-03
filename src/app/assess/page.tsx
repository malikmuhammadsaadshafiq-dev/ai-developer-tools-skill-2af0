'use client'

import { useState, useEffect, useCallback } from 'react'
import CodeEditor from '@/components/CodeEditor'
import DiagnosticReport, { SkillResult } from '@/components/DiagnosticReport'
import HintToggle from '@/components/HintToggle'
import { ArrowRight, Clock, ChevronLeft } from 'lucide-react'

const STACKS = ['Python', 'TypeScript', 'Go', 'Rust', 'SQL', 'Java'] as const

interface ChallengeData {
  id: string
  title: string
  description: string
  constraints: string[]
  starter: string
  hint: string
  skill: string
  language: string
}

const CHALLENGES: ChallengeData[] = [
  {
    id: 'c1', title: 'Implement binary search',
    description: 'Given a sorted integer array and a target value, implement binary search iteratively. Return the index of target, or -1 if not found.',
    constraints: ['1 ≤ arr.length ≤ 10⁵', 'Array is sorted ascending', 'All values are distinct'],
    starter: 'def binary_search(arr: list[int], target: int) -> int:\n    # Implement binary search\n    pass\n',
    hint: 'Use left=0 and right=len(arr)-1. mid=(left+right)//2. If arr[mid]==target return mid. If arr[mid]<target move left=mid+1, else right=mid-1.',
    skill: 'Algorithms', language: 'python',
  },
  {
    id: 'c2', title: 'Reverse a linked list',
    description: 'Implement a function that reverses a singly linked list in-place and returns the new head node.',
    constraints: ['0 ≤ n ≤ 5000', 'Return null for empty list', 'O(n) time, O(1) space'],
    starter: 'class Node:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\ndef reverse_list(head):\n    # Your implementation\n    pass\n',
    hint: 'Track prev=None, curr=head. In each step: save next, point curr.next back to prev, advance both. Return prev when done.',
    skill: 'Data Structures', language: 'python',
  },
  {
    id: 'c3', title: 'Find and fix the bug',
    description: 'The function below should return the nth Fibonacci number but contains a logic bug. Identify and fix it.',
    constraints: ['n ≥ 0', 'fib(0)=0, fib(1)=1', 'Return correct value after your fix'],
    starter: 'def fibonacci(n: int) -> int:\n    if n <= 0:\n        return 0\n    if n == 1:\n        return 1\n    a, b = 0, 1\n    for i in range(n):   # Bug is on this line\n        a, b = b, a + b\n    return a\n',
    hint: 'The loop runs n times but should run n-1 times (for n≥2), OR change `return a` to `return b`. Pick one fix.',
    skill: 'Debugging', language: 'python',
  },
  {
    id: 'c4', title: 'SQL: top N per group',
    description: 'Write a query returning the top 2 highest-paid employees per department from the employees table (id, name, department, salary).',
    constraints: ['Use standard SQL (PostgreSQL syntax)', 'Ties should both appear', 'Return name, department, salary'],
    starter: '-- employees(id, name, department, salary)\n\nSELECT name, department, salary\nFROM (\n    SELECT name, department, salary,\n           -- Add window function here\n    FROM employees\n) ranked\nWHERE -- filter top 2\n',
    hint: 'Use ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) as rn in the subquery, then WHERE rn <= 2 in the outer query.',
    skill: 'Algorithms', language: 'sql',
  },
  {
    id: 'c5', title: 'Implement an LRU cache',
    description: 'Implement an LRU cache class with get(key) → int and put(key, value) → None. Both operations must run in O(1). Evict least-recently-used when over capacity.',
    constraints: ['1 ≤ capacity ≤ 3000', 'get returns -1 if key missing', 'put updates value if key exists'],
    starter: 'class LRUCache:\n    def __init__(self, capacity: int):\n        pass\n\n    def get(self, key: int) -> int:\n        pass\n\n    def put(self, key: int, value: int) -> None:\n        pass\n',
    hint: 'Use Python OrderedDict. On get: move_to_end(key). On put: if full, popitem(last=False) to evict LRU. Both become O(1) amortized.',
    skill: 'Data Structures', language: 'python',
  },
]

const MOCK_RESULTS: SkillResult[] = [
  { name: 'Algorithms', score: 74, delta: +6, status: 'average' },
  { name: 'Data Structures', score: 51, delta: -12, status: 'weak' },
  { name: 'Debugging', score: 83, delta: +9, status: 'strong' },
  { name: 'System Design', score: 68, delta: +2, status: 'average' },
  { name: 'Testing', score: 47, delta: -18, status: 'weak' },
]

function fmt(s: number) {
  const m = Math.floor(s / 60).toString().padStart(2, '0')
  const sec = (s % 60).toString().padStart(2, '0')
  return `${m}:${sec}`
}

export default function AssessPage() {
  const [step, setStep] = useState<'stack' | 'challenge' | 'done'>('stack')
  const [stack, setStack] = useState('')
  const [idx, setIdx] = useState(0)
  const [codes, setCodes] = useState<string[]>(CHALLENGES.map((c) => c.starter))
  const [timeLeft, setTimeLeft] = useState(600)

  const challenge = CHALLENGES[idx]

  useEffect(() => {
    if (step !== 'challenge') return
    setTimeLeft(600)
    const id = setInterval(() => setTimeLeft((t) => (t > 0 ? t - 1 : 0)), 1000)
    return () => clearInterval(id)
  }, [step, idx])

  const handleNext = useCallback(() => {
    if (idx < CHALLENGES.length - 1) {
      setIdx((i) => i + 1)
    } else {
      setStep('done')
    }
  }, [idx])

  const handleCode = useCallback((val: string | undefined) => {
    setCodes((prev) => { const next = [...prev]; next[idx] = val ?? ''; return next })
  }, [idx])

  if (step === 'done') {
    return (
      <div className="min-h-[100dvh] pt-24 pb-20">
        <div className="max-w-2xl mx-auto px-6">
          <DiagnosticReport stack={stack || 'Python'} results={MOCK_RESULTS} overallScore={66} />
        </div>
      </div>
    )
  }

  if (step === 'challenge') {
    return (
      <div className="min-h-[100dvh] pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-6">
          {/* Progress bar */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <button onClick={() => setStep('stack')} className="text-zinc-600 hover:text-zinc-300 transition-colors">
                <ChevronLeft size={18} />
              </button>
              <div className="flex gap-1.5">
                {CHALLENGES.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      i < idx ? 'bg-sky-500 w-8' : i === idx ? 'bg-sky-400 w-8' : 'bg-zinc-800 w-4'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-zinc-500 font-mono">{idx + 1}/{CHALLENGES.length}</span>
            </div>
            <div className={`flex items-center gap-1.5 text-sm font-mono font-bold ${timeLeft < 120 ? 'text-red-400' : 'text-zinc-400'}`}>
              <Clock size={13} />
              {fmt(timeLeft)}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-6">
            {/* Problem pane */}
            <div className="space-y-5">
              <div>
                <span className="text-xs text-sky-400 font-mono">{challenge.skill}</span>
                <h2 className="text-xl font-bold text-white tracking-tight mt-1">{challenge.title}</h2>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">{challenge.description}</p>
              {challenge.constraints.length > 0 && (
                <div>
                  <p className="text-xs text-zinc-600 font-mono uppercase tracking-wide mb-2">Constraints</p>
                  <ul className="space-y-1">
                    {challenge.constraints.map((c) => (
                      <li key={c} className="text-xs text-zinc-500 font-mono flex gap-2">
                        <span className="text-sky-600">›</span>{c}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <HintToggle hint={challenge.hint} />
            </div>

            {/* Editor pane */}
            <div className="space-y-4">
              <CodeEditor
                value={codes[idx]}
                onChange={handleCode}
                language={challenge.language}
                height={340}
              />
              <div className="flex gap-3">
                <button className="flex-1 border border-white/10 hover:border-white/20 text-zinc-400 hover:text-white py-2.5 rounded-lg text-sm font-medium transition-all duration-150">
                  Run code
                </button>
                <button
                  onClick={handleNext}
                  className="flex-1 flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-400 active:scale-[0.98] text-white py-2.5 rounded-lg text-sm font-medium transition-all duration-150"
                >
                  {idx < CHALLENGES.length - 1 ? 'Submit & next' : 'Submit & finish'}
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Stack selection
  return (
    <div className="min-h-[100dvh] flex items-center justify-center pt-16 px-4">
      <div className="w-full max-w-lg">
        <div className="text-center mb-10">
          <p className="text-xs text-sky-400 font-mono uppercase tracking-widest mb-3">Step 1 of 2</p>
          <h1 className="text-3xl font-bold text-white tracking-tight mb-3">Choose your stack</h1>
          <p className="text-zinc-400 text-sm leading-relaxed max-w-[38ch] mx-auto">
            You will complete 5 timed challenges. Pick the language you use most at work.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
          {STACKS.map((s) => (
            <button
              key={s}
              onClick={() => setStack(s)}
              className={`py-4 rounded-xl border text-sm font-mono font-medium transition-all duration-150 ${
                stack === s
                  ? 'bg-sky-500/15 border-sky-500/40 text-sky-300'
                  : 'bg-surface border-white/8 text-zinc-400 hover:border-white/20 hover:text-zinc-200'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <button
          disabled={!stack}
          onClick={() => setStep('challenge')}
          className="w-full flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-400 disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.98] text-white py-3.5 rounded-xl text-sm font-medium transition-all duration-150"
        >
          Begin assessment <ArrowRight size={15} />
        </button>
        <p className="text-center text-xs text-zinc-600 mt-4 font-mono">~25 minutes · 5 challenges · 10 min each</p>
      </div>
    </div>
  )
}
