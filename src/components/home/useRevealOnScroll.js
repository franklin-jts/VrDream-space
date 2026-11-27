import { useEffect } from 'react'

/**
 * Adds the class "vr-in" to every .vr-rv (fade-up blocks) and .vr-vitem
 * (Vision icons) inside `ref` once they scroll into view.
 */
export default function useRevealOnScroll(ref) {
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const items = [...root.querySelectorAll('.vr-rv, .vr-vitem')]
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('vr-in'))
      return
    }

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('vr-in')
            io.unobserve(e.target)
          }
        }),
      { rootMargin: '0px 0px -8% 0px' }
    )
    items.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ref])
}
