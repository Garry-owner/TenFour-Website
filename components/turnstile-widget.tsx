'use client'

import { useEffect, useRef } from 'react'
import {
  currentTurnstileTheme,
  getTurnstileSiteKey,
  loadTurnstileScript,
  removeTurnstileWidget,
  renderTurnstileWidget,
  resetTurnstileWidget,
  type TurnstileWidgetId,
} from '@/lib/turnstile-browser'

type TurnstileWidgetProps = {
  action: string
  language?: string
  resetKey: number
  onToken: (token: string) => void
  onLoadError: () => void
}

export function TurnstileWidget({ action, language, resetKey, onToken, onLoadError }: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const widgetIdRef = useRef<TurnstileWidgetId | null>(null)
  const onTokenRef = useRef(onToken)
  const onLoadErrorRef = useRef(onLoadError)
  onTokenRef.current = onToken
  onLoadErrorRef.current = onLoadError

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let cancelled = false
    const sitekey = getTurnstileSiteKey()
    if (!sitekey) {
      onLoadErrorRef.current()
      return
    }

    const mount = async () => {
      try {
        const api = await loadTurnstileScript()
        if (cancelled || !containerRef.current) return
        if (widgetIdRef.current !== null) return
        widgetIdRef.current = renderTurnstileWidget(api, containerRef.current, {
          sitekey,
          action,
          theme: currentTurnstileTheme(),
          language,
          onToken: (token) => onTokenRef.current(token),
          onError: () => {
            onTokenRef.current('')
            onLoadErrorRef.current()
          },
        })
      } catch {
        if (!cancelled) onLoadErrorRef.current()
      }
    }

    void mount()

    const observer = new MutationObserver(() => {
      if (cancelled || !containerRef.current || widgetIdRef.current === null) return
      const api = window.turnstile
      if (!api) return
      removeTurnstileWidget(widgetIdRef.current, containerRef.current)
      widgetIdRef.current = renderTurnstileWidget(api, containerRef.current, {
        sitekey,
        action,
        theme: currentTurnstileTheme(),
        language,
        onToken: (token) => onTokenRef.current(token),
        onError: () => {
          onTokenRef.current('')
          onLoadErrorRef.current()
        },
      })
      onTokenRef.current('')
    })
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    return () => {
      cancelled = true
      observer.disconnect()
      removeTurnstileWidget(widgetIdRef.current, containerRef.current)
      widgetIdRef.current = null
    }
  }, [action, language])

  useEffect(() => {
    if (resetKey === 0) return
    resetTurnstileWidget(widgetIdRef.current)
    onTokenRef.current('')
  }, [resetKey])

  return (
    <div className="min-h-[65px] w-full overflow-x-auto">
      <div ref={containerRef} className="cf-turnstile-host w-full" />
    </div>
  )
}
