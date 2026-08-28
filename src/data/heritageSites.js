import hundredIslands from '../assets/images/hundred-islands.webp'
import bolinaoLighthouse from '../assets/images/bolinao-lighthouse.png'
import balungaoHotspring from '../assets/images/balungao-hotspring.jpg'

/**
 * Heritage site records used by HeritageCard / HeritageSection / SearchBar.
 * Kept as flat data so new sites can be added without touching component
 * code — this is the "content" half of the atomic design split.
 */
export const heritageSites = [
  {
    id: 'hundred-islands',
    name: 'Hundred Islands National Park',
    town: 'Alaminos City',
    category: 'Natural Park',
    coordinate: '16.2°N, 119.9°E',
    tagline: 'The Philippines\u2019 first national marine reserve',
    description:
      'Scattered across Lingayen Gulf, over 120 limestone islets rise straight out of turquoise water. Hop between Governor\u2019s, Quezon, and Children\u2019s Island for lagoon swims, cave paddling, and a viewdeck panorama of the whole archipelago.',
    highlights: ['Island hopping', 'Sea kayaking', 'Cliff viewdeck', 'Snorkeling'],
    image: hundredIslands,
    alt: 'Aerial view of the forested limestone islets of Hundred Islands National Park surrounded by turquoise water, Alaminos, Pangasinan.',
  },
  {
    id: 'bolinao-lighthouse',
    name: 'Cape Bolinao Lighthouse',
    town: 'Bolinao',
    category: 'Historic Landmark',
    coordinate: '16.4°N, 119.9°E',
    tagline: 'A Spanish-era beacon still guiding ships home',
    description:
      'Standing on Punta Piedra Point since 1905, this is among the tallest lighthouses in the Philippines. Climb the spiral stair to the gallery for a 360\u00b0 view of the West Philippine Sea, and see the original Fresnel-style lens that has watched over Bolinao\u2019s coast for over a century.',
    highlights: ['Spiral tower climb', 'Coastal viewpoint', 'Sunset watching', 'Heritage architecture'],
    image: bolinaoLighthouse,
    alt: 'The white cylindrical Cape Bolinao Lighthouse rising above a garden path lined with flowering shrubs, Bolinao, Pangasinan.',
  },
  {
    id: 'balungao-hotspring',
    name: 'Balungao Hot Spring & Nature Park',
    town: 'Balungao',
    category: 'Nature & Wellness',
    coordinate: '15.9°N, 120.6°E',
    tagline: 'A cool-forest hike that ends in a warm spring',
    description:
      'Tucked into the foothills of Mount Balungao, spring-fed pools sit beneath a full forest canopy, kept naturally warm by geothermal activity. The trail up to the pools winds through hardwood trees home to native birdlife, making the descent to the water half the reward.',
    highlights: ['Warm mineral pools', 'Forest trail', 'Birdwatching', 'Picnic pavilions'],
    image: balungaoHotspring,
    alt: 'Warm spring-fed swimming pools surrounded by dense forest canopy at Balungao Hot Spring and Nature Park, Balungao, Pangasinan.',
  },
]
