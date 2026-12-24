// Browser helpers for Cloudflare Turnstile explicit rendering.
// Safe with React StrictMode: one script tag, one widget per container.

export const TURNSTILE_SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
const SCRIPT_ID = 'cf-turnstile-script'

export type TurnstileTheme = 'auto' | 'light' | 'dark'
export type TurnstileSize = 'flexible' | 'compact'

const TURNSTILE_FLEXIBLE_MIN_WIDTH = 300

export type TurnstileWidgetId = string

export type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string
      action: string
      theme?: TurnstileTheme
      language?: string
      size?: 'normal' | 'flexible' | 'compact'
      callback?: (token: string) => void
      'error-callback'?: () => void
      'expired-callback'?: () => void
      'timeout-callback'?: () => void
    },
  ) => TurnstileWidgetId
  reset: (widgetId: TurnstileWidgetId) => void
  remove: (widgetId: TurnstileWidgetId) => void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

export function getTurnstileSiteKey(): string {
  return (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? '').trim()
}

export function currentTurnstileTheme(): TurnstileTheme {
  if (typeof document === 'undefined') return 'auto'
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

export function turnstileSizeForWidth(width: number): TurnstileSize {
  return width > 0 && width < TURNSTILE_FLEXIBLE_MIN_WIDTH ? 'compact' : 'flexible'
}

export function currentTurnstileSize(container: HTMLElement | null): TurnstileSize {
  return turnstileSizeForWidth(container?.clientWidth ?? 0)
}

export function loadTurnstileScript(): Promise<TurnstileApi> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('turnstile_window_missing'))
  }
  if (window.turnstile) {
    return Promise.resolve(window.turnstile)
  }

  const existing = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null
  if (existing) {
    return waitForTurnstile(existing)
  }

  const script = document.createElement('script')
  script.id = SCRIPT_ID
  script.src = TURNSTILE_SCRIPT_SRC
  script.async = true
  script.defer = true
  document.head.appendChild(script)
  return waitForTurnstile(script)
}

function waitForTurnstile(script: HTMLScriptElement): Promise<TurnstileApi> {
  return new Promise((resolve, reject) => {
    const succeed = () => {
      if (window.turnstile) resolve(window.turnstile)
      else reject(new Error('turnstile_api_missing'))
    }
    if (window.turnstile) {
      succeed()
      return
    }
    script.addEventListener('load', succeed, { once: true })
    script.addEventListener('error', () => reject(new Error('turnstile_script_failed')), { once: true })
  })
}

export function renderTurnstileWidget(
  api: TurnstileApi,
  container: HTMLElement,
  options: {
    sitekey: string
    action: string
    theme?: TurnstileTheme
    language?: string
    size?: TurnstileSize
    onToken: (token: string) => void
    onError: () => void
  },
): TurnstileWidgetId {
  container.replaceChildren()
  return api.render(container, {
    sitekey: options.sitekey,
    action: options.action,
    theme: options.theme ?? currentTurnstileTheme(),
    language: options.language,
    size: options.size ?? currentTurnstileSize(container),
    callback: options.onToken,
    'error-callback': options.onError,
    'expired-callback': () => options.onToken(''),
    'timeout-callback': options.onError,
  })
}

export function resetTurnstileWidget(widgetId: TurnstileWidgetId | null) {
  if (!widgetId || !window.turnstile) return
  try {
    window.turnstile.reset(widgetId)
  } catch {
    // The widget may already be gone after a navigation.
  }
}

export function removeTurnstileWidget(widgetId: TurnstileWidgetId | null, container?: HTMLElement | null) {
  if (widgetId && window.turnstile) {
    try {
      window.turnstile.remove(widgetId)
    } catch {
      // Ignore cleanup errors on unmount.
    }
  }
  container?.replaceChildren()
}
