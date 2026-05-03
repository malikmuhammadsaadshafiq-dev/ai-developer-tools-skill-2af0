'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Terminal, Menu, X } from 'lucide-react'

const NAV_LINKS = [
  ['Assess', '/assess'],
  ['Practice', '/practice'],
  ['Learn', '/learn'],
  ['Dashboard', '/dashboard'],
] as const

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-bg/90 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <Terminal size={16} className="text-sky-400" strokeWidth={2} />
          <span className="font-semibold tracking-tight text-white">
            Sharp<span className="text-sky-400 font-mono">Dev</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="text-sm text-zinc-400 hover:text-zinc-100 transition-colors duration-150"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link href="/login" className="text-sm text-zinc-400 hover:text-white transition-colors px-3 py-2">
            Sign in
          </Link>
          <Link
            href="/signup"
            className="text-sm bg-sky-500 hover:bg-sky-400 active:scale-[0.98] text-white px-4 py-2 rounded-md font-medium transition-all duration-150"
          >
            Start Free
          </Link>
        </div>

        <button
          className="md:hidden text-zinc-400 hover:text-white transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-surface border-t border-white/5 px-6 py-5 flex flex-col gap-4">
          {NAV_LINKS.map(([label, href]) => (
            <Link key={href} href={href} className="text-sm text-zinc-300 py-1" onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <div className="pt-2 border-t border-white/5 flex gap-3">
            <Link href="/login" className="flex-1 text-center text-sm text-zinc-400 border border-white/10 px-4 py-2 rounded-md">
              Sign in
            </Link>
            <Link href="/signup" className="flex-1 text-center text-sm bg-sky-500 text-white px-4 py-2 rounded-md font-medium">
              Start Free
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
