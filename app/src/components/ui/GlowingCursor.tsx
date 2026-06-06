import { useEffect, useRef } from 'react'

const LERP = 0.48

const INTERACTIVE =
  'a, button, [role="button"], input, textarea, select, label, .video-chip'

export function GlowingCursor() {
  const rootRef = useRef<HTMLDivElement>(null)
  const target = useRef({ x: -100, y: -100 })
  const current = useRef({ x: -100, y: -100 })
  const rafId = useRef(0)
  const hovering = useRef(false)
  const pressing = useRef(false)

  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (coarse || reduced) return

    const root = rootRef.current
    if (!root) return

    document.documentElement.classList.add('gc-custom-cursor')
    root.style.display = 'block'

    const setPos = (el: HTMLElement | null, x: number, y: number, scale = 1) => {
      if (!el) return
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`
    }

    const syncHoverStyles = () => {
      const h = hovering.current
      const p = pressing.current
      ringRef.current?.classList.toggle('gc-cursor-ring--hover', h)
      ringRef.current?.classList.toggle('gc-cursor-ring--press', p)
      glowRef.current?.classList.toggle('gc-cursor-glow--hover', h)
      dotRef.current?.classList.toggle('gc-cursor-dot--hover', h)
    }

    const tick = () => {
      current.current.x += (target.current.x - current.current.x) * LERP
      current.current.y += (target.current.y - current.current.y) * LERP

      const { x, y } = current.current
      const trailX = x - (x - target.current.x) * 0.55
      const trailY = y - (y - target.current.y) * 0.55

      const h = hovering.current
      const p = pressing.current
      const dotScale = p ? 0.82 : h ? 1.5 : 1
      const ringScale = p ? 0.88 : h ? 1.38 : 1
      const glowScale = p ? 1.05 : h ? 1.75 : 1

      setPos(dotRef.current, x, y, dotScale)
      setPos(ringRef.current, x, y, ringScale)
      setPos(glowRef.current, x, y, glowScale)
      setPos(trailRef.current, trailX, trailY, h ? 1.25 : 0.9)

      rafId.current = requestAnimationFrame(tick)
    }

    rafId.current = requestAnimationFrame(tick)

    const onMove = (e: MouseEvent) => {
      target.current.x = e.clientX
      target.current.y = e.clientY
      root.classList.add('gc-cursor--visible')
    }

    const onLeave = () => root.classList.remove('gc-cursor--visible')
    const onEnter = () => root.classList.add('gc-cursor--visible')
    const onDown = () => {
      pressing.current = true
      syncHoverStyles()
    }
    const onUp = () => {
      pressing.current = false
      syncHoverStyles()
    }

    const onOver = (e: MouseEvent) => {
      const t = e.target as Element | null
      const next = !!t?.closest(INTERACTIVE)
      if (next !== hovering.current) {
        hovering.current = next
        syncHoverStyles()
      }
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.documentElement.addEventListener('mouseleave', onLeave)
    document.documentElement.addEventListener('mouseenter', onEnter)
    document.addEventListener('mouseover', onOver, { passive: true })

    return () => {
      cancelAnimationFrame(rafId.current)
      document.documentElement.classList.remove('gc-custom-cursor')
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      document.documentElement.removeEventListener('mouseenter', onEnter)
      document.removeEventListener('mouseover', onOver)
    }
  }, [])

  return (
    <div ref={rootRef} aria-hidden className="gc-cursor-root" style={{ display: 'none' }}>
      <div ref={trailRef} className="gc-cursor-layer gc-cursor-trail" />
      <div ref={glowRef} className="gc-cursor-layer gc-cursor-glow" />
      <div ref={ringRef} className="gc-cursor-layer gc-cursor-ring" />
      <div ref={dotRef} className="gc-cursor-layer gc-cursor-dot" />
    </div>
  )
}
