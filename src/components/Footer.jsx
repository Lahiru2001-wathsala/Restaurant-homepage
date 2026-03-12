import './Footer.css'

const FOOTER_LINKS = {
  Restaurant: ['Our Story', 'Philosophy', 'Press', 'Careers'],
  Experience: ['Tasting Menu', 'Wine Pairing', 'Private Dining', 'Events'],
  Locations: ['Colombo', 'Dubai', 'Opening Hours', 'Contact Us'],
  Connect: ['Instagram', 'Newsletter', 'Gift Cards', 'Partnerships'],
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">100°</span>
        </div>

        <div className="footer__cols">
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div className="footer__col" key={heading}>
              <h4 className="footer__col-heading">{heading}</h4>
              <ul className="footer__col-links">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="footer__link">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="footer__bottom">
        <span className="footer__copy">© 2026 100° Restaurant. All rights reserved.</span>
        <div className="footer__bottom-links">
          <a href="#" className="footer__link">Privacy Policy</a>
          <a href="#" className="footer__link">Terms of Service</a>
        </div>
      </div>
    </footer>
  )
}