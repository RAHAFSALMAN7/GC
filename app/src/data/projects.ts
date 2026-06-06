import { projectLngLat, spreadAtCity } from '../lib/mapGeo'

export type ProjectCity =
  | 'ras-al-khair'
  | 'dammam'
  | 'jubail'
  | 'khobar'
  | 'hafer-al-batin'
  | 'riyadh'
  | 'jeddah'
  | 'mansoura'

export type ServiceCategory = 'full' | 'supervision' | 'design' | 'review'

export function getServiceCategory(service: string): ServiceCategory {
  if (service.includes('Complete Design & Project Management')) return 'full'
  if (service.includes('Design Review')) return 'review'
  if (service === 'Design') return 'design'
  return 'supervision'
}

export const SERVICE_META: Record<
  ServiceCategory,
  { label: string; color: string; glow: string }
> = {
  full: { label: 'Design & PM', color: '#5B92FF', glow: 'rgba(91,146,255,0.5)' },
  supervision: { label: 'Design & Supervision', color: '#7FB0F0', glow: 'rgba(127,176,240,0.45)' },
  design: { label: 'Design', color: '#F0C27A', glow: 'rgba(240,194,122,0.5)' },
  review: { label: 'Design Review', color: '#E68B3E', glow: 'rgba(230,139,62,0.5)' },
}

export type Project = {
  id: string
  title: string
  location: string
  service: string
  city: ProjectCity
  category: ServiceCategory
  image?: string
  imageAlt?: string
  highlights?: string[]
}

/** WGS84 city anchors — Gulf Consult project regions */
export const CITY_GEO: Record<ProjectCity, { lat: number; lng: number }> = {
  'ras-al-khair': { lat: 27.499, lng: 49.147 },
  jubail: { lat: 27.017, lng: 49.658 },
  dammam: { lat: 26.421, lng: 50.089 },
  khobar: { lat: 26.279, lng: 50.208 },
  mansoura: { lat: 26.392, lng: 50.048 },
  'hafer-al-batin': { lat: 28.433, lng: 45.964 },
  riyadh: { lat: 24.714, lng: 46.675 },
  jeddah: { lat: 21.486, lng: 39.193 },
}

function buildMapPosition(city: ProjectCity, indexInCity: number) {
  const base = CITY_GEO[city]
  const spread = spreadAtCity(base.lat, base.lng, indexInCity)
  return projectLngLat(spread.lng, spread.lat)
}

const rawProjects: Omit<Project, 'category'>[] = [
  {
    id: 'land-rig',
    title: 'Land Rig',
    location: 'Ras Al Khair',
    service: 'Complete Design & Project Management',
    city: 'ras-al-khair',
    image: '/projects/land-rig.png',
    imageAlt: 'Land Rig — Ras Al Khair, architectural visualization at dusk',
  },
  {
    id: 'teda',
    title: 'TEDA',
    location: '3rd Industrial City, Dammam',
    service: 'Complete Design & Project Management',
    city: 'dammam',
  },
  {
    id: 'aasia-allied',
    title: 'Aasia Allied Factories',
    location: 'Royal Commission, Jubail',
    service: 'Complete Design & Project Management',
    city: 'jubail',
  },
  {
    id: 'al-jomiah-pepsi',
    title: 'Al-Jomiah Bottling Plants (Pepsi)',
    location: 'Hafer Al-Batin, KSA',
    service: 'Complete Design & Project Management',
    city: 'hafer-al-batin',
  },
  {
    id: 'mmgp',
    title: 'MMGP',
    location: 'Mansoura & Massarah',
    service: 'Complete Design & Project Management',
    city: 'mansoura',
  },
  {
    id: 'stc-warehouse',
    title: 'STC Warehouse Project',
    location: 'Industrial Area, Riyadh, KSA',
    service: 'Complete Design & Project Management',
    city: 'riyadh',
  },
  {
    id: 'street-parking',
    title: 'Street Parking Project',
    location: 'Al Khobar North & Dammam, KSA',
    service: 'Complete Design & Project Management',
    city: 'khobar',
  },
  {
    id: 'petrogistix-rtp',
    title: 'Petrogistix RTP Manufacturing Facility',
    location: '3rd Industrial Area, Dammam, KSA',
    service: 'Complete Design & Project Management',
    city: 'dammam',
  },
  {
    id: 'mhps-complex',
    title: 'MHPS GT Shop, Hot Parts, Petrogistix & STC Warehouse',
    location: '2nd Industrial City, Dammam',
    service: 'Complete Design & Project Management',
    city: 'dammam',
  },
  {
    id: 'isuzu',
    title: 'Isuzu Motors Saudi Arabia',
    location: '2nd Industrial City, Dammam',
    service: 'Complete Design & Project Management',
    city: 'dammam',
  },
  {
    id: 'rexam',
    title: 'Rexam Ball — United Arab Can Factory',
    location: '2nd Industrial City, Dammam',
    service: 'Complete Design & Supervision',
    city: 'dammam',
  },
  {
    id: '3m',
    title: '3M Saudi Arabia Technology & Manufacturing',
    location: '3rd Industrial City, Dammam',
    service: 'Design Review & Supervision',
    city: 'dammam',
  },
  {
    id: 'jenan-danabay',
    title: 'Jenan Danabay Resorts',
    location: 'Al Khobar',
    service: 'Design & Supervision',
    city: 'khobar',
    highlights: [
      'Peninsula Infrastructure Project (Design & Supervision)',
      'Five Bridges at Dana Bay Resort, 2C Area (Design & Supervision)',
    ],
  },
  {
    id: 'ebara',
    title: 'Ebara Pumps Saudi Arabia',
    location: '2nd Industrial City, Dammam',
    service: 'Design & Project Management',
    city: 'dammam',
  },
  {
    id: 'abc-khalidiya',
    title: 'ABC Khalidiya Complex',
    location: 'Dammam',
    service: 'Design & Supervision',
    city: 'dammam',
  },
  {
    id: 'al-jomiah-supervision',
    title: 'Al Jomiah Bottling Plants',
    location: 'KSA',
    service: 'Design & Supervision',
    city: 'hafer-al-batin',
  },
  {
    id: 'zamil-alpla',
    title: 'Zamil Alpla Plastic Middle East Ltd',
    location: 'Jeddah',
    service: 'Design & Supervision',
    city: 'jeddah',
  },
  {
    id: 'panda',
    title: 'Panda Superstores Doha',
    location: 'Rakkah, Dammam Area',
    service: 'Design & Supervision',
    city: 'dammam',
  },
  {
    id: 'holiday-inn',
    title: 'Holiday Inn',
    location: 'Half Moon Beach, Al Khobar',
    service: 'Complete Design & Project Management',
    city: 'khobar',
  },
  {
    id: 'park-inn',
    title: 'Park Inn Hotel',
    location: 'Al Khobar',
    service: 'Complete Design & Construction Supervision',
    city: 'khobar',
  },
  {
    id: 'mitsubishi-hitachi',
    title: 'Mitsubishi Hitachi Power System',
    location: 'Dammam',
    service: 'Design & Supervision',
    city: 'dammam',
  },
  {
    id: 'zamil-mosque',
    title: 'Zamil Mosque Bandariyah',
    location: 'Al Khobar',
    service: 'Design',
    city: 'khobar',
  },
  {
    id: 'al-nakeel',
    title: 'Al Nakeel Resorts',
    location: 'Riyadh',
    service: 'Design',
    city: 'riyadh',
  },
  {
    id: 'haji-hussein',
    title: 'Haji Hussein Alireza Showroom',
    location: 'Jubail & Al Khobar',
    service: 'Design & Supervision',
    city: 'jubail',
  },
]

export const PROJECTS: Project[] = rawProjects.map((p) => ({
  ...p,
  category: getServiceCategory(p.service),
}))

export type ProjectWithPosition = Project & {
  position: { x: number; y: number }
  px: number
  py: number
}

/** Pre-compute map positions once (spread pins per city) */
export const PROJECTS_WITH_POSITION: ProjectWithPosition[] = (() => {
  const cityCount: Partial<Record<ProjectCity, number>> = {}
  return PROJECTS.map((p) => {
    const idx = cityCount[p.city] ?? 0
    cityCount[p.city] = idx + 1
    const position = buildMapPosition(p.city, idx)
    return {
      ...p,
      position,
      px: position.x,
      py: position.y,
    }
  })
})()

export function getCityClusters(projects: ProjectWithPosition[]) {
  const map = new Map<ProjectCity, ProjectWithPosition[]>()
  for (const p of projects) {
    const list = map.get(p.city) ?? []
    list.push(p)
    map.set(p.city, list)
  }
  return [...map.entries()].map(([city, items]) => ({
    city,
    items,
    count: items.length,
    x: items.reduce((s, p) => s + p.px, 0) / items.length,
    y: items.reduce((s, p) => s + p.py, 0) / items.length,
  }))
}

export const CITY_LABELS: { city: ProjectCity; label: string }[] = [
  { city: 'ras-al-khair', label: 'Ras Al Khair' },
  { city: 'jubail', label: 'Jubail' },
  { city: 'dammam', label: 'Dammam' },
  { city: 'khobar', label: 'Al Khobar' },
  { city: 'hafer-al-batin', label: 'Hafer Al-Batin' },
  { city: 'riyadh', label: 'Riyadh' },
  { city: 'jeddah', label: 'Jeddah' },
]
