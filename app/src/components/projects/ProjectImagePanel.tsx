import { AnimatePresence, motion } from 'framer-motion'
import type { ProjectWithPosition } from '../../data/projects'
import { Mono } from '../ui/Mono'

type ProjectImagePanelProps = {
  project: ProjectWithPosition
  revealKey: number
}

export function ProjectImagePanel({ project, revealKey }: ProjectImagePanelProps) {
  if (!project.image) return null

  return (
    <AnimatePresence mode="wait">
      <motion.aside
        key={`${project.id}-${revealKey}`}
        className="project-image-panel flex flex-col overflow-hidden border border-[rgba(240,194,122,0.35)] bg-ink-2/60"
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 16 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        aria-label={`${project.title} visual`}
      >
        <span className="project-spotlight-corner project-spotlight-corner--tl" aria-hidden />
        <span className="project-spotlight-corner project-spotlight-corner--tr" aria-hidden />

        <div className="relative flex-1 overflow-hidden">
          <motion.div
            className="project-spotlight-scan pointer-events-none absolute inset-x-0 top-0 z-[2] h-[2px]"
            initial={{ top: '0%' }}
            animate={{ top: '100%' }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
            aria-hidden
          />

          <motion.div
            className="relative aspect-[4/3] w-full min-h-[200px] overflow-hidden md:aspect-auto md:min-h-[280px] md:flex-1"
            initial={{ clipPath: 'inset(0 100% 0 0)' }}
            animate={{ clipPath: 'inset(0 0% 0 0)' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.img
              src={project.image}
              alt={project.imageAlt ?? project.title}
              className="h-full w-full object-cover"
              initial={{ scale: 1.08, filter: 'blur(6px)' }}
              animate={{ scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-2 via-ink-2/20 to-transparent"
              aria-hidden
            />
          </motion.div>

          <motion.div
            className="absolute bottom-0 left-0 right-0 z-[1] border-t border-[var(--line)] bg-ink-2/90 p-4 backdrop-blur-sm"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.45 }}
          >
            <Mono className="text-gold">Project visual</Mono>
            <h3 className="mt-1 text-xl font-semibold tracking-[-0.02em] text-white">
              {project.title}
            </h3>
            <p className="mt-0.5 text-sm text-blueprint">{project.location}</p>
          </motion.div>
        </div>

        <span className="project-spotlight-corner project-spotlight-corner--bl" aria-hidden />
        <span className="project-spotlight-corner project-spotlight-corner--br" aria-hidden />
      </motion.aside>
    </AnimatePresence>
  )
}
