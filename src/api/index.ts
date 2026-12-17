import { auth } from '../supabaseClient'
import { ApiError, createApiClient } from './client'

export { ApiError }

export type Health = { status: 'ok' | 'degraded'; database: 'ok' | 'unreachable' | 'not_configured' }

const configuredUrl = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? 'http://localhost:8000'

// An https page may not call an http API (mixed content). The deployed site (https, Vercel) then
// calls its own /api path, which api/proxy.js forwards to the backend server-side.
export function resolveBaseUrl(configured: string, pageProtocol: string | undefined): string {
  return pageProtocol === 'https:' && configured.startsWith('http:') ? '' : configured
}

const baseUrl = resolveBaseUrl(configuredUrl, typeof window === 'undefined' ? undefined : window.location.protocol)

// Sends the signed-in user's access token, when there is one.
const request = createApiClient(baseUrl, async () => {
  if (!auth) return null
  const { data } = await auth.getSession()
  return data.session?.access_token ?? null
})

export const api = {
  health: () => request<Health>('/api/v1/health'),
}

// A short, user-facing message for any error, with the request ID for support.
export function describeError(error: unknown): string {
  if (error instanceof ApiError) {
    const fields = Array.isArray(error.details)
      ? (error.details as { field?: string; message?: string }[])
          .map((d) => `${d.field}: ${d.message}`)
          .join('; ')
      : ''
    const ref = error.requestId ? ` (ref ${error.requestId.slice(0, 8)})` : ''
    return `${error.message}${fields ? ` ${fields}` : ''}${ref}`
  }
  return 'Unexpected error.'
}
