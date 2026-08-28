import Heading from '../atoms/Heading'
import TouristCard from '../molecules/TouristCard'
import { travelTips } from '../../data/travelTips'
import './TouristSection.css'

/**
 * TouristSection (organism)
 *
 * Composed of: Heading (atom) + TouristCard (molecule).
 *
 * Usage context: once per page, positioned right before the closing
 * CTA \u2014 by the time a visitor reaches it, they\u2019ve already seen the
 * landmarks and culture, so this section answers "okay, how do I
 * actually go" with practical trip logistics.
 *
 * Responsive logic: 1 column on mobile, 2 from 640px, 4 from 1024px \u2014
 * a denser breakpoint than the Heritage Grid, since each TouristCard
 * is a short reference block rather than a photo-led preview.
 */
export default function TouristSection() {
  return (
    <section id="visit" className="section tourist">
      <div className="container">
        <div className="section-head section-head--center">
          <p className="eyebrow">Plan Your Visit</p>
          <Heading level={2} as="h2" className="tourist__title">
            Everything you need before you go
          </Heading>
        </div>

        <div className="tourist__grid">
          {travelTips.map((tip) => (
            <TouristCard key={tip.id} icon={tip.icon} title={tip.title} detail={tip.detail} />
          ))}
        </div>
      </div>
    </section>
  )
}
