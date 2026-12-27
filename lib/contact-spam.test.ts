import assert from 'node:assert/strict'
import { test } from 'node:test'
import { isHoneypotFilled, leadSpamReason } from './contact-spam.ts'

test('honeypot rejects a filled company_website after trim', () => {
  assert.equal(isHoneypotFilled({ company_website: '  https://spam.test  ' }), true)
  assert.equal(isHoneypotFilled({ company_website: '   ' }), false)
  assert.equal(isHoneypotFilled({ company_website: '' }), false)
  assert.equal(isHoneypotFilled({}), false)
})

test('URL in first or last name is rejected', () => {
  assert.equal(
    leadSpamReason({ firstName: 'https://spam.test', lastName: 'Rivera', message: '' }),
    'name_contains_url',
  )
  assert.equal(
    leadSpamReason({ firstName: 'Jordan', lastName: 'www.spam.test', message: '' }),
    'name_contains_url',
  )
})

test('dummy spam domains are rejected in name or message', () => {
  assert.equal(
    leadSpamReason({ firstName: 'Jordan', lastName: 'ExampleTest.com', message: '' }),
    'dummy_spam_domain',
  )
  assert.equal(
    leadSpamReason({ firstName: 'examplename.com', lastName: 'Rivera', message: '' }),
    'dummy_spam_domain',
  )
  assert.equal(
    leadSpamReason({
      firstName: 'Jordan',
      lastName: 'Rivera',
      message: 'Reach me at bot@exampletest.com',
    }),
    'dummy_spam_domain',
  )
})

test('a real website URL inside Message is allowed', () => {
  assert.equal(
    leadSpamReason({
      firstName: 'Jordan',
      lastName: 'Rivera',
      message: 'Please audit https://www.riveraroofing.com and www.riveraroofing.com/contact',
    }),
    null,
  )
})
