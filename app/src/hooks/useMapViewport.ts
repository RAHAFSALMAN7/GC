import { useSpring } from 'framer-motion'
import { useCallback, useRef, useState } from 'react'
import { MAP_H, MAP_W, VIEW_PRESETS, ZOOM_MAX, ZOOM_MIN } from '../data/mapConstants'
import type { ProjectWithPosition } from '../data/projects'

type ViewPreset = keyof typeof VIEW_PRESETS

export function useMapViewport() {
  const scale = useSpring(1, { stiffness: 120, damping: 22 })
  const panX = useSpring(0, { stiffness: 120, damping: 22 })
  const panY = useSpring(0, { stiffness: 120, damping: 22 })
  const [preset, setPreset] = useState<ViewPreset>('kingdom')
  const dragRef = useRef({ active: false, startX: 0, startY: 0, panX: 0, panY: 0 })

  const applyView = useCallback(
    (s: number, x: number, y: number, p?: ViewPreset) => {
      scale.set(s)
      panX.set(x)
      panY.set(y)
      if (p) setPreset(p)
    },
    [scale, panX, panY],
  )

  const setPresetView = useCallback(
    (p: ViewPreset) => {
      const v = VIEW_PRESETS[p]
      applyView(v.scale, v.panX, v.panY, p)
    },
    [applyView],
  )

  const resetView = useCallback(() => setPresetView('kingdom'), [setPresetView])

  const focusProject = useCallback(
    (project: ProjectWithPosition) => {
      const targetScale = 2.8
      const x = MAP_W / 2 - project.px * targetScale
      const y = MAP_H / 2 - project.py * targetScale
      applyView(targetScale, x, y)
      setPreset('eastern')
    },
    [applyView],
  )

  const zoomBy = useCallback(
    (delta: number, originX = MAP_W / 2, originY = MAP_H / 2) => {
      const s = scale.get()
      const next = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, s + delta))
      const ratio = next / s
      const px = panX.get()
      const py = panY.get()
      panX.set(originX - (originX - px) * ratio)
      panY.set(originY - (originY - py) * ratio)
      scale.set(next)
      setPreset('kingdom')
    },
    [scale, panX, panY],
  )

  const onWheel = useCallback(
    (e: React.WheelEvent, rect: DOMRect) => {
      e.preventDefault()
      const originX = ((e.clientX - rect.left) / rect.width) * MAP_W
      const originY = ((e.clientY - rect.top) / rect.height) * MAP_H
      zoomBy(e.deltaY > 0 ? -0.15 : 0.15, originX, originY)
    },
    [zoomBy],
  )

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      if ((e.target as Element).closest('[data-map-pin]')) return
      dragRef.current = {
        active: true,
        startX: e.clientX,
        startY: e.clientY,
        panX: panX.get(),
        panY: panY.get(),
      }
      ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    },
    [panX, panY],
  )

  const onPointerMove = useCallback(
    (e: React.PointerEvent, rect: DOMRect) => {
      if (!dragRef.current.active) return
      const dx = ((e.clientX - dragRef.current.startX) / rect.width) * MAP_W
      const dy = ((e.clientY - dragRef.current.startY) / rect.height) * MAP_H
      panX.set(dragRef.current.panX + dx)
      panY.set(dragRef.current.panY + dy)
    },
    [panX, panY],
  )

  const onPointerUp = useCallback(() => {
    dragRef.current.active = false
  }, [])

  return {
    scale,
    panX,
    panY,
    preset,
    setPresetView,
    resetView,
    focusProject,
    zoomBy,
    onWheel,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    currentScale: () => scale.get(),
  }
}
