import { useRef } from 'react'
import { Outlet } from 'react-router-dom'
import { Footer } from '../components/home/Footer'
import { Nav } from '../components/nav/Nav'
import { GlowingCursor } from '../components/ui/GlowingCursor'

export function RootLayout() {
  const navRef = useRef<HTMLElement>(null)

  return (
    <>
      <GlowingCursor />
      <Nav navRef={navRef} />
      <Outlet context={{ navRef }} />
      <Footer />
    </>
  )
}
