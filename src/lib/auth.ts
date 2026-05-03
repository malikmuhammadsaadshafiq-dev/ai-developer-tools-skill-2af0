import { cookies } from 'next/headers'

const TOKEN_KEY = 'sd_token'

// ----- Server-side (App Router Server Components / Route Handlers) -----

export function getServerToken(): string | undefined {
  try {
    const store = cookies()
    return store.get(TOKEN_KEY)?.value
  } catch {
    return undefined
  }
}

export function isAuthenticated(): boolean {
  return !!getServerToken()
}

// ----- Client-side helpers -----

export function setClientToken(token: string): void {
  if (typeof document === 'undefined') return
  document.cookie = `${TOKEN_KEY}=${token}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`
}

export function clearClientToken(): void {
  if (typeof document === 'undefined') return
  document.cookie = `${TOKEN_KEY}=; path=/; max-age=0`
}

export function getClientToken(): string | null {
  if (typeof document === 'undefined') return null
  const match = document.cookie.match(new RegExp(`(?:^|; )${TOKEN_KEY}=([^;]*)`))
  return match ? decodeURIComponent(match[1]) : null
}

// ----- Auth header helper for client fetches -----
export function authHeaders(): HeadersInit {
  const token = getClientToken()
  return token ? { Authorization: `Bearer ${token}` } : {}
}
