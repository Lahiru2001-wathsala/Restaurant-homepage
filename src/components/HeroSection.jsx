import './HeroSection.css'
import heroImage from '../assest/spi.png'

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <h1 className="hero__title">IOO</h1>
          <p className="hero__description">
            An intimate journey through the finest flavors, crafted with passion and presented
            with precision at our exclusive destinations.
          </p>
          <div className="hero__actions">
            <a href="#menu" className="btn-dark">Discover our menu</a>
            <a href="#guide" className="btn-outline">Reserve a table</a>
          </div>
        </div>
        <div className="hero__image-wrap">
          <img
            className="hero__image"
            src={heroImage}
            alt="Spices and citrus arrangement"
          />
        </div>
      </div>
    </section>
  )
}
