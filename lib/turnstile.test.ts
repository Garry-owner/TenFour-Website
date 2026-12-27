import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ALLOWED_TURNSTILE_ACTIONS } from './turnstile-actions.ts'
import { verifyTurnstileToken } from './turnstile.ts'

test('client and server Turnstile actions stay aligned', () => {
  assert.deepEqual([...ALLOWED_TURNSTILE_ACTIONS], ['contact', 'waitlist'])
})

const SECRET = 'test-secret-not-real'
const HOSTNAMES = 'www.tenfoursystems.com,tenfoursystems.com'

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

test('missing token fails closed', async () => {
  const result = await verifyTurnstileToken({
    token: '',
    secret: SECRET,
    hostnames: HOSTNAMES,
    fetchImpl: async () => {
      throw new Error('siteverify should not run')
    },
  })
  assert.equal(result.ok, false)
  if (!result.ok) assert.equal(result.reason, 'turnstile_token_invalid')
})

test('non-string or oversized token fails closed', async () => {
  const tooLong = 'a'.repeat(2049)
  for (const token of [null, 12, tooLong]) {
    const result = await verifyTurnstileToken({
      token,
      secret: SECRET,
      hostnames: HOSTNAMES,
      fetchImpl: async () => {
        throw new Error('siteverify should not run')
      },
    })
    assert.equal(result.ok, false)
  }
})

test('missing secret or hostnames fails closed', async () => {
  const missingSecret = await verifyTurnstileToken({
    token: 'token',
    secret: '  ',
    hostnames: HOSTNAMES,
  })
  assert.equal(missingSecret.ok, false)
  if (!missingSecret.ok) assert.equal(missingSecret.reason, 'turnstile_secret_missing')

  const missingHosts = await verifyTurnstileToken({
    token: 'token',
    secret: SECRET,
    hostnames: '  ,  ',
  })
  assert.equal(missingHosts.ok, false)
  if (!missingHosts.ok) assert.equal(missingHosts.reason, 'turnstile_hostnames_missing')
})

test('mocked invalid token fails closed', async () => {
  const result = await verifyTurnstileToken({
    token: 'bad-token',
    secret: SECRET,
    hostnames: HOSTNAMES,
    fetchImpl: async () => jsonResponse({ success: false, 'error-codes': ['invalid-input-response'] }),
  })
  assert.equal(result.ok, false)
  if (!result.ok) assert.equal(result.reason, 'turnstile_unsuccessful')
})

test('wrong action fails closed', async () => {
  const result = await verifyTurnstileToken({
    token: 'good-token',
    secret: SECRET,
    hostnames: HOSTNAMES,
    fetchImpl: async () =>
      jsonResponse({ success: true, action: 'login', hostname: 'www.tenfoursystems.com' }),
  })
  assert.equal(result.ok, false)
  if (!result.ok) assert.equal(result.reason, 'turnstile_action_mismatch')
})

test('wrong hostname fails closed', async () => {
  const result = await verifyTurnstileToken({
    token: 'good-token',
    secret: SECRET,
    hostnames: HOSTNAMES,
    fetchImpl: async () =>
      jsonResponse({ success: true, action: 'contact', hostname: 'evil.example' }),
  })
  assert.equal(result.ok, false)
  if (!result.ok) assert.equal(result.reason, 'turnstile_hostname_mismatch')
})

test('timeout or network error fails closed', async () => {
  const timeout = await verifyTurnstileToken({
    token: 'good-token',
    secret: SECRET,
    hostnames: HOSTNAMES,
    timeoutMs: 20,
    fetchImpl: async (_url, init) => {
      await new Promise((_, reject) => {
        const hang = setTimeout(() => reject(new Error('timeout mock hung')), 1000)
        init?.signal?.addEventListener('abort', () => {
          clearTimeout(hang)
          reject(new Error('aborted'))
        })
      })
      return jsonResponse({ success: true })
    },
  })
  assert.equal(timeout.ok, false)
  if (!timeout.ok) assert.equal(timeout.reason, 'turnstile_siteverify_error')

  const network = await verifyTurnstileToken({
    token: 'good-token',
    secret: SECRET,
    hostnames: HOSTNAMES,
    fetchImpl: async () => {
      throw new Error('network down')
    },
  })
  assert.equal(network.ok, false)
  if (!network.ok) assert.equal(network.reason, 'turnstile_siteverify_error')
})

test('valid contact token on an allowed hostname passes', async () => {
  const result = await verifyTurnstileToken({
    token: 'good-token',
    remoteip: '203.0.113.10',
    secret: SECRET,
    hostnames: ' WWW.TenFourSystems.com, tenfoursystems.com ',
    fetchImpl: async (_url, init) => {
      const body = String(init?.body ?? '')
      assert.match(body, /secret=test-secret-not-real/)
      assert.match(body, /response=good-token/)
      assert.match(body, /remoteip=203.0.113.10/)
      assert.equal(init?.headers && (init.headers as Record<string, string>)['Content-Type'], 'application/x-www-form-urlencoded')
      return jsonResponse({
        success: true,
        action: 'contact',
        hostname: 'WWW.TenFourSystems.com',
      })
    },
  })
  assert.equal(result.ok, true)
})

test('waitlist action is accepted for the shared contact endpoint', async () => {
  const result = await verifyTurnstileToken({
    token: 'good-token',
    secret: SECRET,
    hostnames: HOSTNAMES,
    fetchImpl: async () =>
      jsonResponse({ success: true, action: 'waitlist', hostname: 'tenfoursystems.com' }),
  })
  assert.equal(result.ok, true)
})
