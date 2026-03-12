import './SpiceSection.css'

const SPICES = [
  {
    id: 1,
    name: 'Ceylon\nCinnamon',
    description: 'Soft, layered heat for broths, desserts and winter service.',
    image: 'https://i.pinimg.com/736x/0a/eb/9c/0aeb9ca8d39f27721b6eda2bbe39eee1.jpg',
  },
  {
    id: 2,
    name: 'Cardamom',
    description: 'Citrus-bright aromatics that lift curries and rice dishes.',
    image: 'https://i.pinimg.com/1200x/a4/69/6a/a4696a7e8dccea7af0b067f13b9c2004.jpg',
  },
  {
    id: 3,
    name: 'Turmeric',
    description: 'Earthy gold that anchors stocks, marinades and sauces.',
    image: 'https://i.pinimg.com/1200x/63/d0/a5/63d0a51520d2bafd1e34eb4faf57ee91.jpg',
  },
]

export default function SpiceSection() {
  return (
    <section className="spice">
      <div className="spice__inner">
        <header className="spice__header">
          <h2 className="spice__title">
            Taking Ceylon cuisine <em>to the World.</em>
          </h2>

          <p className="spice__tagline">Spice as a design language.</p>

          <p className="spice__intro">
            Our kitchens treat spice like an architect treats line and shadow. Cinnamon draws warmth,
            cardamom lifts the space between flavours, and turmeric grounds the dish with colour and
            structure. The result is a modern Ceylon table: recognisably Sri Lankan, composed for the
            world stage.
          </p>

          <a href="#menu" className="spice__see-more">See more</a>
        </header>

        <div className="spice__grid">
          {SPICES.map((spice) => (
            <article className="spice-card" key={spice.id}>
              <div className="spice-card__image-wrap">
                <img
                  className="spice-card__image"
                  src={spice.image}
                  alt={spice.name.replace('\n', ' ')}
                  loading="lazy"
                />
              </div>

              <div className="spice-card__body">
                <h3 className="spice-card__name">{spice.name}</h3>
                <p className="spice-card__desc">{spice.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}