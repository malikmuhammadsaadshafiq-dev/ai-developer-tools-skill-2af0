const BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000'

async function request<T>(path: string, opts?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...opts?.headers },
    credentials: 'include',
    ...opts,
  })
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body?.detail ?? `HTTP ${res.status}`)
  }
  return res.json()
}

// --- Auth ---
export const apiLogin = (email: string, password: string) =>
  request<{ access_token: string }>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })

export const apiSignup = (name: string, email: string, password: string) =>
  request<{ id: string; email: string }>('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  })

// --- Assessment ---
export const apiGetChallenges = (stack: string) =>
  request<Challenge[]>(`/challenges?stack=${encodeURIComponent(stack)}`)

export const apiSubmitAnswer = (challengeId: string, code: string) =>
  request<{ passed: boolean; feedback: string; score: number }>('/submit', {
    method: 'POST',
    body: JSON.stringify({ challenge_id: challengeId, code }),
  })

export const apiGetDiagnostic = (sessionId: string) =>
  request<DiagnosticData>(`/diagnostic/${sessionId}`)

// --- Practice ---
export const apiGetPractice = (page = 1, difficulty?: string, topic?: string) => {
  const params = new URLSearchParams({ page: String(page) })
  if (difficulty) params.set('difficulty', difficulty)
  if (topic) params.set('topic', topic)
  return request<PracticeItem[]>(`/practice?${params}`)
}

export const apiGetChallenge = (id: string) =>
  request<ChallengeDetail>(`/challenges/${id}`)

// --- Dashboard ---
export const apiGetDashboard = () => request<DashboardData>('/dashboard')

// --- Learn ---
export const apiGetPaths = () => request<LearningPath[]>('/learn/paths')

// --- Types ---
export interface Challenge {
  id: string
  title: string
  difficulty: 'easy' | 'medium' | 'hard'
  topic: string
  timeEstimate: number
  language: string
  completionRate: number
  completed?: boolean
}

export interface ChallengeDetail extends Challenge {
  description: string
  starterCode: string
  hint: string
  constraints: string[]
  examples: { input: string; output: string }[]
}

export interface DiagnosticData {
  stack: string
  overallScore: number
  results: { name: string; score: number; delta: number; status: 'strong' | 'average' | 'weak' }[]
}

export interface PracticeItem extends Challenge {
  description: string
}

export interface DashboardData {
  streak: number
  longestStreak: number
  weeklyDone: number
  weeklyGoal: number
  recentAttempts: { id: string; title: string; score: number; date: string; passed: boolean }[]
  skillData: { skill: string; score: number; fullMark: number }[]
  weakAreas: string[]
}

export interface LearningPath {
  id: string
  title: string
  description: string
  topic: string
  level: 'beginner' | 'intermediate' | 'advanced'
  modules: number
  estimatedHours: number
  progress: number
}
