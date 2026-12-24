'use client'

import { useState } from 'react'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import { RichText } from '@/components/rich-text'
import { TurnstileWidget } from '@/components/turnstile-widget'
import { useLocale } from '@/components/use-locale'
import { getCopy } from '@/lib/copy'
import { CONTACT_TURNSTILE_ACTION } from '@/lib/turnstile-actions'
import { cn } from '@/lib/utils'

const inputClass =
  'w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring/40'

const labelClass = 'font-mono text-xs uppercase tracking-widest text-muted-foreground'

export function DemoForm() {
  const locale = useLocale()
  const t = getCopy(locale).form
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle')
  const [turnstileToken, setTurnstileToken] = useState('')
  const [turnstileReset, setTurnstileReset] = useState(0)
  const [turnstileMessage, setTurnstileMessage] = useState('')

  function resetTurnstile() {
    setTurnstileToken('')
    setTurnstileReset((value) => value + 1)
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!turnstileToken) {
      setTurnstileMessage(t.turnstilePending)
      setStatus('error')
      return
    }

    setStatus('submitting')
    setTurnstileMessage('')

    const form = e.currentTarget
    const formData = new FormData(form)
    const payload: Record<string, string> = {}
    formData.forEach((value, key) => {
      payload[key] = String(value)
    })
    payload.turnstileToken = turnstileToken
    payload['cf-turnstile-response'] = turnstileToken

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        if (res.status === 403) setTurnstileMessage(t.turnstileFailed)
        throw new Error('Server error')
      }
      setStatus('done')
      form.reset()
    } catch {
      setStatus('error')
    } finally {
      resetTurnstile()
    }
  }

  if (status === 'done') {
    return (
      <div className="flex flex-col items-center gap-4 rounded-xl border border-primary/40 bg-card p-10 text-center shadow-[0_0_40px_-16px_var(--primary)]">
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-primary/50 bg-background text-primary">
          <CheckCircle2 className="h-7 w-7" />
        </span>
        <h3 className="text-xl font-bold tracking-tight">{t.doneTitle}</h3>
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{t.doneBody}</p>
        <button
          type="button"
          onClick={() => {
            setStatus('idle')
            setTurnstileMessage('')
          }}
          className="mt-2 font-mono text-xs uppercase tracking-widest text-primary hover:underline"
        >
          {t.another}
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex min-w-0 max-w-full flex-col gap-5 rounded-xl border border-border bg-card p-4 sm:p-8"
    >
      {/* Honeypot field: hidden from real visitors, catches simple bots */}
      <div className="absolute left-[-9999px] top-auto h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="company_website">{t.honeypot}</label>
        <input
          id="company_website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="fname" className={labelClass}>
            {t.first}
          </label>
          <input id="fname" name="First name" required placeholder={t.firstPlaceholder} className={inputClass} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="lname" className={labelClass}>
            {t.last}
          </label>
          <input id="lname" name="Last name" required placeholder={t.lastPlaceholder} className={inputClass} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className={labelClass}>
            {t.phone}
          </label>
          <input
            id="phone"
            name="Phone"
            type="tel"
            required
            placeholder={t.phonePlaceholder}
            className={inputClass}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className={labelClass}>
            {t.email}
          </label>
          <input
            id="email"
            name="Email Address"
            type="email"
            required
            placeholder={t.emailPlaceholder}
            className={inputClass}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className={labelClass}>
          {t.message}
        </label>
        <textarea
          id="message"
          name="Message"
          rows={4}
          placeholder={t.messagePlaceholder}
          className={cn(inputClass, 'resize-none')}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="timezone" className={labelClass}>
          {t.timezone}
        </label>
        <select id="timezone" name="Fax" required className={inputClass}>
          <option value="">{t.timezonePlaceholder}</option>
          {t.zones.map((zone) => (
            <option key={zone.value} value={zone.value}>
              {zone.label}
            </option>
          ))}
        </select>
      </div>

      <label className="flex items-start gap-3 rounded-md border border-border bg-background/50 p-4 text-xs leading-relaxed text-muted-foreground">
        <input
          type="checkbox"
          name="consent_check"
          value="on"
          className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
        />
        <span>
          <RichText text={t.consent} locale={locale} linkClassName="underline" />
        </span>
      </label>

      <TurnstileWidget
        action={CONTACT_TURNSTILE_ACTION}
        language={locale}
        resetKey={turnstileReset}
        onToken={setTurnstileToken}
        onLoadError={() => setTurnstileMessage(t.turnstileLoad)}
      />

      {turnstileMessage && (
        <p className="text-center text-xs text-destructive" role="alert">
          {turnstileMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#ff6b1a] px-6 font-mono text-xs uppercase tracking-widest font-medium text-[#0f1011] transition-all hover:bg-[#ff6b1a]/85 hover:shadow-[0_0_24px_-4px_#ff6b1a] disabled:opacity-60"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            {t.sending}
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            {t.submit}
          </>
        )}
      </button>

      {status === 'error' && !turnstileMessage && (
        <p className="text-center text-xs text-destructive">{t.error}</p>
      )}

      <p className="text-center text-xs leading-relaxed text-muted-foreground">
        <RichText text={t.submitConsent} locale={locale} linkClassName="underline" />
      </p>

      <p className="text-center font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
        {t.fine}
      </p>
    </form>
  )
}
