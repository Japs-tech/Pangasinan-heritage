import { useEffect, useRef, useState } from 'react'

/**
 * useReveal
 *
 * Tiny scroll-reveal hook: returns a ref to attach to any element and a
 * boolean for whether it has entered the viewport. Pairs with the
 * `.reveal` / `.reveal.is-visible` utility classes in global.css, which
 * already no-op under `prefers-reduced-motion`. Used by HeritageSection
 * and CulturalSection so cards fade/slide in once as the visitor
 * scrolls, instead of everything animating at page load.
 */
export function useReveal(options = { threshold: 0.15 }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, options)

    observer.observe(node)
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return [ref, visible]
}
