import {
  EP_BORDER_LNG_LAT,
  KSA_BORDER_LNG_LAT,
  MAP_H,
  MAP_W,
  pathFromLngLat,
  projectLngLat,
} from '../lib/mapGeo'

export { MAP_H, MAP_W }

export const KSA_PATH = pathFromLngLat(KSA_BORDER_LNG_LAT)
export const EASTERN_PROVINCE_PATH = pathFromLngLat(EP_BORDER_LNG_LAT)

const hqPt = projectLngLat(50.208, 26.279)
export const HQ = { px: hqPt.x, py: hqPt.y, label: 'Al Khobar · HQ' }

const epFocus = projectLngLat(50.05, 26.15)

export const VIEW_PRESETS = {
  kingdom: { scale: 1, panX: 4, panY: 6 },
  eastern: {
    scale: 2.12,
    panX: MAP_W / 2 - epFocus.x * 2.12,
    panY: MAP_H / 2 - epFocus.y * 2.12,
  },
} as const

export const ZOOM_MIN = 0.85
export const ZOOM_MAX = 3.8
export const CLUSTER_ZOOM_THRESHOLD = 1.55
