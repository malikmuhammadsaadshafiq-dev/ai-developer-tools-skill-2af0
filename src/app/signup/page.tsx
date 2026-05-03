'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Terminal, Eye, EyeOff, Loader2, CheckCircle2 } from 'lucide-react'
import { apiSignup, apiLogin } from '@/lib/api'
import { setClientToken } from '@/lib/auth'
import { useRouter } from 'next/navigation'

const PERKS = [
  'Free diagnostic assessment — always',
  '10 practice challenges per month',
  'Skill radar updated after every session',
]

export default function SignupPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name || !email || !password) return setError('All fields are required.')
    if (password.length < 8) return setError('Password must be at least 8 characters.')
    setError('')
    setLoading(true)
    try {
      await apiSignup(name, email, password)
      const { access_token } = await apiLogin(email, password)
      setClientToken(access_token)
      router.push('/assess')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create account.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[100dvh] flex items-center justify-center px-4 pt-16">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-6">
            <Terminal size={18} className="text-sky-400" />
            <span className="font-semibold text-white">
              Sharp<span className="text-sky-400 font-mono">Dev</span>
            </span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight mb-2">Create your account</h1>
          <p className="text-sm text-zinc-500">Free forever. No credit card.</p>
        </div>

        <div className="bg-surface border border-white/6 rounded-xl p-4 mb-6 space-y-2">
          {PERKS.map((perk) => (
            <div key={perk} className="flex items-center gap-2.5">
              <CheckCircle2 size={13} className="text-emerald-500 shrink-0" />
              <span className="text-xs text-zinc-400">{perk}</span>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-400 font-mono uppercase tracking-wide" htmlFor="name">
              Full name
            </label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Rivera"
              className="w-full bg-surface border border-white/10 focus:border-sky-500/50 rounded-lg px-4 py-3 text-sm text-zinc-200 placeholder-zinc-600 outline-none transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-400 font-mono uppercase tracking-wide" htmlFor="email">
              Work email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.dev"
              className="w-full bg-surface border border-white/10 focus:border-sky-500/50 rounded-lg px-4 py-3 text-sm text-zinc-200 placeholder-zinc-600 outline-none transition-colors font-mono"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-400 font-mono uppercase tracking-wide" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPw ? 'text' : 'password'}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min. 8 characters"
                className="w-full bg-surface border border-white/10 focus:border-sky-500/50 rounded-lg px-4 py-3 pr-11 text-sm text-zinc-200 placeholder-zinc-600 outline-none transition-colors font-mono"
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-zinc-400 transition-colors"
              >
                {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
            <p className="text-xs text-zinc-600">At least 8 characters</p>
          </div>

          {error && (
            <p className="text-xs text-red-400 bg-red-500/8 border border-red-500/20 rounded-lg px-3 py-2 font-mono">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-400 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] text-white px-4 py-3 rounded-lg text-sm font-medium transition-all duration-150 mt-2"
          >
            {loading && <Loader2 size={14} className="animate-spin" />}
            {loading ? 'Creating account...' : 'Create free account'}
          </button>
        </form>

        <p className="text-center text-sm text-zinc-500 mt-6">
          Already have an account?{' '}
          <Link href="/login" className="text-sky-400 hover:text-sky-300 transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
