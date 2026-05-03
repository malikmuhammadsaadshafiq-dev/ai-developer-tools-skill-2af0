import Link from 'next/link'
import { ArrowRight, TrendingDown } from 'lucide-react'

const AVATARS = [
  { initials: 'MO', bg: 'bg-indigo-700' },
  { initials: 'TL', bg: 'bg-emerald-700' },
  { initials: 'RC', bg: 'bg-rose-700' },
  { initials: 'KP', bg: 'bg-amber-700' },
]

export default function Hero() {
  return (
    <section className="min-h-[100dvh] flex items-center pt-16 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full py-20 relative">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2.5 bg-sky-500/10 border border-sky-500/20 rounded-full px-3.5 py-1.5 mb-10">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
              <span className="text-xs text-sky-400 font-mono tracking-wide">
                703 upvotes: &quot;I forgot how to code without AI&quot;
              </span>
            </div>

            <h1 className="text-[3.25rem] lg:text-[4.25rem] font-bold tracking-tighter leading-[0.92] text-white mb-6">
              Stay sharp<br />
              while AI codes<br />
              <span className="text-sky-400">for you.</span>
            </h1>

            <p className="text-zinc-400 text-lg leading-relaxed mb-10 max-w-[50ch]">
              GitHub Copilot is brilliant — but it is quietly eroding your fundamentals.
              SharpDev keeps your real skills intact through daily deliberate practice
              and honest gap assessment.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <Link
                href="/assess"
                className="inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-400 active:scale-[0.98] text-white px-6 py-3 rounded-md font-medium transition-all duration-150"
              >
                Assess my skills <ArrowRight size={15} />
              </Link>
              <Link
                href="/practice"
                className="inline-flex items-center gap-2 border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white px-6 py-3 rounded-md font-medium transition-all duration-150"
              >
                Browse challenges
              </Link>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex -space-x-2.5">
                {AVATARS.map(({ initials, bg }) => (
                  <div
                    key={initials}
                    className={`w-8 h-8 rounded-full ${bg} border-2 border-bg flex items-center justify-center text-[10px] font-mono font-bold text-white`}
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <p className="text-sm text-zinc-500">
                <span className="text-zinc-200 font-semibold mono-num">2,847</span>{' '}
                developers keeping their edge
              </p>
            </div>
          </div>

          <div className="hidden lg:block">
            <HeroCodePanel />
          </div>
        </div>
      </div>
    </section>
  )
}

function HeroCodePanel() {
  return (
    <div className="relative ml-4">
      <div className="bg-surface rounded-2xl border border-white/8 overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.7)]">
        <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/5 bg-card/50">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
          <span className="text-xs text-zinc-500 font-mono ml-2">binary_search.py</span>
        </div>
        <div className="p-5 font-mono text-[13px] leading-7 text-zinc-300">
          <p><span className="text-purple-400">def</span> <span className="text-sky-300">binary_search</span>(arr, target):</p>
          <p className="pl-6">left, right <span className="text-zinc-500">=</span> 0, len(arr) <span className="text-zinc-500">-</span> 1</p>
          <p className="pl-6 bg-sky-500/8 -mx-5 px-11"><span className="text-purple-400">while</span> left <span className="text-zinc-500">&lt;=</span> right:</p>
          <p className="pl-12">mid <span className="text-zinc-500">=</span> (left <span className="text-zinc-500">+</span> right) <span className="text-zinc-500">//</span> 2</p>
          <p className="pl-12 text-emerald-600 italic"><span className="text-emerald-500">#</span> can you finish this?</p>
          <p className="pl-12 flex items-center">
            <span className="text-zinc-400">if arr[mid] ==</span>
            <span className="ml-1 inline-block w-[9px] h-[1.15em] bg-sky-400 animate-blink align-middle translate-y-[1px]" />
          </p>
        </div>
        <div className="px-5 pb-5 pt-3 border-t border-white/5">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[11px] text-zinc-500 font-mono">Algorithm recall</span>
            <span className="text-[11px] text-red-400 font-mono flex items-center gap-1">
              <TrendingDown size={10} /> 63% <span className="text-zinc-700 mx-1">→</span> 41%
            </span>
          </div>
          <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
            <div className="h-full w-[41%] bg-gradient-to-r from-red-500 to-orange-400 rounded-full" />
          </div>
        </div>
      </div>
      <div className="absolute -bottom-4 -left-4 bg-emerald-950/90 border border-emerald-800/40 rounded-xl px-4 py-2.5 backdrop-blur-sm shadow-lg">
        <p className="text-[11px] text-emerald-400 font-mono">+14% recall after 7 days of practice</p>
      </div>
    </div>
  )
}
