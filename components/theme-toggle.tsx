'use client'

import { useEffect, useState } from 'react'
import { Sun, Moon } from 'lucide-react'
import { useLocale } from '@/components/use-locale'
import { getCopy } from '@/lib/copy'
import { cn } from '@/lib/utils'

export function ThemeToggle({ className }: { className?: string }) {
  const locale = useLocale()
  const label = getCopy(locale).chrome.theme
  const [isDark, setIsDark] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setIsDark(document.documentElement.classList.contains('dark'))
  }, [])

  function toggle() {
    const next = !isDark
    setIsDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }

  if (!mounted) {
    return <div className={cn(className ? 'h-12 w-12' : 'h-9 w-9', className)} />
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={cn(
        className
          ? 'inline-flex items-center justify-center'
          : 'flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition-colors hover:text-foreground',
        className,
      )}
      aria-label={label}
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  )
}
