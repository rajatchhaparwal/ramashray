import { useRef, useEffect } from 'react'
import './Banquets.css'

const venues = [
  {
    name: 'Grand Lawn',
    tag: 'Outdoor Venue',
    capacity: '500+ Guests',
    image: '/assets/201702091755265102-15a66cfed45f11e990780242ac110005.jpg',
    desc: 'A sprawling, beautifully manicured lawn — the centrepiece of Ramashray Paradise. Perfect for grand outdoor weddings, receptions, and open-air corporate events.',
    features: ['Floodlit evenings', 'Dedicated parking', 'Open-air bar setup', 'Customised décor'],
    icon: '🌿',
  },
  {
    name: 'Banquet Hall A',
    tag: 'Indoor Hall',
    capacity: '200–300 Guests',
    image: '/assets/201702091755265102-cede321254f711eda2020a58a9feac02.jpg',
    desc: 'An elegant indoor hall adorned with premium décor, ideal for ceremonial events, sangeet nights, engagements, and corporate banquets.',
    features: ['Air-conditioned', 'Sound system', 'Stage & backdrop', 'Catering included'],
    icon: '🏛️',
  },
  {
    name: 'Banquet Hall B',
    tag: 'Multipurpose Hall',
    capacity: '100–150 Guests',
    image: '/assets/1f84cf966f9d11e7a5fc025f77df004f.jpg',
    desc: 'A flexible, multipurpose hall for smaller, intimate events — cocktail receptions, private dinners, corporate seminars, and religious celebrations.',
    features: ['Flexible layout', 'Projector ready', 'Private entrance', 'Dedicated staff'],
    icon: '✨',
  },
]

const events = [
  { label: 'Weddings & Receptions', icon: '💍' },
  { label: 'Corporate Events', icon: '🤝' },
  { label: 'Sangeet & Mehndi', icon: '🎶' },
  { label: 'Birthday Parties', icon: '🎂' },
  { label: 'Conferences', icon: '📊' },
  { label: 'Religious Functions', icon: '🙏' },
]

export default function Banquets() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in-view') }),
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="banquets" className="banquets" ref={sectionRef}>
      {/* Section Header */}
      <div className="banquets__top">
        <div className="container">
          <div className="banquets__header">
            <div>
              <span className="tag reveal" style={{ color: 'var(--gold)' }}>Events & Banquets</span>
              <h2 className="banquets__title reveal">
                Your Dream Event<br />
                <em>Deserves the Perfect Stage</em>
              </h2>
            </div>
            <p className="banquets__subtitle reveal">
              Whether it's an intimate gathering or a grand celebration with hundreds of guests, our versatile venues and dedicated event team ensure a flawless experience every time.
            </p>
          </div>
        </div>
      </div>

      {/* Venue Cards */}
      <div className="container">
        <div className="banquets__venues">
          {venues.map((venue, i) => (
            <div key={i} className={`banquet-card reveal ${i === 0 ? 'banquet-card--featured' : ''}`}>
              <div className="banquet-card__img-wrap">
                <img src={venue.image} alt={venue.name} loading="lazy" />
                <div className="banquet-card__overlay">
                  <span className="banquet-card__icon">{venue.icon}</span>
                </div>
              </div>
              <div className="banquet-card__body">
                <div className="banquet-card__meta">
                  <span className="tag" style={{ fontSize: '10px' }}>{venue.tag}</span>
                  <span className="banquet-card__capacity">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                    </svg>
                    {venue.capacity}
                  </span>
                </div>
                <h3 className="banquet-card__name">{venue.name}</h3>
                <p className="banquet-card__desc">{venue.desc}</p>
                <ul className="banquet-card__features">
                  {venue.features.map((f, j) => (
                    <li key={j}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <a href="#contact" className="banquet-card__cta btn-gold">Get a Quote</a>
              </div>
            </div>
          ))}
        </div>

        {/* Events We Host */}
        <div className="banquets__events reveal">
          <h4 className="banquets__events-title">Events We Host</h4>
          <div className="banquets__events-grid">
            {events.map((ev, i) => (
              <div key={i} className="banquets__event-chip">
                <span>{ev.icon}</span>
                <span>{ev.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
