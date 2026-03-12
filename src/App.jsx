import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import FeaturedCravings from './components/FeaturedCravings'
import SpiceSection from './components/SpiceSection'
import StorySection from './components/StorySection'
import GuideSection from './components/GuideSection'
import MenuCollection from './components/MenuCollection'
import Footer from './components/Footer'
import './styles/global.css'

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturedCravings />
        <SpiceSection />
        <StorySection />
        <GuideSection />
        <MenuCollection />
      </main>
      <Footer />
    </div>
  )
}
