'use client'

import { useState } from 'react'
import { Sparkles, ChevronDown, Eye, EyeOff } from 'lucide-react'

interface Props {
  hint: string
  cost?: string
}

export default function HintToggle({ hint, cost = 'Reveals in 3s' }: Props) {
  const [revealed, setRevealed] = useState(false)
  const [blurred, setBlurred] = useState(true)

  const handleReveal = () => {
    setRevealed(true)
    setTimeout(() => setBlurred(false), 300)
  }

  return (
    <div className="rounded-xl border border-sky-500/20 overflow-hidden">
      <button
        onClick={revealed ? () => setBlurred(!blurred) : handleReveal}
        className="w-full flex items-center justify-between px-4 py-3 bg-sky-500/8 hover:bg-sky-500/12 transition-colors duration-150 text-left"
      >
        <span className="flex items-center gap-2 text-sm text-sky-400 font-medium">
          <Sparkles size={13} />
          AI Hint
          {!revealed && (
            <span className="text-[10px] text-zinc-600 font-mono ml-1">{cost}</span>
          )}
        </span>
        <span className="flex items-center gap-1.5 text-sky-500/60">
          {revealed
            ? blurred
              ? <Eye size={13} />
              : <EyeOff size={13} />
            : <ChevronDown size={13} />
          }
        </span>
      </button>

      {revealed && (
        <div className="px-4 py-3 bg-sky-500/5 border-t border-sky-500/10">
          <p
            className={`text-sm text-zinc-300 leading-relaxed font-mono transition-all duration-300 select-none ${
              blurred ? 'blur-sm opacity-60' : 'blur-0 opacity-100'
            }`}
          >
            {hint}
          </p>
        </div>
      )}
    </div>
  )
}
