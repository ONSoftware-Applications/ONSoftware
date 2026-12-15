import { useEffect, useRef, useState } from 'react'

/** True when the visitor has asked their device to reduce motion. */
export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Blocks on ordinary pages that fade up as they scroll in, without each page
 * having to mark them: section headings, the items of any grid, split panels
 * and call-to-action panels. The homepage marks its own with `data-reveal`.
 */
const AUTO_REVEAL = [
  'main .ons-section .ons-section-head',
  'main .ons-section [class*="-grid"] > *',
  'main .ons-section .ons-roadmap > *',
  'main .ons-section .ons-showcase > *',
  'main .ons-section .ons-split-panel > *',
  'main .ons-section .ons-cta',
  'main .ons-section .ons-faq',
].join(', ')

function tagAutoReveal(scope: ParentNode): void {
  scope.querySelectorAll<HTMLElement>(AUTO_REVEAL).forEach((el) => {
    if (el.hasAttribute('data-auto-reveal') || el.closest('[data-reveal]')) return
    el.setAttribute('data-auto-reveal', '')
    const index = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0
    el.style.setProperty('--i', String(Math.min(index, 5)))
  })
}

/**
 * Fades elements marked with `data-reveal` up into view as they scroll in.
 * Watches the whole page, including content from lazily loaded routes.
 * Hidden states only apply once `html.ons-motion` is set, so without
 * JavaScript, or with reduced motion, everything simply shows.
 */
export function useScrollReveal(): void {
  useEffect(() => {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return

    const root = document.documentElement
    root.classList.add('ons-motion')

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            // An attribute, not a class: React rewrites className whenever a component
            // re-renders (toggles, active buttons), which would hide the block again.
            entry.target.setAttribute('data-in', '')
            io.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )

    const watch = (scope: ParentNode) => {
      tagAutoReveal(scope)
      scope.querySelectorAll('[data-reveal]:not([data-in]), [data-auto-reveal]:not([data-in])').forEach((el) => io.observe(el))
    }
    watch(document)

    const mo = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof Element) {
            if (node.matches('[data-reveal]')) io.observe(node)
            watch(node.parentElement ?? node)
          }
        })
      }
    })
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      mo.disconnect()
      io.disconnect()
      root.classList.remove('ons-motion')
    }
  }, [])
}

/** Counts from 0 to `target` once the element scrolls into view. */
export function useCountUp(target: number, durationMs = 1200) {
  const ref = useRef<HTMLSpanElement | null>(null)
  const [value, setValue] = useState(() => (prefersReducedMotion() ? target : 0))

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion() || !('IntersectionObserver' in window)) {
      setValue(target)
      return
    }

    let frame = 0
    const io = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / durationMs)
        const eased = 1 - Math.pow(1 - progress, 3)
        setValue(Math.round(target * eased))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }, { threshold: 0.4 })
    io.observe(el)

    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [target, durationMs])

  return { ref, value }
}

/** Width of the reading-progress bar, as a 0–1 fraction of the page scrolled. */
export function useScrollProgress(): number {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return progress
}
