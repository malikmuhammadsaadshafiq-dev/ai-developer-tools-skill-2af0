'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Terminal, Eye, EyeOff, Loader2 } from 'lucide-react'
import { apiLogin } from '@/lib/api'
import { setClientToken } from '@/lib/auth'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email || !password) return setError('All fields are required.')
    setError('')
    setLoading(true)
    try {
      const { access_token } = await apiLogin(email, password)
      setClientToken(access_token)
      router.push('/dashboard')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid email or password.')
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
          <h1 className="text-2xl font-bold text-white tracking-tight mb-2">Welcome back</h1>
          <p className="text-sm text-zinc-500">Sign in to continue your practice streak.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-400 font-mono uppercase tracking-wide" htmlFor="email">
              Email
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
            <div className="flex justify-between items-center">
              <label className="text-xs font-medium text-zinc-400 font-mono uppercase tracking-wide" htmlFor="password">
                Password
              </label>
              <Link href="#" className="text-xs text-sky-400 hover:text-sky-300 transition-colors">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <input
                id="password"
                type={showPw ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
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
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <p className="text-center text-sm text-zinc-500 mt-6">
          No account?{' '}
          <Link href="/signup" className="text-sky-400 hover:text-sky-300 transition-colors">
            Create one free
          </Link>
        </p>
      </div>
    </div>
  )
}
