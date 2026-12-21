'use client'

/**
 * RouteProgress — CHG-2026-12-21-02.
 * Thin blue bar at the top while the next page loads after a link click.
 * Starts on clicks to internal links, finishes when the pathname changes,
 * gives up after 8 s. Pairs with the skeleton screens in the loading.tsx files under app/.
 */
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'

export default function RouteProgress() {
  const pathname = usePathname()
  const [state, setState] = useState<'idle' | 'loading' | 'done'>('idle')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element | null)?.closest?.('a')
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return
      const url = new URL(a.href, location.href)
      if (url.origin !== location.origin || url.pathname === location.pathname) return
      setState('loading')
      clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setState('idle'), 8000)
    }
    document.addEventListener('click', onClick, true)
    return () => { document.removeEventListener('click', onClick, true); clearTimeout(timer.current) }
  }, [])

  useEffect(() => {
    setState(s => (s === 'loading' ? 'done' : s))
    const t = window.setTimeout(() => setState(s => (s === 'done' ? 'idle' : s)), 450)
    return () => clearTimeout(t)
  }, [pathname])

  return <div className="route-progress" data-state={state} aria-hidden="true" />
}
