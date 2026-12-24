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
  const sizeRef = useRef<TurnstileSize>('flexible')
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
        sizeRef.current = currentTurnstileSize(containerRef.current)
        widgetIdRef.current = renderTurnstileWidget(api, containerRef.current, {
          sitekey,
          action,
          theme: currentTurnstileTheme(),
          language,
          size: sizeRef.current,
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

    const remount = () => {
      if (cancelled || !containerRef.current || widgetIdRef.current === null) return
      const api = window.turnstile
      if (!api) return
      removeTurnstileWidget(widgetIdRef.current, containerRef.current)
      sizeRef.current = currentTurnstileSize(containerRef.current)
      widgetIdRef.current = renderTurnstileWidget(api, containerRef.current, {
        sitekey,
        action,
        theme: currentTurnstileTheme(),
        language,
        size: sizeRef.current,
        onToken: (token) => onTokenRef.current(token),
        onError: () => {
          onTokenRef.current('')
          onLoadErrorRef.current()
        },
      })
      onTokenRef.current('')
    }
    const observer = new MutationObserver(remount)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    const resizeObserver = new ResizeObserver(() => {
      if (!containerRef.current) return
      if (currentTurnstileSize(containerRef.current) !== sizeRef.current) remount()
    })
    resizeObserver.observe(container)

    return () => {
      cancelled = true
      observer.disconnect()
      resizeObserver.disconnect()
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
    <div className="flex min-h-[65px] w-full max-w-full justify-center overflow-visible">
      <div ref={containerRef} className="cf-turnstile-host flex w-full max-w-full justify-center" />
    </div>
  )
}
