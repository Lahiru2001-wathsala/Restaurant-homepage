import './StorySection.css'

export default function StorySection() {
  return (
    <section className="story">
      <div className="story__inner">
        <div className="story__content">
          <span className="story__label">Our Philosophy</span>

          <h2 className="story__title">
            The Story of
            <em>100</em>
          </h2>

          <p className="story__body">
            At 100°, we believe that cuisine is the most potent form of storytelling.
            Our journey begins in the lush spice gardens of central Sri Lanka, where
            cinnamon, cardamom, and clove have been cultivated for centuries.
          </p>

          <p className="story__body">
            We bridge the gap between the traditional home cooking of Colombo and the
            refined culinary expectations of the modern world. Every dish is a study
            in contrast—fiery heat tempered by coconut milk, complex spice blends
            balanced by fresh herbs.
          </p>

          <p className="story__body">
            Whether in our Colombo flagship or our Dubai outpost, the essence remains
            the same: a commitment to authenticity, elevated by technique and
            presented with minimalist grace.
          </p>
        </div>

        <div className="story__image-wrap">
          <img
            className="story__image"
            src="https://i.pinimg.com/736x/23/65/78/2365788ac2eedab2cb42b1a494442922.jpg"
            alt="The Story of 100"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}