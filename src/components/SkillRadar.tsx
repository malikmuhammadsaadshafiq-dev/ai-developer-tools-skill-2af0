'use client'

import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'

interface SkillPoint {
  skill: string
  score: number
  fullMark: number
}

interface Props {
  data?: SkillPoint[]
}

const DEFAULT_DATA: SkillPoint[] = [
  { skill: 'Algorithms', score: 72, fullMark: 100 },
  { skill: 'Data Structures', score: 58, fullMark: 100 },
  { skill: 'System Design', score: 81, fullMark: 100 },
  { skill: 'Debugging', score: 67, fullMark: 100 },
  { skill: 'Code Review', score: 89, fullMark: 100 },
  { skill: 'Testing', score: 54, fullMark: 100 },
]

interface TooltipPayload {
  payload?: { skill: string; score: number }
}

function CustomTooltip({ payload }: { payload?: TooltipPayload[] }) {
  if (!payload?.length || !payload[0]?.payload) return null
  const item = payload[0].payload
  return (
    <div className="bg-surface border border-white/8 rounded-lg px-3 py-2 shadow-xl">
      <p className="text-xs text-zinc-400 font-mono">{item.skill}</p>
      <p className="text-sm font-bold text-sky-400 font-mono">{item.score}<span className="text-zinc-600">/100</span></p>
    </div>
  )
}

export default function SkillRadar({ data = DEFAULT_DATA }: Props) {
  return (
    <div className="bg-surface border border-white/6 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-zinc-300">Skill Profile</h3>
        <span className="text-xs text-zinc-600 font-mono">last 30 days</span>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <RadarChart data={data} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
          <PolarGrid stroke="rgba(255,255,255,0.06)" />
          <PolarAngleAxis
            dataKey="skill"
            tick={{ fill: '#71717a', fontSize: 11, fontFamily: 'Consolas, monospace' }}
          />
          <Radar
            name="Score"
            dataKey="score"
            stroke="#38bdf8"
            fill="#38bdf8"
            fillOpacity={0.12}
            strokeWidth={1.5}
          />
          <Tooltip content={<CustomTooltip />} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}
