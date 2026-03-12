import './Navbar.css'

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a href="/" className="navbar__logo">100°</a>
        <nav className="navbar__nav">
          <a href="#colombo" className="navbar__link">Colombo</a>
          <a href="#dubai" className="navbar__link">Dubai</a>
        </nav>
      </div>
    </header>
  )
}
