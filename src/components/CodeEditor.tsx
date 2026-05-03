'use client'

import dynamic from 'next/dynamic'
import { Loader2 } from 'lucide-react'

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center bg-[#1e1e2e] text-zinc-500 font-mono text-sm gap-2" style={{ height: '100%' }}>
      <Loader2 size={14} className="animate-spin" />
      Loading editor...
    </div>
  ),
})

interface Props {
  value: string
  onChange?: (val: string | undefined) => void
  language?: string
  readOnly?: boolean
  height?: string | number
}

export default function CodeEditor({
  value,
  onChange,
  language = 'python',
  readOnly = false,
  height = 320,
}: Props) {
  return (
    <div
      className="rounded-xl overflow-hidden border border-white/8 shadow-lg"
      style={{ height: typeof height === 'number' ? `${height}px` : height }}
    >
      <MonacoEditor
        height="100%"
        language={language}
        value={value}
        onChange={onChange}
        theme="vs-dark"
        options={{
          fontSize: 13,
          lineHeight: 22,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          lineNumbers: 'on',
          renderLineHighlight: 'line',
          readOnly,
          wordWrap: 'on',
          padding: { top: 16, bottom: 16 },
          fontFamily: '"Cascadia Code", "Fira Code", Consolas, Monaco, monospace',
          fontLigatures: true,
          cursorBlinking: 'smooth',
          smoothScrolling: true,
          contextmenu: false,
          overviewRulerBorder: false,
          hideCursorInOverviewRuler: true,
          renderValidationDecorations: 'off',
          glyphMargin: false,
          folding: false,
          lineDecorationsWidth: 0,
        }}
      />
    </div>
  )
}
