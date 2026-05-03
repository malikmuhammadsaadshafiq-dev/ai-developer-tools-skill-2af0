import { BarChart3, Zap, BookOpen, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function FeaturePillars() {
  return (
    <section className="py-28 max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2">
        <div>
          <span className="text-xs text-sky-400 font-mono tracking-widest uppercase">How it works</span>
          <h2 className="mt-3 text-4xl font-bold tracking-tighter text-white leading-tight">
            Three disciplines.<br />One sharp developer.
          </h2>
        </div>
        <div className="flex items-end">
          <p className="text-zinc-500 leading-relaxed max-w-[44ch] text-sm">
            Most developers discover their skill gaps during an interview or a production incident.
            SharpDev surfaces them before that moment.
          </p>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-4">
        <div className="bg-surface border border-white/6 rounded-2xl p-8 flex flex-col justify-between min-h-[320px] group hover:border-sky-500/20 transition-colors duration-300">
          <div>
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center mb-6">
              <BarChart3 size={18} className="text-sky-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3 tracking-tight">Assess</h3>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-[38ch]">
              Pick your stack and complete 5 targeted coding challenges. Get a precise diagnostic
              report showing exactly where your recall is fading — not generic scores, real gaps.
            </p>
          </div>
          <div className="mt-8 flex items-center gap-3">
            <div className="flex gap-1.5">
              {['Algorithms', 'Data Structures', 'Debugging', 'System Design'].map((tag) => (
                <span key={tag} className="text-[10px] font-mono text-zinc-500 bg-zinc-800/80 px-2 py-0.5 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <Link href="/assess" className="mt-6 inline-flex items-center gap-1.5 text-sm text-sky-400 hover:text-sky-300 transition-colors font-medium">
            Start assessment <ArrowRight size={13} />
          </Link>
        </div>

        <div className="flex flex-col gap-4">
          <div className="bg-surface border border-white/6 rounded-2xl p-7 flex-1 group hover:border-emerald-500/20 transition-colors duration-300">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-5">
              <Zap size={16} className="text-emerald-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2 tracking-tight">Practice</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Daily micro-challenges calibrated to your weakest areas. Deliberate, focused, and never more than 30 minutes.
            </p>
            <Link href="/practice" className="mt-5 inline-flex items-center gap-1.5 text-sm text-emerald-400 hover:text-emerald-300 transition-colors font-medium">
              Browse feed <ArrowRight size={13} />
            </Link>
          </div>

          <div className="bg-surface border border-white/6 rounded-2xl p-7 flex-1 group hover:border-violet-500/20 transition-colors duration-300">
            <div className="w-9 h-9 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mb-5">
              <BookOpen size={16} className="text-violet-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2 tracking-tight">Learn</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              AI-assisted learning paths built around your specific gaps. Context-aware, not generic tutorials.
            </p>
            <Link href="/learn" className="mt-5 inline-flex items-center gap-1.5 text-sm text-violet-400 hover:text-violet-300 transition-colors font-medium">
              View paths <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
