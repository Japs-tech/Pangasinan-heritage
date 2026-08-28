import Heading from '../atoms/Heading'
import Button from '../atoms/Button'
import Icon from '../atoms/Icon'
import hundredIslands from '../../assets/images/hundred-islands.webp'
import './HeroSection.css'

/**
 * HeroSection (organism)
 *
 * Composed of: Heading + Button + Icon (atoms).
 *
 * Usage context: once per page, the first thing a visitor sees. Uses the
 * Hundred Islands photograph full-bleed as the "thesis" image \u2014 the most
 * characteristic view in the province \u2014 rather than an illustrated
 * banner, so the very first thing a visitor sees is the real place.
 *
 * Responsive logic: the background photo and its dark gradient scale
 * with the viewport via `object-fit: cover`, so no separate mobile crop
 * is needed. Heading size is fluid (`clamp()` in Heading.css) rather than
 * breakpoint-based, so it never wraps awkwardly at in-between widths.
 */
export default function HeroSection() {
  return (
    <section id="top" className="hero">
      <img
        className="hero__image"
        src={hundredIslands}
        alt=""
        role="presentation"
        loading="eager"
        fetchPriority="high"
      />
      <div className="hero__scrim" aria-hidden="true" />

      <div className="container hero__content">
        <p className="eyebrow eyebrow--on-dark">Pangasinan, Philippines</p>
        <Heading level={1} className="hero__title">
          Discover <em>Pangasinan</em>
        </Heading>
        <p className="hero__subtitle">
          A digital showcase of the coastline, landmarks, and living culture
          that shape a province built around Lingayen Gulf \u2014 from a
          century-old lighthouse to a hundred limestone islands.
        </p>
        <div className="hero__actions">
          <Button href="#heritage" variant="primary" size="lg" icon={<Icon name="arrow-right" />}>
            Explore Heritage Sites
          </Button>
          <Button href="#culture" variant="secondary" size="lg">
            Cultural Awareness
          </Button>
        </div>

        <dl className="hero__stats">
          <div>
            <dt>120+</dt>
            <dd>islands &amp; islets</dd>
          </div>
          <div>
            <dt>1905</dt>
            <dd>lighthouse built</dd>
          </div>
          <div>
            <dt>3</dt>
            <dd>coastal towns featured</dd>
          </div>
        </dl>
      </div>

      <a href="#about" className="hero__scroll-cue" aria-label="Scroll to About Pangasinan">
        <span />
      </a>

      <div className="ridge-divider" aria-hidden="true">
        <svg viewBox="0 0 1200 64" preserveAspectRatio="none">
          <path
            d="M0,64 L0,40 Q60,8 120,30 T240,26 Q300,4 360,28 T480,20 Q540,2 600,24 T720,18 Q780,0 840,22 T960,26 Q1020,6 1080,28 T1200,24 L1200,64 Z"
            fill="var(--color-sand-light)"
          />
        </svg>
      </div>
    </section>
  )
}
