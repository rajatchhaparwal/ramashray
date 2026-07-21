import './Footer.css'

const footerLinks = {
  'Explore': [
    { label: 'About the Hotel', href: '#about' },
    { label: 'Rooms & Suites', href: '#rooms' },
    { label: 'Banquet Halls', href: '#banquets' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Guest Reviews', href: '#testimonials' },
  ],
  'Events': [
    { label: 'Weddings', href: '#banquets' },
    { label: 'Corporate Events', href: '#banquets' },
    { label: 'Sangeet & Mehndi', href: '#banquets' },
    { label: 'Conferences', href: '#banquets' },
    { label: 'Birthday Parties', href: '#banquets' },
  ],
  'Contact': [
    { label: '+91 72722 59000', href: 'tel:+917272259000' },
    { label: 'Enquire Now', href: '#contact' },
    { label: 'Get Directions', href: 'https://maps.app.goo.gl/jYMH4ciRQaMNGdSd7' },
  ],
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="container">
          <div className="footer__grid">
            {/* Brand */}
            <div className="footer__brand">
              <a href="#hero" className="footer__logo">
                <span className="footer__logo-main">Ramashray</span>
                <span className="footer__logo-sub">Paradise</span>
              </a>
              <p className="footer__tagline">
                Dewas's premier destination for weddings, events and comfortable stays. Rated 4.1★ by 2,500+ guests.
              </p>
              <div className="footer__address">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                <span>9, Vikas Nagar Square, AB Road,<br />Ganga Nagar, Dewas – 455001, MP</span>
              </div>
              <div className="footer__rating">
                <span className="footer__stars">★★★★☆</span>
                <span className="footer__rating-text">4.1 · 2,500+ Reviews</span>
              </div>
            </div>

            {/* Links */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title} className="footer__col">
                <h5 className="footer__col-title">{title}</h5>
                <ul className="footer__list">
                  {links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="footer__link"
                        target={link.href.startsWith('http') ? '_blank' : undefined}
                        rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer__bottom">
        <div className="container">
          <p className="footer__copy">
            © {new Date().getFullYear()} Hotel Ramashray Paradise, Dewas. All rights reserved.
          </p>
          <p className="footer__credits">
            Designed & Developed with ❤️ for Ramashray Paradise
          </p>
        </div>
      </div>
    </footer>
  )
}
