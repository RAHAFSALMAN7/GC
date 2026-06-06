import { motion, useMotionValueEvent } from 'framer-motion'
import { useCallback, useMemo, useRef, useState } from 'react'
import {
  CLUSTER_ZOOM_THRESHOLD,
  EASTERN_PROVINCE_PATH,
  HQ,
  KSA_PATH,
  MAP_H,
  MAP_W,
} from '../../data/mapConstants'
import {
  CITY_LABELS,
  getCityClusters,
  PROJECTS_WITH_POSITION,
  SERVICE_META,
  type ProjectCity,
  type ProjectWithPosition,
  type ServiceCategory,
} from '../../data/projects'
import { useMapViewport } from '../../hooks/useMapViewport'
import { buildGeoGrid, projectLngLat, SEA_LABELS } from '../../lib/mapGeo'
import { ProjectDetailCard } from './ProjectDetailCard'
import { ProjectImagePanel } from './ProjectImagePanel'
import { Mono } from '../ui/Mono'

const ALL_CITIES = 'all' as const

export function ProjectsMap() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [selectedId, setSelectedId] = useState<string | null>(
    PROJECTS_WITH_POSITION[0]?.id ?? null,
  )
  const [hoverId, setHoverId] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [cityFilter, setCityFilter] = useState<ProjectCity | typeof ALL_CITIES>(ALL_CITIES)
  const [categoryFilter, setCategoryFilter] = useState<ServiceCategory | typeof ALL_CITIES>(
    ALL_CITIES,
  )
  const [zoomLevel, setZoomLevel] = useState(1)
  const [viewTick, setViewTick] = useState(0)
  const [fullscreen, setFullscreen] = useState(false)
  const [showRadar, setShowRadar] = useState(true)
  const [revealKey, setRevealKey] = useState(0)

  const viewport = useMapViewport()
  const bumpView = useCallback(() => setViewTick((t) => t + 1), [])
  useMotionValueEvent(viewport.scale, 'change', (v) => {
    setZoomLevel(v)
    bumpView()
  })
  useMotionValueEvent(viewport.panX, 'change', bumpView)
  useMotionValueEvent(viewport.panY, 'change', bumpView)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return PROJECTS_WITH_POSITION.filter((p) => {
      if (cityFilter !== ALL_CITIES && p.city !== cityFilter) return false
      if (categoryFilter !== ALL_CITIES && p.category !== categoryFilter) return false
      if (!q) return true
      return (
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.service.toLowerCase().includes(q)
      )
    })
  }, [search, cityFilter, categoryFilter])

  const clusters = useMemo(() => getCityClusters(filtered), [filtered])
  const clusterMode = zoomLevel < CLUSTER_ZOOM_THRESHOLD

  const selected = useMemo(
    () => PROJECTS_WITH_POSITION.find((p) => p.id === selectedId) ?? null,
    [selectedId],
  )
  const selectedIndex = useMemo(
    () => PROJECTS_WITH_POSITION.findIndex((p) => p.id === selectedId),
    [selectedId],
  )

  const geoGrid = useMemo(() => buildGeoGrid(), [])

  const activeId = hoverId ?? selectedId
  const activeProject = useMemo(
    () => filtered.find((p) => p.id === activeId) ?? PROJECTS_WITH_POSITION.find((p) => p.id === activeId),
    [activeId, filtered],
  )

  const selectProject = useCallback(
    (p: ProjectWithPosition) => {
      setSelectedId(p.id)
      setRevealKey((k) => k + 1)
      viewport.focusProject(p)
    },
    [viewport],
  )

  const selectCluster = useCallback(
    (_city: ProjectCity, items: ProjectWithPosition[]) => {
      const first = items[0]
      if (first) selectProject(first)
    },
    [selectProject],
  )

  const toggleFullscreen = useCallback(() => {
    const el = wrapRef.current
    if (!el) return
    if (!document.fullscreenElement) {
      void el.requestFullscreen()
      setFullscreen(true)
    } else {
      void document.exitFullscreen()
      setFullscreen(false)
    }
  }, [])

  const tooltipPos = useMemo(() => {
    if (!activeProject) return null
    const s = zoomLevel
    const tx = viewport.panX.get()
    const ty = viewport.panY.get()
    const sx = (activeProject.px * s + tx) / MAP_W
    const sy = (activeProject.py * s + ty) / MAP_H
    return { left: `${sx * 100}%`, top: `${sy * 100}%` }
  }, [activeProject, zoomLevel, viewTick, viewport])

  return (
    <div className="projects-map-advanced space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 border border-[var(--line)] bg-ink-2/50 p-4 md:flex-row md:flex-wrap md:items-center">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search projects…"
          className="min-w-[200px] flex-1 border border-[var(--line)] bg-ink px-3 py-2 text-sm text-fg outline-none focus:border-gc-blue-gl"
        />
        <div className="flex flex-wrap gap-2">
          <select
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value as ProjectCity | typeof ALL_CITIES)}
            className="border border-[var(--line)] bg-ink px-3 py-2 font-mono text-[10px] uppercase tracking-wide text-fg-dim"
          >
            <option value={ALL_CITIES}>All regions</option>
            {CITY_LABELS.map(({ city, label }) => (
              <option key={city} value={city}>
                {label}
              </option>
            ))}
          </select>
          <select
            value={categoryFilter}
            onChange={(e) =>
              setCategoryFilter(e.target.value as ServiceCategory | typeof ALL_CITIES)
            }
            className="border border-[var(--line)] bg-ink px-3 py-2 font-mono text-[10px] uppercase tracking-wide text-fg-dim"
          >
            <option value={ALL_CITIES}>All services</option>
            {(Object.keys(SERVICE_META) as ServiceCategory[]).map((k) => (
              <option key={k} value={k}>
                {SERVICE_META[k].label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <MapToolBtn onClick={() => viewport.setPresetView('kingdom')} active={viewport.preset === 'kingdom'}>
            Kingdom
          </MapToolBtn>
          <MapToolBtn onClick={() => viewport.setPresetView('eastern')} active={viewport.preset === 'eastern'}>
            Eastern Province
          </MapToolBtn>
          <MapToolBtn onClick={() => viewport.zoomBy(0.25)}>+</MapToolBtn>
          <MapToolBtn onClick={() => viewport.zoomBy(-0.25)}>−</MapToolBtn>
          <MapToolBtn onClick={viewport.resetView}>Reset</MapToolBtn>
          <MapToolBtn onClick={() => setShowRadar((r) => !r)} active={showRadar}>
            Radar
          </MapToolBtn>
          <MapToolBtn onClick={toggleFullscreen}>{fullscreen ? 'Exit' : 'Fullscreen'}</MapToolBtn>
        </div>
      </div>

      <div className="space-y-6">
        {/* Map + image side by side — both always visible */}
        <div
          className={`grid gap-6 ${
            selected?.image
              ? 'lg:grid-cols-[minmax(0,1.2fr)_minmax(300px,0.75fr)]'
              : 'grid-cols-1'
          }`}
        >
          <div
            ref={wrapRef}
            className="projects-map-wrap relative min-h-[360px] overflow-hidden border border-[var(--line)] bg-ink-2/40 md:min-h-[500px]"
          >
          <div className="projects-map-grid-bg absolute inset-0 opacity-40" aria-hidden />
          {showRadar && <div className="projects-radar-sweep pointer-events-none" aria-hidden />}

          {/* HUD */}
          <div className="absolute left-3 top-3 z-20 flex flex-col gap-1">
            <Mono className="rounded-sm bg-ink/80 px-2 py-1 text-[9px] text-gc-blue-gl backdrop-blur-sm">
              Zoom {(zoomLevel * 100).toFixed(0)}%
            </Mono>
            <Mono className="rounded-sm bg-ink/80 px-2 py-1 text-[9px] text-fg-faint backdrop-blur-sm">
              {filtered.length} / {PROJECTS_WITH_POSITION.length} visible
            </Mono>
          </div>

          {/* Legend */}
          <div className="absolute bottom-14 left-3 z-20 flex flex-wrap gap-2 rounded-sm border border-[var(--line)] bg-ink/85 p-2 backdrop-blur-sm">
            {(Object.entries(SERVICE_META) as [ServiceCategory, (typeof SERVICE_META)[ServiceCategory]][]).map(
              ([key, meta]) => (
                <span key={key} className="flex items-center gap-1.5 font-mono text-[8px] text-fg-dim uppercase">
                  <span className="h-2 w-2 rounded-full" style={{ background: meta.color }} />
                  {meta.label}
                </span>
              ),
            )}
          </div>

          {/* Mini overview */}
          <div className="absolute right-3 top-3 z-20 hidden w-24 border border-[var(--line)] bg-ink/90 p-1 backdrop-blur-sm sm:block">
            <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="h-16 w-full opacity-60">
              <path d={KSA_PATH} fill="none" stroke="rgba(127,176,240,0.4)" strokeWidth="2" />
              {filtered.slice(0, 40).map((p) => (
                <circle key={p.id} cx={p.px} cy={p.py} r={2} fill="#5B92FF" />
              ))}
            </svg>
            <Mono className="mt-1 block text-center text-[7px] text-fg-faint">Overview</Mono>
          </div>

          {/* Floating tooltip */}
          {activeProject && tooltipPos && !clusterMode && (
            <motion.div
              className="pointer-events-none absolute z-30 max-w-[200px] -translate-x-1/2 -translate-y-full border border-gc-blue-gl/40 bg-ink/95 px-3 py-2 backdrop-blur-md"
              style={{ left: tooltipPos.left, top: tooltipPos.top, marginTop: -12 }}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <p className="text-xs font-medium text-white">{activeProject.title}</p>
              <p className="mt-0.5 font-mono text-[9px] text-blueprint">{activeProject.location}</p>
            </motion.div>
          )}

          <svg
            viewBox={`0 0 ${MAP_W} ${MAP_H}`}
            className="relative z-[1] h-full min-h-[360px] w-full cursor-grab touch-none active:cursor-grabbing md:min-h-[520px]"
            role="application"
            aria-label="Interactive project map — drag to pan, scroll to zoom"
            onWheel={(e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              viewport.onWheel(e, rect)
            }}
            onPointerDown={viewport.onPointerDown}
            onPointerMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              viewport.onPointerMove(e, rect)
            }}
            onPointerUp={viewport.onPointerUp}
            onPointerLeave={viewport.onPointerUp}
          >
            <defs>
              <radialGradient id="mapGlowAdv" cx="78%" cy="32%" r="50%">
                <stop offset="0%" stopColor="rgba(30,78,180,0.4)" />
                <stop offset="100%" stopColor="rgba(30,78,180,0)" />
              </radialGradient>
              <filter id="pinGlowAdv">
                <feGaussianBlur stdDeviation="3" />
              </filter>
              <pattern id="mapDots" width="12" height="12" patternUnits="userSpaceOnUse">
                <circle cx="6" cy="6" r="0.5" fill="rgba(127,176,240,0.15)" />
              </pattern>
            </defs>

            <motion.g
              style={{
                x: viewport.panX,
                y: viewport.panY,
                scale: viewport.scale,
                transformOrigin: '0 0',
              }}
            >
              <rect width={MAP_W} height={MAP_H} fill="url(#mapGlowAdv)" />
              <rect width={MAP_W} height={MAP_H} fill="url(#mapDots)" />
              <path d={KSA_PATH} fill="rgba(14,21,37,0.9)" stroke="rgba(127,176,240,0.2)" strokeWidth="1" />
              <path
                d={EASTERN_PROVINCE_PATH}
                fill="rgba(30,78,180,0.12)"
                stroke="rgba(91,146,255,0.35)"
                strokeWidth="1"
                strokeDasharray="4 4"
                className="projects-ep-pulse"
              />

              {geoGrid.map((line) => (
                <g key={`${line.kind}-${line.label}`}>
                  <line
                    x1={line.x1}
                    y1={line.y1}
                    x2={line.x2}
                    y2={line.y2}
                    stroke="rgba(127,176,240,0.08)"
                    strokeWidth="0.5"
                    strokeDasharray={line.kind === 'meridian' ? '3 5' : '2 6'}
                  />
                  <text
                    x={line.kind === 'meridian' ? line.x1 + 2 : line.x1 + 4}
                    y={line.kind === 'meridian' ? line.y1 + 8 : line.y1 - 2}
                    fill="rgba(127,176,240,0.35)"
                    fontSize="5.5"
                    fontFamily="Space Mono, monospace"
                  >
                    {line.label}
                  </text>
                </g>
              ))}

              {SEA_LABELS.map(({ text, lng, lat, rotate }) => {
                const { x, y } = projectLngLat(lng, lat)
                return (
                  <text
                    key={text}
                    x={x}
                    y={y}
                    fill="rgba(127,176,240,0.22)"
                    fontSize="9"
                    fontFamily="Space Grotesk, sans-serif"
                    letterSpacing="0.2em"
                    textAnchor="middle"
                    transform={`rotate(${rotate} ${x} ${y})`}
                  >
                    {text.toUpperCase()}
                  </text>
                )
              })}

              {/* HQ hub + spokes */}
              <g>
                {filtered.map((p) => (
                  <line
                    key={`line-${p.id}`}
                    x1={HQ.px}
                    y1={HQ.py}
                    x2={p.px}
                    y2={p.py}
                    stroke="rgba(127,176,240,0.08)"
                    strokeWidth="0.5"
                    strokeDasharray="2 4"
                    className="projects-spoke"
                  />
                ))}
                <circle
                  cx={HQ.px}
                  cy={HQ.py}
                  r={10}
                  fill="none"
                  stroke="rgba(240,194,122,0.5)"
                  strokeWidth="1"
                  className="projects-hq-ring"
                />
                <circle
                  cx={HQ.px}
                  cy={HQ.py}
                  r={4}
                  fill="#F0C27A"
                  stroke="#fff"
                  strokeWidth="1"
                />
                <text
                  x={HQ.px}
                  y={HQ.py - 14}
                  textAnchor="middle"
                  fill="#F0C27A"
                  fontSize="7"
                  fontFamily="Space Mono, monospace"
                >
                  HQ
                </text>
              </g>

              {CITY_LABELS.map(({ city, label }) => {
                const c = CITY_COORDS_PROJECT(city, filtered)
                if (!c) return null
                return (
                  <text
                    key={city}
                    x={c.px}
                    y={c.py - 16}
                    textAnchor="middle"
                    fill="rgba(136,147,168,0.9)"
                    fontSize="7"
                    fontFamily="Space Mono, monospace"
                    letterSpacing="0.12em"
                  >
                    {label.toUpperCase()}
                  </text>
                )
              })}

              {clusterMode
                ? clusters.map((cl) => {
                    const dimmed = cl.items.every((p) => !filtered.find((f) => f.id === p.id))
                    if (cl.count === 0) return null
                    const isActive = cl.items.some((p) => p.id === activeId)
                    return (
                      <g
                        key={cl.city}
                        data-map-pin
                        className="cursor-pointer"
                        onClick={() => selectCluster(cl.city, cl.items)}
                        onMouseEnter={() => setHoverId(cl.items[0]?.id ?? null)}
                        onMouseLeave={() => setHoverId(null)}
                        opacity={dimmed ? 0.25 : 1}
                      >
                        {isActive && (
                          <circle
                            cx={cl.x}
                            cy={cl.y}
                            r={22}
                            fill="none"
                            stroke="rgba(91,146,255,0.4)"
                            className="projects-pin-pulse"
                          />
                        )}
                        <circle
                          cx={cl.x}
                          cy={cl.y}
                          r={12 + Math.min(cl.count, 8)}
                          fill="rgba(30,78,180,0.7)"
                          stroke="#5B92FF"
                          strokeWidth="1.5"
                        />
                        <text
                          x={cl.x}
                          y={cl.y + 3}
                          textAnchor="middle"
                          fill="#fff"
                          fontSize="9"
                          fontWeight="600"
                          fontFamily="Space Grotesk, sans-serif"
                        >
                          {cl.count}
                        </text>
                      </g>
                    )
                  })
                : filtered.map((project) => {
                    const isActive = activeId === project.id
                    const isSelected = selectedId === project.id
                    const meta = SERVICE_META[project.category]

                    return (
                      <g
                        key={project.id}
                        data-map-pin
                        className="cursor-pointer"
                        onClick={() => selectProject(project)}
                        onMouseEnter={() => setHoverId(project.id)}
                        onMouseLeave={() => setHoverId(null)}
                        opacity={filtered.includes(project) ? 1 : 0.2}
                      >
                        {isActive && (
                          <>
                            <circle
                              cx={project.px}
                              cy={project.py}
                              r={16}
                              fill="none"
                              stroke={meta.glow}
                              strokeWidth="1"
                              className="projects-pin-pulse"
                            />
                            <circle
                              cx={project.px}
                              cy={project.py}
                              r={22}
                              fill="none"
                              stroke="rgba(240,194,122,0.25)"
                              strokeWidth="0.5"
                            />
                          </>
                        )}
                        <circle
                          cx={project.px}
                          cy={project.py}
                          r={isSelected ? 7 : isActive ? 6 : 4}
                          fill={meta.color}
                          stroke={isSelected ? '#F0C27A' : project.image ? '#F0C27A' : '#fff'}
                          strokeWidth={isSelected || project.image ? 2 : 0.8}
                          filter={isSelected ? 'url(#pinGlowAdv)' : undefined}
                        />
                        {project.image && (
                          <circle
                            cx={project.px + 5}
                            cy={project.py - 5}
                            r={2.5}
                            fill="#F0C27A"
                            stroke="#fff"
                            strokeWidth="0.5"
                          />
                        )}
                        <text
                          x={project.px}
                          y={project.py - 12}
                          textAnchor="middle"
                          fill={isActive ? '#7FB0F0' : 'transparent'}
                          fontSize="6"
                          fontFamily="Space Mono, monospace"
                        >
                          {String(PROJECTS_WITH_POSITION.findIndex((p) => p.id === project.id) + 1).padStart(2, '0')}
                        </text>
                      </g>
                    )
                  })}
            </motion.g>
          </svg>

          <div className="absolute bottom-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] pt-2">
            <Mono className="text-[9px] text-fg-faint">
              {clusterMode ? 'Zoom in to expand clusters · ' : ''}
              Drag · Scroll zoom · Click pin
            </Mono>
          </div>
          </div>

          {selected?.image && (
            <ProjectImagePanel project={selected} revealKey={revealKey} />
          )}
        </div>

        {/* Details + list below map & image */}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(300px,0.9fr)]">
          <ProjectDetailCard
            project={selected}
            index={selectedIndex >= 0 ? selectedIndex : 0}
            revealKey={revealKey}
          />

          <div className="max-h-[320px] overflow-y-auto border border-[var(--line)] bg-ink/60 lg:max-h-none">
            <p className="sticky top-0 z-10 border-b border-[var(--line)] bg-ink-2 px-4 py-2 font-mono text-[9px] tracking-[0.16em] text-fg-faint uppercase">
              Project index
            </p>
            <ul>
              {filtered.map((p) => {
                const i = PROJECTS_WITH_POSITION.findIndex((x) => x.id === p.id)
                return (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => selectProject(p)}
                      className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-ink-2 ${
                        selectedId === p.id ? 'bg-gc-blue/15' : ''
                      }`}
                    >
                      <span
                        className="mt-1 h-2 w-2 shrink-0 rounded-full"
                        style={{ background: SERVICE_META[p.category].color }}
                      />
                      <span className="font-mono text-[10px] text-gc-blue-gl">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-white">{p.title}</span>
                        <span className="block truncate text-[11px] text-fg-faint">{p.location}</span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

function CITY_COORDS_PROJECT(city: ProjectCity, projects: ProjectWithPosition[]) {
  const p = projects.find((x) => x.city === city) ?? PROJECTS_WITH_POSITION.find((x) => x.city === city)
  return p ?? null
}

function MapToolBtn({
  children,
  onClick,
  active,
}: {
  children: React.ReactNode
  onClick: () => void
  active?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-sm border px-3 py-1.5 font-mono text-[9px] tracking-wide uppercase transition-colors ${
        active
          ? 'border-gc-blue-gl bg-gc-blue/30 text-white'
          : 'border-[var(--line)] text-fg-dim hover:border-gc-blue-gl/50 hover:text-white'
      }`}
    >
      {children}
    </button>
  )
}
