'use client'

import { useEffect, useRef } from 'react'
import {
  currentTurnstileSize,
  currentTurnstileTheme,
  getTurnstileSiteKey,
  loadTurnstileScript,
  removeTurnstileWidget,
  renderTurnstileWidget,
  resetTurnstileWidget,
  type TurnstileSize,
  type TurnstileWidgetId,
} from '@/lib/turnstile-browser'
import { WAITLIST_TURNSTILE_ACTION } from '@/lib/turnstile-actions'
import { SYSTEMS_HOME_HTML } from './markup'
import './systems-home.css'

// Homepage for tenfoursystems.com, ported from the approved mock (Dec 13, 2026).
// The markup is static HTML (markup.ts). This component adds the behavior:
// theme toggle, the looping text demo, the cost calculator and the onboarding form.

const SUN =
  "<svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' aria-hidden='true'><circle cx='12' cy='12' r='4.5'></circle><path d='M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8'></path></svg>"
const MOON =
  "<svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z'></path></svg>"

// Example conversations for the hero phone. Not real customers.
const TRADES = [
  {
    co: 'Your Roofing Co.',
    q: 'Hi, this is Roger with Your Roofing Co. Sorry we missed your call. Is it a leak, storm damage, or a new roof?',
    a1: 'Leak. Water is coming through the ceiling in the back bedroom.',
    zip: '75160',
    short: 'Roofing leak, back bedroom ceiling',
    link: 'yourroofingco.com/book',
  },
  {
    co: 'Your HVAC Co.',
    q: 'Hi, this is Roger with Your HVAC Co. Sorry we missed your call. Is it no AC, no heat, or a tune up?',
    a1: 'No AC. It is 85 inside and climbing.',
    zip: '75126',
    short: 'No AC, 85 inside',
    link: 'yourhvacco.com/book',
  },
  {
    co: 'Your Plumbing Co.',
    q: 'Hi, this is Roger with Your Plumbing Co. Sorry we missed your call. Is there a leak, a clog, or no water?',
    a1: 'Water heater is leaking all over the garage.',
    zip: '75087',
    short: 'Water heater leak in garage',
    link: 'yourplumbingco.com/book',
  },
  {
    co: 'Your Electric Co.',
    q: 'Hi, this is Roger with Your Electric Co. Sorry we missed your call. Is it a power outage, a breaker, or a new install?',
    a1: "Half the house lost power and the breaker won't reset.",
    zip: '75189',
    short: "Half the house out, breaker won't reset",
    link: 'yourelectricco.com/book',
  },
]

// Same wording the live contact form uses.
const FORM_ERROR = 'Something went wrong. Please email garry@tenfoursystems.com or call (469) 837 5820 directly.'
const TURNSTILE_PENDING = 'Please complete the security check before sending.'
const TURNSTILE_LOAD = 'The security check could not load. Refresh the page and try again.'
const TURNSTILE_FAILED = 'The security check failed. Please try again.'
const MESSAGE_LIMIT = 1000 // lib/contact-guard.ts drops anything longer

function byId<T extends HTMLElement>(root: HTMLElement, id: string) {
  return root.querySelector<T>(`#${id}`)
}

export function SystemsHome() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const cleanups: Array<() => void> = []
    const on = (el: EventTarget | null, type: string, fn: EventListener) => {
      if (!el) return
      el.addEventListener(type, fn)
      cleanups.push(() => el.removeEventListener(type, fn))
    }

    // Theme: the site keeps it as the `dark` class on <html> plus localStorage 'theme'.
    const themeBtn = byId<HTMLButtonElement>(root, 'themebtn')
    const paint = () => {
      if (!themeBtn) return
      const dark = document.documentElement.classList.contains('dark')
      themeBtn.innerHTML = dark ? SUN : MOON
      const label = dark ? 'Switch to light mode' : 'Switch to dark mode'
      themeBtn.setAttribute('aria-label', label)
      themeBtn.setAttribute('title', label)
    }
    on(themeBtn, 'click', () => {
      const next = !document.documentElement.classList.contains('dark')
      document.documentElement.classList.toggle('dark', next)
      try {
        localStorage.setItem('theme', next ? 'dark' : 'light')
      } catch {
        // Private mode can block storage. The toggle still works for this visit.
      }
      paint()
    })
    paint()

    // Hero phone demo. Loops every 15 seconds.
    const thread = byId<HTMLDivElement>(root, 'thread')
    const alertBox = byId<HTMLDivElement>(root, 'alert')
    const alertTx = byId<HTMLSpanElement>(root, 'alerttx')
    const coname = byId<HTMLSpanElement>(root, 'coname')
    let timers: number[] = []
    let cur = 0
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

    const clearAll = () => {
      timers.forEach((t) => window.clearTimeout(t))
      timers = []
      if (thread) thread.innerHTML = ''
      alertBox?.classList.remove('show')
    }
    const add = (cls: string, text: string, link?: string) => {
      if (!thread) return
      const d = document.createElement('div')
      d.className = 'msg ' + cls
      d.textContent = text
      if (link) {
        const l = document.createElement('span')
        l.className = 'lnk'
        l.textContent = link
        d.appendChild(l)
      }
      thread.appendChild(d)
      requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('show')))
      while (thread.children.length > 9 && thread.firstChild) thread.removeChild(thread.firstChild)
    }
    const typing = (show: boolean) => {
      if (!thread) return
      let t = thread.querySelector<HTMLDivElement>('.typing')
      if (show && !t) {
        t = document.createElement('div')
        t.className = 'typing show'
        t.innerHTML = '<i></i><i></i><i></i>'
        thread.appendChild(t)
      }
      if (!show && t) t.remove()
    }
    const play = (i: number) => {
      clearAll()
      cur = i
      const s = TRADES[i]
      if (coname) coname.textContent = s.co
      if (alertTx) alertTx.textContent = `${s.short}. ZIP ${s.zip}. Full text thread inside.`
      const steps: Array<[number, () => void]> = [
        [300, () => add('missed', 'Missed call from (469) 555 0142')],
        [1300, () => typing(true)],
        [2600, () => { typing(false); add('roger', s.q) }],
        [4300, () => add('cust', s.a1)],
        [5200, () => typing(true)],
        [6300, () => { typing(false); add('roger', 'Sorry to hear that. What ZIP code is the job in?') }],
        [7600, () => add('cust', s.zip)],
        [8500, () => typing(true)],
        [9700, () => { typing(false); add('roger', 'Thanks. I sent your info to the team. You can also grab a time here: ', s.link) }],
        [11000, () => { add('sys', 'Link shared · No appointment booked'); alertBox?.classList.add('show') }],
      ]
      if (reduce) {
        steps.forEach(([, fn]) => fn())
        typing(false)
        return
      }
      steps.forEach(([ms, fn]) => timers.push(window.setTimeout(fn, ms)))
      timers.push(window.setTimeout(() => play(cur), 15000))
    }
    const tradeBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('.trades button'))
    tradeBtns.forEach((b) =>
      on(b, 'click', () => {
        tradeBtns.forEach((x) => x.setAttribute('aria-pressed', 'false'))
        b.setAttribute('aria-pressed', 'true')
        play(parseInt(b.dataset.t ?? '0', 10))
      }),
    )
    on(byId(root, 'replay'), 'click', () => play(cur))
    play(0)
    cleanups.push(clearAll)

    // Missed call cost calculator.
    const c1 = byId<HTMLInputElement>(root, 'c1')
    const c2 = byId<HTMLInputElement>(root, 'c2')
    const c3 = byId<HTMLInputElement>(root, 'c3')
    const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US')
    const setText = (id: string, text: string) => {
      const el = byId(root, id)
      if (el) el.textContent = text
    }
    const calc = () => {
      if (!c1 || !c2 || !c3) return
      const w = +c1.value
      const v = +c2.value
      const r = +c3.value
      setText('o1', String(w))
      setText('o2', money(v))
      const closeRatio = Math.round((100 / r) * 10) / 10
      setText('o3', '1 in ' + (Number.isInteger(closeRatio) ? String(closeRatio) : closeRatio.toFixed(1)))
      setText('cout', money(w * (r / 100) * v * 52))
    }
    ;[c1, c2, c3].forEach((x) => on(x, 'input', calc))
    calc()

    // Onboarding form. Posts to the same /api/contact endpoint, with the same field
    // names, as the live contact form. It only asks what the current Zoho flow
    // logs in its own field. Business name, trade, city and best time come back
    // once Zoho has fields for them (the server check already accepts them).
    const form = byId<HTMLFormElement>(root, 'wl')
    const turnstileHost = byId<HTMLDivElement>(root, 'wlturnstile')
    const turnstileNote = byId<HTMLParagraphElement>(root, 'wlcheck')
    let turnstileWidgetId: TurnstileWidgetId | null = null
    let turnstileToken = ''
    let turnstileCancelled = false
    let turnstileSize: TurnstileSize = 'flexible'
    const showTurnstileNote = (text: string) => {
      if (!turnstileNote) return
      turnstileNote.textContent = text
      turnstileNote.hidden = !text
    }
    const mountTurnstile = async () => {
      if (!turnstileHost) return
      const sitekey = getTurnstileSiteKey()
      if (!sitekey) {
        showTurnstileNote(TURNSTILE_LOAD)
        return
      }
      try {
        const api = await loadTurnstileScript()
        if (turnstileCancelled || turnstileWidgetId !== null) return
        turnstileSize = currentTurnstileSize(turnstileHost)
        turnstileWidgetId = renderTurnstileWidget(api, turnstileHost, {
          sitekey,
          action: WAITLIST_TURNSTILE_ACTION,
          theme: currentTurnstileTheme(),
          language: 'en',
          size: turnstileSize,
          onToken: (token) => {
            turnstileToken = token
            if (token) showTurnstileNote('')
          },
          onError: () => {
            turnstileToken = ''
            showTurnstileNote(TURNSTILE_LOAD)
          },
        })
      } catch {
        if (!turnstileCancelled) showTurnstileNote(TURNSTILE_LOAD)
      }
    }
    void mountTurnstile()
    const remountTurnstile = () => {
      if (!turnstileHost || !window.turnstile) return
      removeTurnstileWidget(turnstileWidgetId, turnstileHost)
      turnstileWidgetId = null
      turnstileToken = ''
      void mountTurnstile()
    }
    const themeObserver = new MutationObserver(remountTurnstile)
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    const sizeObserver = new ResizeObserver(() => {
      if (!turnstileHost) return
      if (currentTurnstileSize(turnstileHost) !== turnstileSize) remountTurnstile()
    })
    if (turnstileHost) sizeObserver.observe(turnstileHost)
    cleanups.push(() => {
      turnstileCancelled = true
      themeObserver.disconnect()
      sizeObserver.disconnect()
      removeTurnstileWidget(turnstileWidgetId, turnstileHost)
      turnstileWidgetId = null
    })

    on(form, 'submit', async (e) => {
      e.preventDefault()
      if (!form) return
      const err = byId<HTMLParagraphElement>(root, 'wlerr')
      const btn = byId<HTMLButtonElement>(root, 'wlbtn')
      if (err) err.hidden = true
      if (!form.checkValidity()) {
        form.reportValidity()
        return
      }
      if (!turnstileToken) {
        showTurnstileNote(TURNSTILE_PENDING)
        return
      }
      const fd = new FormData(form)
      const val = (k: string) => String(fd.get(k) ?? '').trim()
      // Each answer goes in its own key so it can land in its own Zoho field.
      const payload: Record<string, string> = {
        company_website: val('company_website'),
        'First name': val('First name'),
        'Last name': val('Last name'),
        Phone: val('Phone'),
        'Email Address': val('Email Address'),
        Message: val('Message').slice(0, MESSAGE_LIMIT),
        Fax: val('Fax'),
        turnstileToken,
        'cf-turnstile-response': turnstileToken,
      }
      // Only sent when the box is ticked, same as the contact form.
      if (fd.get('consent_check') === 'on') payload.consent_check = 'on'

      if (btn) {
        btn.disabled = true
        btn.textContent = 'Sending...'
      }
      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
        if (!res.ok) {
          if (res.status === 403) showTurnstileNote(TURNSTILE_FAILED)
          throw new Error(`HTTP ${res.status}`)
        }
        const fields = byId(root, 'wlfields')
        const done = byId(root, 'wldone')
        if (fields) fields.style.display = 'none'
        if (done) {
          done.style.display = 'block'
          done.focus()
        }
      } catch {
        if (err && (!turnstileNote || turnstileNote.hidden)) {
          err.textContent = FORM_ERROR
          err.hidden = false
        }
      } finally {
        turnstileToken = ''
        resetTurnstileWidget(turnstileWidgetId)
        if (btn) {
          btn.disabled = false
          btn.textContent = 'Claim a founding spot'
        }
      }
    })

    // Sticky bar: stay hidden until the hero CTA leaves the screen, and hide
    // again while any form field is focused so it never covers the form.
    const mbar = byId<HTMLDivElement>(root, 'mbar')
    const heroCta = byId<HTMLAnchorElement>(root, 'herocta')
    const setBar = (on: boolean) => {
      if (!mbar) return
      mbar.classList.toggle('is-on', on)
      mbar.hidden = !on
    }
    if (mbar && heroCta && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        ([entry]) => setBar(!entry.isIntersecting),
        { threshold: 0.2 },
      )
      io.observe(heroCta)
      cleanups.push(() => io.disconnect())
    }
    const fields = 'input, textarea, select'
    const onFocusIn = (e: Event) => {
      const t = e.target as HTMLElement | null
      if (t && t.matches?.(fields)) root.classList.add('formfocus')
    }
    const onFocusOut = () => {
      window.setTimeout(() => {
        const active = document.activeElement as HTMLElement | null
        if (!active || !root.contains(active) || !active.matches?.(fields)) {
          root.classList.remove('formfocus')
        }
      }, 0)
    }
    on(root, 'focusin', onFocusIn)
    on(root, 'focusout', onFocusOut)

    return () => cleanups.forEach((fn) => fn())
  }, [])

  return <div ref={rootRef} className="t4home" dangerouslySetInnerHTML={{ __html: SYSTEMS_HOME_HTML }} />
}
