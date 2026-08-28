import Image from '../atoms/Image'
import Heading from '../atoms/Heading'
import Icon from '../atoms/Icon'
import Button from '../atoms/Button'
import './HeritageCard.css'

/**
 * HeritageCard (molecule)
 *
 * Composed of: Image + Heading + Icon + Button (atoms).
 *
 * Usage context: displayed exclusively inside the Heritage Grid
 * (HeritageSection organism), one per heritage site. It is the site's
 * single reusable "preview" unit — every new landmark added to
 * data/heritageSites.js renders through this same card, so the grid
 * never needs bespoke markup per site.
 *
 * Responsive logic: the card is a CSS Grid item that spans one column on
 * mobile (< 640px), stacking full-width; two columns on tablet (\u2265 640px);
 * and three on desktop (\u2265 1024px), set by the parent Heritage Grid. The
 * card itself only manages its *internal* layout, so it never assumes a
 * specific column width \u2014 image ratio is fixed (4:3) and text reflows
 * beneath it at any card width.
 */
export default function HeritageCard({ site, onExplore }) {
  return (
    <article className="heritage-card">
      <Image
        src={site.image}
        alt={site.alt}
        ratio="4 / 3"
        className="heritage-card__image"
      />
      <div className="heritage-card__body">
        <span className="heritage-card__location">
          <Icon name="map-pin" size={14} />
          {site.town}
        </span>
        <Heading level={3} look="h4" className="heritage-card__title">
          {site.name}
        </Heading>
        <p className="heritage-card__tagline">{site.tagline}</p>
        <ul className="heritage-card__tags" aria-label={`Things to do at ${site.name}`}>
          {site.highlights.slice(0, 3).map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onExplore?.(site)}
          icon={<Icon name="arrow-right" size={16} />}
        >
          Explore {site.name.split(' ')[0]}
        </Button>
      </div>
    </article>
  )
}
