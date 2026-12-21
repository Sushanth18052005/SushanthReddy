import { lazy, useEffect, useState, type ComponentType } from 'react'

/**
 * React.lazy wrapper for browser-only WebGL scenes.
 *
 * The server renders nothing for these; the client renders nothing on the
 * hydration pass and only mounts the lazy scene after `useEffect`, so the
 * first client tree always matches the prerendered HTML.
 */
export function lazyClient<T extends ComponentType<any>>(loader: () => Promise<{ default: T }>): T {
  if (typeof window === 'undefined') {
    return (() => null) as unknown as T
  }

  const Lazy = lazy(loader)

  function ClientOnly(props: Record<string, unknown>) {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
      setMounted(true)
    }, [])

    if (!mounted) return null
    return <Lazy {...(props as any)} />
  }

  return ClientOnly as unknown as T
}
