import Navbar from './components/organisms/Navbar'
import HeroSection from './components/organisms/HeroSection'
import AboutSection from './components/organisms/AboutSection'
import HeritageSection from './components/organisms/HeritageSection'
import CulturalSection from './components/organisms/CulturalSection'
import TouristSection from './components/organisms/TouristSection'
import CTASection from './components/organisms/CTASection'
import Footer from './components/organisms/Footer'

/**
 * App
 *
 * Top-level composition. Deliberately thin: it only orders organisms and
 * owns nothing else, so the page's structure is readable at a glance and
 * every section stays independently reusable/testable.
 */
export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main">
        <HeroSection />
        <AboutSection />
        <HeritageSection />
        <CulturalSection />
        <TouristSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
