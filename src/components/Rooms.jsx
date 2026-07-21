import { useState, useRef, useEffect } from 'react'
import './Rooms.css'

const rooms = [
  {
    id: 'deluxe',
    name: 'Deluxe Room',
    image: '/assets/201702091755265102-61bb3b86cf7c11e7b4c80a9df65c8753.jpg',
    tag: 'Most Popular',
    description: 'Elegantly appointed with warm lighting, plush bedding, and modern furnishings. Ideal for couples or solo travelers seeking a comfortable retreat.',
    amenities: ['AC', 'King Bed', 'Flat TV', 'En-suite Bath', 'Room Service', 'Wi-Fi'],
    size: '28 sqm',
  },
  {
    id: 'suite',
    name: 'Executive Suite',
    image: '/assets/201702091755265102-c6e95cb8cf7c11e78c3e0224510f5e5b.jpg',
    tag: 'Premium Choice',
    description: 'Our largest and most luxurious rooms — featuring a separate living area, king-size bed, and premium amenities for a truly elevated experience.',
    amenities: ['AC', 'King Bed', 'Living Area', 'Smart TV', 'Bathtub', 'Minibar'],
    size: '52 sqm',
  },
  {
    id: 'standard',
    name: 'Standard Room',
    image: '/assets/201702091755265102-529a928cd46111e9a13f0242ac110002.jpg',
    tag: 'Value Stay',
    description: 'Well-maintained, clean and comfortable rooms perfect for business travellers or guests attending events. Includes all essential modern amenities.',
    amenities: ['AC', 'Double Bed', 'TV', 'Washroom', 'Room Service', 'Wi-Fi'],
    size: '22 sqm',
  },
  {
    id: 'family',
    name: 'Family Room',
    image: '/assets/201702091755265102-c2415bf2cf7c11e78b190a9df65c8753.jpg',
    tag: 'Spacious',
    description: 'Thoughtfully designed for families attending weddings or events. Extra floor space, comfortable furnishings and a welcoming atmosphere.',
    amenities: ['AC', '2 Beds', 'Seating Area', 'TV', 'Washroom', 'Room Service'],
    size: '38 sqm',
  },
]

export default function Rooms() {
  const [active, setActive] = useState(0)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add('in-view')
        })
      },
      { threshold: 0.1 }
    )
    const elements = sectionRef.current?.querySelectorAll('.reveal')
    elements?.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="rooms" className="rooms" ref={sectionRef}>
      <div className="container">
        <div className="rooms__header">
          <span className="tag reveal">Rooms & Suites</span>
          <h2 className="rooms__title reveal">
            Crafted for <em>Comfort</em>,<br />Designed for Elegance
          </h2>
          <p className="rooms__subtitle reveal">
            Every room at Ramashray Paradise is thoughtfully designed — spacious, immaculately clean, and equipped with modern amenities to make your stay truly memorable.
          </p>
        </div>

        <div className="rooms__layout reveal">
          {/* Sidebar Tabs */}
          <div className="rooms__tabs">
            {rooms.map((room, i) => (
              <button
                key={room.id}
                className={`rooms__tab ${i === active ? 'rooms__tab--active' : ''}`}
                onClick={() => setActive(i)}
              >
                <span className="rooms__tab-tag">{room.tag}</span>
                <span className="rooms__tab-name">{room.name}</span>
                <span className="rooms__tab-size">{room.size}</span>
                <svg className="rooms__tab-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 18l6-6-6-6"/>
                </svg>
              </button>
            ))}
          </div>

          {/* Main Panel */}
          <div className="rooms__panel">
            {rooms.map((room, i) => (
              <div
                key={room.id}
                className={`rooms__card ${i === active ? 'rooms__card--active' : ''}`}
              >
                <div className="rooms__img-wrap">
                  <img src={room.image} alt={room.name} loading="lazy" />
                  <div className="rooms__img-overlay">
                    <span className="rooms__img-tag">{room.tag}</span>
                  </div>
                </div>
                <div className="rooms__info">
                  <div className="rooms__info-header">
                    <div>
                      <h3 className="rooms__room-name">{room.name}</h3>
                      <span className="rooms__room-size">{room.size}</span>
                    </div>
                    <a href="#contact" className="btn-gold rooms__enquire">Enquire</a>
                  </div>
                  <p className="rooms__room-desc">{room.description}</p>
                  <div className="rooms__amenities">
                    {room.amenities.map((a, j) => (
                      <span key={j} className="rooms__amenity">{a}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
