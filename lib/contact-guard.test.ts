import assert from 'node:assert/strict'
import { test } from 'node:test'
import { validatePayload } from './contact-guard.ts'

const base = {
  'First name': 'Jordan',
  'Last name': 'Rivera',
  'Business name': 'Your Roofing Co.',
  Trade: 'Roofing',
  City: 'Terrell',
  Phone: '(214) 555 0148',
  'Email Address': 'you@business.com',
  Message: 'Storm calls.',
  Fax: 'Central',
}

test('a complete signup keeps the new fields and the Fax time zone', () => {
  const result = validatePayload({ ...base, 'Missed calls': '1 to 5', consent_check: 'on' })
  assert.equal(result.ok, true)
  if (!result.ok) return
  assert.equal(result.payload['Business name'], 'Your Roofing Co.')
  assert.equal(result.payload.Trade, 'Roofing')
  assert.equal(result.payload.City, 'Terrell')
  assert.equal(result.payload['Missed calls'], '1 to 5')
  assert.equal(result.payload.Fax, 'Central')
  assert.equal(result.payload.consent_check, 'on')
  assert.match(result.payload.Message, /Business name: Your Roofing Co\./)
  assert.match(result.payload.Message, /Trade: Roofing/)
  assert.match(result.payload.Message, /City: Terrell/)
  assert.match(result.payload.Message, /Missed calls a week: 1 to 5/)
  assert.match(result.payload.Message, /Storm calls\./)
})

test('Other trade requires the short text and sends that trade', () => {
  const missing = validatePayload({ ...base, Trade: 'Other' })
  assert.equal(missing.ok, false)
  const result = validatePayload({ ...base, Trade: 'Other', 'Other trade': 'Fencing' })
  assert.equal(result.ok, true)
  if (!result.ok) return
  assert.equal(result.payload.Trade, 'Fencing')
  assert.equal(result.payload['Other trade'], 'Fencing')
})

test('business, trade, and city are required', () => {
  assert.equal(validatePayload({ ...base, 'Business name': '' }).ok, false)
  assert.equal(validatePayload({ ...base, Trade: '' }).ok, false)
  assert.equal(validatePayload({ ...base, City: ' ' }).ok, false)
})
