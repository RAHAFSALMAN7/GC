import { silPct } from '../../lib/towerGeometry'
import { ImagePlaceholder } from '../ui/ImagePlaceholder'

/** Tower photo clipped to silhouette — positioned to match SVG viewBox 0 0 1000 1000 */
export function TowerPhoto() {
  return (
    <div
      className="pointer-events-none absolute z-[2]"
      style={{
        left: '35%',
        top: '35%',
        width: '24%',
        height: '53.2%',
        clipPath: `polygon(${silPct})`,
        WebkitClipPath: `polygon(${silPct})`,
      }}
    >
      <ImagePlaceholder
        placeholder="Drop completed tower photo"
        className="min-h-full"
        src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80"
        alt="Completed tower — Marsa Tower representative flagship"
      />
    </div>
  )
}
