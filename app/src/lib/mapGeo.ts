/** Geographic map engine — WGS84 lng/lat → SVG viewBox (Natural Earth SAU outline) */

export const MAP_W = 400
export const MAP_H = 500

export const MAP_BOUNDS = {
  lngMin: 34.2,
  lngMax: 56.4,
  latMin: 16.0,
  latMax: 32.4,
} as const

/** Saudi Arabia border [lng, lat] — world.geo.json / Natural Earth */
export const KSA_BORDER_LNG_LAT: [number, number][] = [
  [42.779332, 16.347891],
  [42.649573, 16.774635],
  [42.347989, 17.075806],
  [42.270888, 17.474722],
  [41.754382, 17.833046],
  [41.221391, 18.6716],
  [40.939341, 19.486485],
  [40.247652, 20.174635],
  [39.801685, 20.338862],
  [39.139399, 21.291905],
  [39.023696, 21.986875],
  [39.066329, 22.579656],
  [38.492772, 23.688451],
  [38.02386, 24.078686],
  [37.483635, 24.285495],
  [37.154818, 24.858483],
  [37.209491, 25.084542],
  [36.931627, 25.602959],
  [36.639604, 25.826228],
  [36.249137, 26.570136],
  [35.640182, 27.37652],
  [35.130187, 28.063352],
  [34.632336, 28.058546],
  [34.787779, 28.607427],
  [34.83222, 28.957483],
  [34.956037, 29.356555],
  [36.068941, 29.197495],
  [36.501214, 29.505254],
  [36.740528, 29.865283],
  [37.503582, 30.003776],
  [37.66812, 30.338665],
  [37.998849, 30.5085],
  [37.002166, 31.508413],
  [39.004886, 32.010217],
  [39.195468, 32.161009],
  [40.399994, 31.889992],
  [41.889981, 31.190009],
  [44.709499, 29.178891],
  [46.568713, 29.099025],
  [47.459822, 29.002519],
  [47.708851, 28.526063],
  [48.416094, 28.552004],
  [48.807595, 27.689628],
  [49.299554, 27.461218],
  [49.470914, 27.109999],
  [50.152422, 26.689663],
  [50.212935, 26.277027],
  [50.113303, 25.943972],
  [50.239859, 25.60805],
  [50.527387, 25.327808],
  [50.660557, 24.999896],
  [50.810108, 24.754743],
  [51.112415, 24.556331],
  [51.389608, 24.627386],
  [51.579519, 24.245497],
  [51.617708, 24.014219],
  [52.000733, 23.001154],
  [55.006803, 22.496948],
  [55.208341, 22.70833],
  [55.666659, 22.000001],
  [54.999982, 19.999994],
  [52.00001, 19.000003],
  [49.116672, 18.616668],
  [48.183344, 18.166669],
  [47.466695, 17.116682],
  [47.000005, 16.949999],
  [46.749994, 17.283338],
  [46.366659, 17.233315],
  [45.399999, 17.333335],
  [45.216651, 17.433329],
  [44.062613, 17.410359],
  [43.791519, 17.319977],
  [43.380794, 17.579987],
  [43.115798, 17.08844],
  [43.218375, 16.66689],
  [42.779332, 16.347891],
]

/** Eastern Province / Gulf industrial corridor — coast + inland west edge */
export const EP_BORDER_LNG_LAT: [number, number][] = [
  [46.568713, 29.099025],
  [47.459822, 29.002519],
  [47.708851, 28.526063],
  [48.416094, 28.552004],
  [48.807595, 27.689628],
  [49.299554, 27.461218],
  [49.470914, 27.109999],
  [50.152422, 26.689663],
  [50.212935, 26.277027],
  [50.113303, 25.943972],
  [50.239859, 25.60805],
  [50.527387, 25.327808],
  [50.660557, 24.999896],
  [50.810108, 24.754743],
  [51.112415, 24.556331],
  [51.389608, 24.627386],
  [51.579519, 24.245497],
  [51.617708, 24.014219],
  [52.000733, 23.001154],
  [55.006803, 22.496948],
  [55.208341, 22.70833],
  [55.666659, 22.000001],
  [54.999982, 19.999994],
  [52.00001, 19.000003],
  [49.116672, 18.616668],
  [48.183344, 18.166669],
  [47.466695, 17.116682],
  [47.000005, 16.949999],
  [46.55, 19.2],
  [46.35, 22.5],
  [46.42, 26.0],
  [46.568713, 29.099025],
]

export type MapPoint = { x: number; y: number }

export function projectLngLat(lng: number, lat: number): MapPoint {
  const { lngMin, lngMax, latMin, latMax } = MAP_BOUNDS
  const x = ((lng - lngMin) / (lngMax - lngMin)) * MAP_W
  const y = ((latMax - lat) / (latMax - latMin)) * MAP_H
  return { x, y }
}

export function pathFromLngLat(coords: [number, number][]): string {
  if (coords.length === 0) return ''
  const [firstLng, firstLat] = coords[0]!
  const first = projectLngLat(firstLng, firstLat)
  const rest = coords
    .slice(1)
    .map(([lng, lat]) => {
      const { x, y } = projectLngLat(lng, lat)
      return `L ${x.toFixed(2)} ${y.toFixed(2)}`
    })
    .join(' ')
  return `M ${first.x.toFixed(2)} ${first.y.toFixed(2)} ${rest} Z`
}

/** Offset stacked pins (~0.7–2.5 km) without leaving the city cluster */
export function spreadAtCity(lat: number, lng: number, index: number): { lat: number; lng: number } {
  if (index === 0) return { lat, lng }
  const angle = (index + 1) * 2.15
  const rKm = 0.65 * (index + 1)
  const rLat = (rKm / 111) * Math.sin(angle)
  const rLng = (rKm / (111 * Math.cos((lat * Math.PI) / 180))) * Math.cos(angle)
  return { lat: lat + rLat, lng: lng + rLng }
}

export type GeoGridLine =
  | { kind: 'meridian'; x1: number; y1: number; x2: number; y2: number; label: string }
  | { kind: 'parallel'; x1: number; y1: number; x2: number; y2: number; label: string }

export function buildGeoGrid(): GeoGridLine[] {
  const lines: GeoGridLine[] = []
  const { lngMin, lngMax, latMin, latMax } = MAP_BOUNDS

  for (let lng = 36; lng <= 56; lng += 4) {
    const top = projectLngLat(lng, latMax)
    const bot = projectLngLat(lng, latMin)
    lines.push({
      kind: 'meridian',
      x1: top.x,
      y1: top.y,
      x2: bot.x,
      y2: bot.y,
      label: `${lng}°E`,
    })
  }

  for (let lat = 18; lat <= 32; lat += 4) {
    const left = projectLngLat(lngMin, lat)
    const right = projectLngLat(lngMax, lat)
    lines.push({
      kind: 'parallel',
      x1: left.x,
      y1: left.y,
      x2: right.x,
      y2: right.y,
      label: `${lat}°N`,
    })
  }

  return lines
}

export const SEA_LABELS = [
  { text: 'Arabian Gulf', lng: 51.2, lat: 27.2, rotate: -8 },
  { text: 'Red Sea', lng: 37.2, lat: 23.8, rotate: -72 },
] as const
