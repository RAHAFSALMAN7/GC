import { PageShell } from '../components/layout/PageShell'
import { ProjectsMap } from '../components/projects/ProjectsMap'
import { PROJECTS_WITH_POSITION } from '../data/projects'

export function ProjectsPage() {
  return (
    <main>
      <PageShell
        eyebrow="Our Projects"
        title={
          <>
            One story, <span className="font-serif italic text-blueprint">mapped</span>{' '}
            across the Kingdom
          </>
        }
        lede={`${PROJECTS_WITH_POSITION.length} engineering landmarks — from Ras Al Khair to Jeddah. Select a pin to explore scope and location.`}
      >
        <ProjectsMap />
      </PageShell>
    </main>
  )
}
