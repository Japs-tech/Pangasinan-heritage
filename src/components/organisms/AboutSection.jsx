import Heading from '../atoms/Heading'
import Icon from '../atoms/Icon'
import './AboutSection.css'

const PILLARS = [
  {
    icon: 'wave',
    title: 'A Gulf-Shaped Coastline',
    text: 'Pangasinan wraps around Lingayen Gulf on the west coast of Luzon, giving nearly every town in this showcase direct access to the sea.',
  },
  {
    icon: 'sparkle',
    title: 'Layers of History',
    text: 'From a Spanish-era lighthouse to fishing villages older than the province itself, its landmarks span centuries rather than a single era.',
  },
  {
    icon: 'leaf',
    title: 'Living, Not Preserved-in-Glass',
    text: 'These are not museum pieces \u2014 boats still launch from Lucap Wharf and the lighthouse still runs, which is exactly why they\u2019re worth visiting in person.',
  },
]

/**
 * AboutSection (organism)
 *
 * Composed of: Heading + Icon (atoms).
 *
 * Usage context: once per page, directly beneath the hero. Gives a
 * visitor unfamiliar with Pangasinan enough orientation \u2014 where it is,
 * why its landmarks look the way they do \u2014 before the Heritage Grid
 * asks them to pick a specific place.
 *
 * Responsive logic: the three pillars stack in a single column on
 * mobile, and move into a 3-column row from 860px, matching the
 * Cultural Awareness section below it so the two read as a pair.
 */
export default function AboutSection() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="section-head section-head--center">
          <p className="eyebrow">About the Province</p>
          <Heading level={2}>A coastline shaped by centuries of tide and trade</Heading>
        </div>

        <div className="about__pillars">
          {PILLARS.map((pillar) => (
            <div className="about__pillar" key={pillar.title}>
              <span className="about__pillar-icon">
                <Icon name={pillar.icon} size={22} />
              </span>
              <Heading level={3} look="h4">
                {pillar.title}
              </Heading>
              <p>{pillar.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
