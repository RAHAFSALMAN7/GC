export const MAIN_NAV = [
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Our Projects', path: '/projects' },
  { label: 'Clients', path: '/clients' },
  { label: 'Q/A', path: '/qa' },
  { label: 'Media', path: '/media' },
  { label: 'Career', path: '/career' },
  { label: 'Contact us', path: '/contact' },
] as const

export type NavPath = (typeof MAIN_NAV)[number]['path']
