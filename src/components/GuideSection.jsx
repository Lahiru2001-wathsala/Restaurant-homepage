import './GuideSection.css'
import { FiMapPin, FiPhone, FiClock } from 'react-icons/fi'

export default function GuideSection() {
  return (
    <section className="guide" id="guide">
      <div className="guide__inner">
        <div className="guide__intro">
          <h2 className="guide__title">The Guide</h2>
          <p className="guide__subtitle">
            Two cities, one kitchen language. Choose your guide to 100 in Colombo or Dubai.
          </p>
        </div>

        <div className="guide__block" id="colombo">
          <div className="guide__block-inner">
            <div className="guide__text">
              <span className="guide__city-label">Sri Lanka</span>

              <h3 className="guide__city-name">Colombo</h3>

              <p className="guide__desc">
                Nestled in the heart of the capital, our flagship location brings the
                essence of Ceylon to life. A sanctuary of colonial charm blended with
                contemporary minimalist luxury.
              </p>

              <ul className="guide__details">
                <li className="guide__detail">
                  <span className="guide__detail-dot"><FiMapPin /></span>
                  <div>
                    <strong>100 Galle Face Green</strong>
                    <span>Colombo 0300, Sri Lanka</span>
                  </div>
                </li>

                <li className="guide__detail">
                 <span className="guide__detail-dot"><FiPhone /></span>
                  <div>
                    <strong>+94 11 234 5678</strong>
                    <span>colombo@100restaurant.com</span>
                  </div>
                </li>

                <li className="guide__detail">
                  <span className="guide__detail-dot"><FiClock /></span>
                  <div>
                    <strong>Lunch: 12:00 PM – 3:30 PM</strong>
                    <span>Dinner: 7:00 PM – 11:30 PM</span>
                  </div>
                </li>
              </ul>

              <a href="#book" className="guide__cta">
                Book a Table <span className="guide__cta-arrow">→</span>
              </a>
            </div>

            <div className="guide__images guide__images--right">
              <div className="guide__img guide__img--tall">
                <img
                  src="https://i.pinimg.com/1200x/bc/74/fe/bc74fe951a99cf15a4657900f9b33085.jpg"
                  alt="Colombo skyline"
                  loading="lazy"
                />
              </div>

              <div className="guide__img guide__img--small">
                <img
                  src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=600&q=80"
                  alt="Restaurant interior"
                  loading="lazy"
                />
              </div>

              <div className="guide__img guide__img--small guide__img--map">
                <div>
                   <span className="guide__map-pin"><FiMapPin /></span>
                  <span className="guide__map-title">Interactive Map</span>
                  <span className="guide__map-link">Open in Google Maps</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="guide__block" id="dubai">
          <div className="guide__block-inner guide__block-inner--reverse">
            <div className="guide__images guide__images--left">
              <div className="guide__img guide__img--tall">
                <img
                  src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900&q=80"
                  alt="Dubai skyline"
                  loading="lazy"
                />
              </div>

              <div className="guide__img guide__img--small guide__img--map">
                <div>
                  <span className="guide__map-pin"><FiMapPin /></span>
                  <span className="guide__map-title">Interactive Map</span>
                  <span className="guide__map-link">Open in Google Maps</span>
                </div>
              </div>

              <div className="guide__img guide__img--small">
                <img
                  src="https://images.unsplash.com/photo-1544148103-0773bf10d330?w=700&q=80"
                  alt="Dubai terrace dining"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="guide__text guide__text--right">
              <span className="guide__city-label">United Arab Emirates</span>

              <h3 className="guide__city-name">Dubai</h3>

              <p className="guide__desc">
                Perched high above the city skyline in DIFC, Dubai 100 combines ultra-modern
                luxury with the warm spices of the spice route. A world-class dining experience
                above the clouds.
              </p>

              <ul className="guide__details">
                <li className="guide__detail">
                  <span className="guide__detail-dot"><FiMapPin /></span>
                  <div>
                    <strong>Level 100, Gate Village 5</strong>
                    <span>DIFC, Dubai, UAE</span>
                  </div>
                </li>

                <li className="guide__detail">
                 <span className="guide__detail-dot"><FiPhone /></span>
                  <div>
                    <strong>+971 4 888 8888</strong>
                    <span>dubai@100restaurant.com</span>
                  </div>
                </li>

                <li className="guide__detail">
                  <span className="guide__detail-dot"><FiClock /></span>
                  <div>
                    <strong>Afternoon Tea: 3:00 PM – 5:30 PM</strong>
                    <span>Dinner: 7:00 PM – 12:00 AM</span>
                  </div>
                </li>
              </ul>

              <a href="#book" className="guide__cta guide__cta--right">
                <span className="guide__cta-arrow guide__cta-arrow--left">←</span>
                Book a Table
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}