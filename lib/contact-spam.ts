// Lightweight spam checks for the public contact form.
// These run on the server before anything is forwarded to Make.com.

const URL_IN_NAME = /https?:\/\/|www\./i
const DUMMY_SPAM_DOMAINS = ['exampletest.com', 'examplename.com']

export type LeadSpamFields = {
  firstName: string
  lastName: string
  message: string
}

// True when the hidden company_website field has a value after trim.
// Real visitors never see or fill this field.
export function isHoneypotFilled(raw: unknown): boolean {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false
  const value = (raw as Record<string, unknown>).company_website
  if (typeof value === 'string') return value.trim() !== ''
  return Boolean(value)
}

function containsDummySpamDomain(value: string): boolean {
  const lower = value.toLowerCase()
  return DUMMY_SPAM_DOMAINS.some((domain) => lower.includes(domain))
}

// Returns a short reason when the lead looks like spam, otherwise null.
// URLs in Message are allowed because TenFour Local audit leads often
// include a real business website there.
export function leadSpamReason(fields: LeadSpamFields): string | null {
  const firstName = fields.firstName.trim()
  const lastName = fields.lastName.trim()
  const message = fields.message.trim()

  if (URL_IN_NAME.test(firstName) || URL_IN_NAME.test(lastName)) {
    return 'name_contains_url'
  }

  if (
    containsDummySpamDomain(firstName) ||
    containsDummySpamDomain(lastName) ||
    containsDummySpamDomain(message)
  ) {
    return 'dummy_spam_domain'
  }

  return null
}

export function leadSpamReasonFromBody(raw: unknown): string | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null
  const body = raw as Record<string, unknown>
  const asText = (value: unknown) => (typeof value === 'string' ? value : '')
  return leadSpamReason({
    firstName: asText(body['First name']),
    lastName: asText(body['Last name']),
    message: asText(body['Message']),
  })
}
