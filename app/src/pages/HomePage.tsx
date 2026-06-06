import { useRef } from 'react'
import { useOutletContext } from 'react-router-dom'
import { CinemaSection } from '../components/home/CinemaSection'
import { CompanyFilmSection } from '../components/home/CompanyFilmSection'
import { ContactSignalSection } from '../components/home/ContactSignalSection'
import { CtaBand } from '../components/home/CtaBand'
import { HeroSection } from '../components/home/HeroSection'
import { ProofSection } from '../components/home/ProofSection'

type LayoutContext = {
  navRef: React.RefObject<HTMLElement | null>
}

export function HomePage() {
  const cinemaRef = useRef<HTMLElement>(null)
  const { navRef } = useOutletContext<LayoutContext>()

  return (
    <main>
      <HeroSection />
      <ContactSignalSection />
      <CinemaSection cinemaRef={cinemaRef} navRef={navRef} />
      <ProofSection />
      <CompanyFilmSection />
      <CtaBand />
    </main>
  )
}
