import './FeaturedCravings.css'

const CRAVINGS = [
  {
    id: 1,
    title: 'Jaffna Crab Curry',
    description: 'Slow-simmered northern spice, finished with coconut and served with roasted paan.',
    image: 'https://i.pinimg.com/736x/59/c2/fd/59c2fdd836a02f58735f1e1f4dbcef17.jpg',
    size: 'large',
  },
  {
    id: 2,
    title: 'Black Pork Curry',
    description: 'Slow-simmered northern spice, finished with coconut and served with roasted paan.',
    image: 'https://i.pinimg.com/1200x/5c/81/14/5c8114e283c55a5fe1cb663925d811a9.jpg',
    size: 'small',
  },
  {
    id: 3,
    title: 'Watalappam',
    description: 'Slow-simmered northern spice, finished with coconut and served with roasted paan.',
    image: 'https://i.pinimg.com/1200x/d2/25/c1/d225c1425253cca6d88272342e0c422e.jpg',
    size: 'large',
  },
  {
    id: 4,
    title: 'String Hoppers',
    description: 'Slow-simmered northern spice, finished with coconut and served with roasted paan.',
    image: 'https://i.pinimg.com/736x/b6/1b/df/b61bdfb4a7c1a9712c8484f93de958be.jpg',
    size: 'small',
  },
  {
    id: 5,
    title: 'Prawn Curry',
    description: 'Slow-simmered northern spice, finished with coconut and served with roasted paan.',
    image: 'https://i.pinimg.com/736x/04/fe/a5/04fea543c7db54612c1ffe025235b986.jpg',
    size: 'large',
  },
]

export default function FeaturedCravings() {
  return (
    <section className="cravings">
      <div className="cravings__inner">
        <header className="cravings__header">
          <h2 className="cravings__title">
            Island cravings recreated. <span className="cravings__accent">Simple</span> &amp; Authentic.
          </h2>
          <p className="cravings__subtitle">
            Five winter favourites, built on Ceylon spice and fire-side comfort.
          </p>
          <a href="#menu" className="cravings__see-more">See more</a>
        </header>

        <div className="cravings__grid">
          {CRAVINGS.map((item) => (
            <article className={`craving-card craving-card--${item.size}`} key={item.id}>
              <div className="craving-card__image-wrap">
                <img
                  className="craving-card__image"
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />
              </div>
              <div className="craving-card__body">
                <h3 className="craving-card__title">{item.title}</h3>
                <p className="craving-card__desc">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}