// Server-side Cloudflare Turnstile verification for the contact form.
// Fail closed: any missing config, bad token, or siteverify problem rejects
// the request. Tokens and secrets are never logged.

export const TURNSTILE_SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'
export const TURNSTILE_TIMEOUT_MS = 5000
export const TURNSTILE_TOKEN_MAX_LENGTH = 2048

// Keep these in sync with lib/turnstile-actions.ts, which the browser forms import.
const ALLOWED_TURNSTILE_ACTIONS = ['contact', 'waitlist'] as const

export type TurnstileVerifyResult = { ok: true } | { ok: false; reason: string }

export type TurnstileVerifyInput = {
  token: unknown
  remoteip?: string
  expectedActions?: readonly string[]
  secret?: string
  hostnames?: string
  fetchImpl?: typeof fetch
  timeoutMs?: number
}

export function parseTurnstileHostnames(raw: string | undefined): Set<string> {
  return new Set(
    (raw ?? '')
      .split(',')
      .map((hostname) => hostname.trim().toLowerCase())
      .filter(Boolean),
  )
}

export function readTurnstileToken(body: unknown): unknown {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return undefined
  const record = body as Record<string, unknown>
  if ('turnstileToken' in record) return record.turnstileToken
  if ('cf-turnstile-response' in record) return record['cf-turnstile-response']
  return undefined
}

function tokenIsUsable(token: unknown): token is string {
  return typeof token === 'string' && token.length > 0 && token.length <= TURNSTILE_TOKEN_MAX_LENGTH
}

export async function verifyTurnstileToken(input: TurnstileVerifyInput): Promise<TurnstileVerifyResult> {
  const secret = (input.secret ?? process.env.TURNSTILE_SECRET ?? '').trim()
  if (!secret) {
    return { ok: false, reason: 'turnstile_secret_missing' }
  }

  const expectedHostnames = parseTurnstileHostnames(input.hostnames ?? process.env.TURNSTILE_HOSTNAMES)
  if (expectedHostnames.size === 0) {
    return { ok: false, reason: 'turnstile_hostnames_missing' }
  }

  if (!tokenIsUsable(input.token)) {
    return { ok: false, reason: 'turnstile_token_invalid' }
  }

  const expectedActions = input.expectedActions ?? ALLOWED_TURNSTILE_ACTIONS
  const timeoutMs = input.timeoutMs ?? TURNSTILE_TIMEOUT_MS
  const fetchImpl = input.fetchImpl ?? fetch

  const body = new URLSearchParams({
    secret,
    response: input.token,
  })
  if (input.remoteip) {
    body.set('remoteip', input.remoteip)
  }

  let result: {
    success?: unknown
    action?: unknown
    hostname?: unknown
  }
  try {
    const response = await fetchImpl(TURNSTILE_SITEVERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
      signal: AbortSignal.timeout(timeoutMs),
    })
    if (!response.ok) {
      return { ok: false, reason: 'turnstile_siteverify_http' }
    }
    result = (await response.json()) as typeof result
  } catch {
    return { ok: false, reason: 'turnstile_siteverify_error' }
  }

  if (result.success !== true) {
    return { ok: false, reason: 'turnstile_unsuccessful' }
  }

  if (typeof result.action !== 'string' || !(expectedActions as readonly string[]).includes(result.action)) {
    return { ok: false, reason: 'turnstile_action_mismatch' }
  }

  const hostname = typeof result.hostname === 'string' ? result.hostname.trim().toLowerCase() : ''
  if (!hostname || !expectedHostnames.has(hostname)) {
    return { ok: false, reason: 'turnstile_hostname_mismatch' }
  }

  return { ok: true }
}
