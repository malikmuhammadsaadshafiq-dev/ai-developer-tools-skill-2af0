import Link from 'next/link'
import { Terminal } from 'lucide-react'

const LINKS = {
  Product: [
    ['Assess', '/assess'],
    ['Practice', '/practice'],
    ['Learn', '/learn'],
    ['Dashboard', '/dashboard'],
  ],
  Company: [
    ['About', '#'],
    ['Blog', '#'],
    ['Careers', '#'],
  ],
  Legal: [
    ['Privacy', '#'],
    ['Terms', '#'],
  ],
} as const

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-bg mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Terminal size={16} className="text-sky-400" />
              <span className="font-semibold text-white">
                Sharp<span className="text-sky-400 font-mono">Dev</span>
              </span>
            </div>
            <p className="text-sm text-zinc-500 leading-relaxed max-w-[32ch]">
              Keeps your fundamentals sharp while AI handles the repetitive work.
            </p>
          </div>
          {Object.entries(LINKS).map(([group, links]) => (
            <div key={group}>
              <p className="text-xs font-semibold text-zinc-500 tracking-widest uppercase mb-4">{group}</p>
              <ul className="space-y-3">
                {links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="text-sm text-zinc-400 hover:text-zinc-100 transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-600 font-mono">&copy; 2026 SharpDev. All rights reserved.</p>
          <p className="text-xs text-zinc-600">Built for developers who refuse to go soft.</p>
        </div>
      </div>
    </footer>
  )
}
