import Heading from '../atoms/Heading'
import Button from '../atoms/Button'
import Icon from '../atoms/Icon'
import balungaoHotspring from '../../assets/images/balungao-hotspring.jpg'
import './CTASection.css'

/**
 * CTASection (organism)
 *
 * Composed of: Heading + Button + Icon (atoms).
 *
 * Usage context: once per page, as the final full-width moment before
 * the Footer \u2014 a single, clear next step after everything the visitor
 * has just read. Reuses the Balungao photo as a quiet background rather
 * than introducing a fourth, unrelated image.
 *
 * Responsive logic: content is centered and single-column at every
 * width; only the two buttons switch from stacked (mobile) to
 * side-by-side (\u2265 480px) via flex-wrap, so nothing needs a dedicated
 * breakpoint here beyond the shared .section padding.
 */
export default function CTASection() {
  return (
    <section className="cta">
      <img className="cta__image" src={balungaoHotspring} alt="" role="presentation" loading="lazy" />
      <div className="cta__scrim" aria-hidden="true" />
      <div className="container cta__content">
        <p className="eyebrow eyebrow--on-dark">Start Planning</p>
        <Heading level={2} className="cta__title">
          Your Pangasinan itinerary starts with one island
        </Heading>
        <p className="cta__subtitle">
          Three landmarks, three towns, one coastline \u2014 close enough to
          cover in a single long weekend.
        </p>
        <div className="cta__actions">
          <Button href="#heritage" variant="primary" size="lg" icon={<Icon name="arrow-right" />}>
            View Heritage Sites
          </Button>
          <Button href="#visit" variant="secondary" size="lg">
            Get Travel Tips
          </Button>
        </div>
      </div>
    </section>
  )
}
