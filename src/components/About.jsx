import { useEffect, useRef } from 'react'
import './About.css'

const highlights = [
  { icon: '🏛️', title: 'Grand Banquet Halls', desc: 'Two opulent halls with state-of-the-art lighting and décor for any occasion.' },
  { icon: '🌿', title: 'Lush Lawn — 500+', desc: 'A sprawling, manicured lawn perfect for outdoor weddings and receptions.' },
  { icon: '🍽️', title: 'In-House Restaurant', desc: 'Savour authentic cuisines crafted by our talented culinary team, open all day.' },
  { icon: '🔒', title: '24/7 Security', desc: 'Round-the-clock security ensuring peace of mind throughout your stay or event.' },
]

export default function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = sectionRef.current?.querySelectorAll('.reveal')
    elements?.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="about" ref={sectionRef}>
      <div className="container">
        <div className="about__grid">
          {/* Left: Image block */}
          <div className="about__visual reveal">
            <div className="about__img-main">
              <img
                src="/assets/Ramashraya-Marriage-Garden_RKGA-1.jpg"
                alt="Hotel Ramashray Paradise aerial view"
                loading="lazy"
              />
            </div>
            <div className="about__img-accent">
              <img
                src="/assets/201702091755265102-cede321254f711eda2020a58a9feac02.jpg"
                alt="Ramashray Restaurant"
                loading="lazy"
              />
              <div className="about__badge">
                <span className="about__badge-num">4.1★</span>
                <span className="about__badge-label">Google Rated</span>
              </div>
            </div>
            <div className="about__experience-badge">
              <span className="about__exp-num">2500+</span>
              <span className="about__exp-label">Happy Guests</span>
            </div>
          </div>

          {/* Right: Copy */}
          <div className="about__copy">
            <span className="tag reveal">About the Property</span>
            <h2 className="about__heading reveal">
              Dewas's Most Celebrated<br />
              <em>Venue & Hotel</em>
            </h2>
            <p className="about__desc reveal">
              Hotel Ramashray Paradise stands as Dewas's premier destination, nestled on AB Road in Ganga Nagar. More than just a hotel, we are a complete celebration destination — where weddings become memories, corporate events become milestones, and every stay feels like a luxury retreat.
            </p>
            <p className="about__desc reveal">
              Our property combines a grand lawn capable of hosting 500+ guests, two sophisticated banquet halls, an acclaimed in-house restaurant, and premium rooms — all under one roof with seamless hospitality and round-the-clock service.
            </p>

            <div className="about__highlights reveal">
              {highlights.map((h, i) => (
                <div key={i} className="about__highlight">
                  <span className="about__highlight-icon">{h.icon}</span>
                  <div>
                    <h4 className="about__highlight-title">{h.title}</h4>
                    <p className="about__highlight-desc">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <a href="#contact" className="about__cta btn-gold reveal">
              Plan Your Visit
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
