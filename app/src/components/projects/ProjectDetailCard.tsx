import { motion, AnimatePresence } from 'framer-motion'
import { PROJECTS_WITH_POSITION, SERVICE_META, type ProjectWithPosition } from '../../data/projects'
import { Mono } from '../ui/Mono'

type ProjectDetailCardProps = {
  project: ProjectWithPosition | null
  index: number
  revealKey?: number
}

export function ProjectDetailCard({ project, index, revealKey = 0 }: ProjectDetailCardProps) {
  return (
    <AnimatePresence mode="wait">
      {project ? (
        <motion.article
          key={`${project.id}-${revealKey}`}
          className="project-detail-card border border-[var(--line-2)] bg-ink-2/80 p-6 md:p-8"
          initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <Mono className="text-gc-blue-gl">
            Project {String(index + 1).padStart(2, '0')} · {PROJECTS_WITH_POSITION.length} total
          </Mono>
          <h2 className="mt-4 text-2xl font-semibold tracking-[-0.02em] text-white md:text-3xl">
            {project.title}
          </h2>
          <p className="mt-3 flex items-center gap-2 text-blueprint">
            <span className="text-gc-blue-gl">◈</span>
            {project.location}
          </p>
          <span
            className="mt-4 inline-flex items-center gap-2 rounded-sm border px-2.5 py-1 font-mono text-[9px] tracking-wide uppercase"
            style={{
              borderColor: `${SERVICE_META[project.category].color}55`,
              color: SERVICE_META[project.category].color,
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: SERVICE_META[project.category].color }}
            />
            {SERVICE_META[project.category].label}
          </span>
          <p className="mt-5 border-t border-[var(--line)] pt-5 text-[15px] leading-relaxed text-fg-dim">
            {project.service}
          </p>
          {project.highlights && project.highlights.length > 0 && (
            <ul className="mt-4 space-y-2 border-l border-gc-blue-gl/40 pl-4">
              {project.highlights.map((h) => (
                <li key={h} className="text-[13px] leading-snug text-fg-dim">
                  {h}
                </li>
              ))}
            </ul>
          )}
        </motion.article>
      ) : (
        <motion.div
          key="empty"
          className="flex min-h-[180px] flex-col items-center justify-center border border-dashed border-[var(--line)] p-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <Mono className="text-fg-faint">Select a pin on the map</Mono>
          <p className="mt-3 max-w-xs text-sm text-fg-dim">
            Explore {PROJECTS_WITH_POSITION.length} projects across the Kingdom
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
