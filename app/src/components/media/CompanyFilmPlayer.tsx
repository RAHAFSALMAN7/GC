import { motion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { COMPANY_FILM_SRC } from '../../data/companyStory'

type CompanyFilmPlayerProps = {
  className?: string
  compact?: boolean
}

export function CompanyFilmPlayer({ className = '', compact = false }: CompanyFilmPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [ready, setReady] = useState(false)

  const toggle = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      void v.play()
      setPlaying(true)
    } else {
      v.pause()
      setPlaying(false)
    }
  }, [])

  useEffect(() => {
    const v = videoRef.current
    const wrap = wrapRef.current
    if (!v || !wrap) return

    const onTime = () => {
      if (v.duration) setProgress((v.currentTime / v.duration) * 100)
    }
    const onEnd = () => setPlaying(false)
    const onLoaded = () => setReady(true)

    v.addEventListener('timeupdate', onTime)
    v.addEventListener('ended', onEnd)
    v.addEventListener('loadedmetadata', onLoaded)

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && !v.paused) {
          v.pause()
          setPlaying(false)
        }
      },
      { threshold: 0.2 },
    )
    io.observe(wrap)

    return () => {
      v.removeEventListener('timeupdate', onTime)
      v.removeEventListener('ended', onEnd)
      v.removeEventListener('loadedmetadata', onLoaded)
      io.disconnect()
    }
  }, [])

  return (
    <div
      ref={wrapRef}
      className={`film-player group relative overflow-hidden ${className}`}
    >
      <div className="film-frame-corner film-frame-corner--tl" aria-hidden />
      <div className="film-frame-corner film-frame-corner--tr" aria-hidden />
      <div className="film-frame-corner film-frame-corner--bl" aria-hidden />
      <div className="film-frame-corner film-frame-corner--br" aria-hidden />

      <video
        ref={videoRef}
        className={`relative z-[1] h-full w-full bg-ink object-cover ${compact ? '' : 'min-h-[240px]'}`}
        src={COMPANY_FILM_SRC}
        preload="metadata"
        playsInline
        onClick={toggle}
        aria-label="Gulf Consult company presentation video"
      />

      <div
        className="film-player-grid pointer-events-none absolute inset-0 z-[2] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden
      />

      {!playing && (
        <motion.button
          type="button"
          className="absolute inset-0 z-[4] flex flex-col items-center justify-center gap-4 bg-[rgba(6,9,18,0.45)] backdrop-blur-[2px] transition-colors hover:bg-[rgba(6,9,18,0.55)]"
          onClick={toggle}
          initial={{ opacity: 1 }}
          whileHover={{ backgroundColor: 'rgba(6,9,18,0.5)' }}
          aria-label="Play company film"
        >
          <span className="film-play-ring flex h-[72px] w-[72px] items-center justify-center rounded-full border border-gc-blue-gl/60 bg-gc-blue/30">
            <span className="ml-1 h-0 w-0 border-y-[10px] border-l-[16px] border-y-transparent border-l-white" />
          </span>
          <span className="font-mono text-[10px] tracking-[0.2em] text-blueprint uppercase">
            {ready ? 'Play company film' : 'Loading film…'}
          </span>
        </motion.button>
      )}

      {playing && (
        <button
          type="button"
          className="absolute inset-0 z-[3] cursor-pointer"
          onClick={toggle}
          aria-label="Pause video"
        />
      )}

      <div className="absolute bottom-0 left-0 right-0 z-[5] flex items-center gap-3 bg-gradient-to-t from-ink/90 to-transparent px-4 py-3">
        <button
          type="button"
          onClick={toggle}
          className="font-mono text-[9px] tracking-widest text-fg-dim uppercase hover:text-white"
        >
          {playing ? 'Pause' : 'Play'}
        </button>
        <div className="relative h-0.5 flex-1 overflow-hidden rounded-full bg-[var(--line)]">
          <motion.div
            className="absolute inset-y-0 left-0 bg-gc-blue-gl"
            style={{ width: `${progress}%` }}
            layout
          />
        </div>
        <span className="font-mono text-[9px] text-fg-faint">Est. 1980</span>
      </div>
    </div>
  )
}
