import Hero from '@/components/Hero'
import FeaturePillars from '@/components/FeaturePillars'
import Link from 'next/link'
import { Quote, ArrowRight, Shield, Target, Repeat2 } from 'lucide-react'

const STATS = [
  { value: '2,847', label: 'Active developers' },
  { value: '47.3%', label: 'Avg. skill improvement' },
  { value: '94.2%', label: 'Retention after 30 days' },
  { value: '12m', label: 'Avg. daily practice time' },
]

const TESTIMONIALS = [
  {
    quote: "I was horrified to realize I could not implement a linked list without Copilot open. SharpDev found that gap before my interviews did.",
    name: 'Marcus Oliveira',
    role: 'Senior Engineer, Fathom Labs',
    initials: 'MO',
    bg: 'bg-indigo-700',
  },
  {
    quote: "The diagnostic report was uncomfortably accurate. Three months in, I have rebuilt skills I did not even realize had atrophied.",
    name: 'Tara Lindqvist',
    role: 'Staff Engineer, Dusk Systems',
    initials: 'TL',
    bg: 'bg-emerald-700',
  },
]

const PRINCIPLES = [
  {
    icon: Target,
    title: 'Targeted, not generic',
    body: 'SharpDev pinpoints exactly which skills are degrading, not which topics exist.',
  },
  {
    icon: Repeat2,
    title: 'Spaced repetition built in',
    body: 'Challenges resurface at precisely the right intervals to lock in long-term recall.',
  },
  {
    icon: Shield,
    title: 'No shame, just data',
    body: 'Your diagnostic is private. The goal is improvement, not a leaderboard.',
  },
]

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturePillars />

      {/* Problem framing */}
      <section className="py-24 border-y border-white/5 bg-surface/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-16 items-center">
            <div className="relative">
              <Quote size={28} className="text-sky-500/30 mb-5" />
              <blockquote className="text-xl text-zinc-200 leading-relaxed font-medium mb-6">
                &ldquo;I spent 30 minutes trying to write a basic binary search today.
                Without Copilot I could not do it. I have been coding for 6 years.
                What is happening to me?&rdquo;
              </blockquote>
              <cite className="text-sm text-zinc-500 not-italic font-mono">
                — r/ExperiencedDevs &bull; 703 upvotes &bull; 847 comments
              </cite>
            </div>
            <div>
              <p className="text-xs text-sky-400 font-mono tracking-widest uppercase mb-4">The real cost</p>
              <h2 className="text-3xl font-bold tracking-tight text-white mb-5 leading-tight">
                AI tools make you faster.<br />
                They also quietly atrophy<br />
                your fundamentals.
              </h2>
              <p className="text-zinc-400 leading-relaxed mb-6 max-w-[44ch]">
                Muscle memory requires use. When AI handles boilerplate, error handling,
                and algorithm selection, your brain stops rehearsing those patterns.
                Within months, recall degrades — often without you noticing.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {PRINCIPLES.map(({ icon: Icon, title, body }) => (
                  <div key={title} className="border-t border-white/8 pt-4">
                    <Icon size={16} className="text-sky-400 mb-3" />
                    <p className="text-sm font-semibold text-zinc-200 mb-1.5">{title}</p>
                    <p className="text-xs text-zinc-500 leading-relaxed">{body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map(({ value, label }) => (
            <div key={label} className="border-t border-white/8 pt-5">
              <p className="text-3xl font-bold mono-num text-white mb-1">{value}</p>
              <p className="text-sm text-zinc-500">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="pb-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {TESTIMONIALS.map(({ quote, name, role, initials, bg }) => (
            <div
              key={name}
              className="bg-surface border border-white/6 rounded-2xl p-7 flex flex-col justify-between gap-6"
            >
              <p className="text-zinc-300 leading-relaxed text-sm">&ldquo;{quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-full ${bg} flex items-center justify-center text-[11px] font-mono font-bold text-white shrink-0`}
                >
                  {initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-200">{name}</p>
                  <p className="text-xs text-zinc-500">{role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-xs text-sky-400 font-mono tracking-widest uppercase mb-4">Get started</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white mb-5 leading-tight">
            Your fundamentals<br />are fading right now.
          </h2>
          <p className="text-zinc-400 mb-10 max-w-[38ch] mx-auto leading-relaxed">
            The assessment takes 25 minutes and shows you exactly where. No credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/assess"
              className="inline-flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-400 active:scale-[0.98] text-white px-8 py-3.5 rounded-md font-medium transition-all duration-150 text-sm"
            >
              Take the free assessment <ArrowRight size={15} />
            </Link>
            <Link
              href="/practice"
              className="inline-flex items-center justify-center gap-2 border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white px-8 py-3.5 rounded-md font-medium transition-all duration-150 text-sm"
            >
              Browse practice challenges
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
