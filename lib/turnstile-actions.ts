// Shared Turnstile action names for every form that posts to /api/contact.
// Contact pages use "contact". The homepage founding-spot form uses "waitlist".
export const CONTACT_TURNSTILE_ACTION = 'contact'
export const WAITLIST_TURNSTILE_ACTION = 'waitlist'
export const ALLOWED_TURNSTILE_ACTIONS = [CONTACT_TURNSTILE_ACTION, WAITLIST_TURNSTILE_ACTION] as const
