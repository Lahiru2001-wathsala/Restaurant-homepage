import { useMemo, useState } from 'react'
import './MenuCollection.css'

const MAIN_CATS = [
  { id: 'general', label: 'GENERAL' },
  { id: 'tasting', label: 'TASTING MENU @ 100' },
  { id: 'defined', label: 'DEFINED MENU @ DUBAI' },
  { id: 'generic', label: 'GENERIC MENU @ DUBAI' },
]

const SUB_CATS = [
  'SIGNATURE',
  'APPETIZER',
  'SOUP',
  'SALAD',
  'SANDWICH',
  'BURGER',
  'PASTA',
  'WOK',
  'VEG',
  'BBQ',
  'GRILL',
  'BITES',
  'SIZZLER',
  'DESSERT',
]

const MENU_ITEMS = [
  {
    id: 1,
    category: 'general',
    subCategory: 'SIGNATURE',
    name: 'Kos Ata with Baby Mussels',
    price: 'LKR 1,600',
    description: '',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80',
    accent: false,
  },
  {
    id: 2,
    category: 'general',
    subCategory: 'SOUP',
    name: 'Dandhila Soup',
    price: 'LKR 1,000',
    description: '',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=900&q=80',
    accent: true,
  },
  {
    id: 3,
    category: 'general',
    subCategory: 'SIGNATURE',
    name: 'Pot (serves 4)',
    price: 'LKR 3,900',
    description: 'Signature pot dish',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900&q=80',
    accent: true,
  },
  {
    id: 4,
    category: 'general',
    subCategory: 'SALAD',
    name: 'Rabu Salad',
    price: 'LKR 800',
    description: '',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&q=80',
    accent: false,
  },
  {
    id: 5,
    category: 'general',
    subCategory: 'APPETIZER',
    name: 'Dhandhila Kiri Ala Roti',
    price: 'LKR 1,500',
    description: '',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900&q=80',
    accent: true,
  },
  {
    id: 6,
    category: 'general',
    subCategory: 'SIGNATURE',
    name: 'Rice & Curry (Pork)',
    price: 'LKR 2,800',
    description: 'Serves 2, Kithul Red Onion Rice, Cashew Curry with 3 Condiments',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=900&q=80',
    accent: false,
  },
  {
    id: 7,
    category: 'general',
    subCategory: 'SIGNATURE',
    name: 'Rice & Curry (Turkey)',
    price: 'LKR 2,600',
    description: 'Serves 2, Kithul Red Onion Rice, Cashew Curry with 3 Condiments',
    image: 'https://i.pinimg.com/1200x/68/0a/a5/680aa5fc688403b5a3a4fa9970d9a6d0.jpg',
    accent: false,
  },
  {
    id: 8,
    category: 'general',
    subCategory: 'SIGNATURE',
    name: 'Rice & Curry (Mutton)',
    price: 'LKR 3,300',
    description: 'Serves 2, Kithul Red Onion Rice, Cashew Curry with 3 Condiments',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=900&q=80',
    accent: false,
  },
  {
    id: 9,
    category: 'general',
    subCategory: 'DESSERT',
    name: 'Pani Waraka Ice-Cream',
    price: 'LKR 1,000',
    description: '',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=900&q=80',
    accent: false,
  },
  
]

export default function MenuCollection() {
  const [activeMain, setActiveMain] = useState('general')
  const [activeSub, setActiveSub] = useState('SIGNATURE')

  const visible = useMemo(() => {
    return MENU_ITEMS.filter((item) => item.category === activeMain)
  }, [activeMain])

  return (
    <section className="menu-col" id="menu">
      <div className="menu-col__inner">
        <h2 className="menu-col__title">The Collection</h2>

        <div className="menu-col__main-tabs">
          {MAIN_CATS.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`menu-col__main-tab ${
                activeMain === cat.id ? 'menu-col__main-tab--active' : ''
              }`}
              onClick={() => setActiveMain(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="menu-col__sub-tabs">
          {SUB_CATS.map((sub) => (
            <button
              key={sub}
              type="button"
              className={`menu-col__sub-tab ${
                activeSub === sub ? 'menu-col__sub-tab--active' : ''
              }`}
              onClick={() => setActiveSub(sub)}
            >
              {sub}
            </button>
          ))}
        </div>

        <div className="menu-col__grid">
          {visible.map((item) => (
            <article
              className={`menu-card ${item.accent ? 'menu-card--accent' : ''}`}
              key={item.id}
            >
              <div className="menu-card__image-wrap">
                <img
                  className="menu-card__image"
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                />
              </div>

              <div className="menu-card__body">
                <h3 className="menu-card__name">{item.name}</h3>
                <span className="menu-card__price">{item.price}</span>
                {item.description ? (
                  <p className="menu-card__desc">{item.description}</p>
                ) : null}
              </div>
            </article>
          ))}
        </div>

        <div className="menu-col__cta">
          <button type="button" className="menu-col__cta-btn">
            ⊞ <span>View Full Menu Book</span>
          </button>
        </div>
      </div>
    </section>
  )
}