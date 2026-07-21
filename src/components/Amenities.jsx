import { useRef, useEffect } from 'react'
import './Amenities.css'

const amenities = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 11l19-9-9 19-2-8-8-2z"/>
      </svg>
    ),
    title: 'In-House Restaurant',
    desc: 'Our acclaimed restaurant serves a curated menu of Indian and continental dishes. Open for breakfast, lunch and dinner with impeccable service.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: '24/7 Security',
    desc: 'Round-the-clock security personnel and CCTV surveillance ensure your safety and peace of mind throughout your stay.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>
    ),
    title: 'Ample Parking',
    desc: 'Spacious on-site parking for hotel guests and event attendees with dedicated vehicle management on event days.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
      </svg>
    ),
    title: 'Power Backup',
    desc: 'Uninterrupted power supply through our generator system ensures events and stays proceed seamlessly without any disruptions.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>
    ),
    title: 'Housekeeping',
    desc: 'Daily housekeeping service ensuring immaculate rooms and common areas. Well-maintained washrooms are a hallmark of our property.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
    title: 'High-Speed Wi-Fi',
    desc: 'Reliable high-speed internet connectivity throughout the property — for business needs or staying connected during your event.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    title: 'Dedicated Event Staff',
    desc: 'Our experienced event management team is on hand to coordinate every detail — from venue setup to guest coordination and catering.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    title: 'Prime Location',
    desc: 'Conveniently located on AB Road, Ganga Nagar, Dewas — easily accessible by road with excellent connectivity to the city center.',
  },
]

export default function Amenities() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in-view') }),
      { threshold: 0.08 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="amenities" className="amenities" ref={sectionRef}>
      <div className="container">
        <div className="amenities__header">
          <span className="tag reveal">Facilities & Amenities</span>
          <h2 className="amenities__title reveal">
            Everything You Need,<br />
            <em>Under One Roof</em>
          </h2>
          <p className="amenities__desc reveal">
            From world-class event support to the comforts of home — Ramashray Paradise provides every amenity to ensure your visit is seamless and memorable.
          </p>
        </div>

        <div className="amenities__grid">
          {amenities.map((item, i) => (
            <div key={i} className="amenity-card reveal" style={{ transitionDelay: `${i * 0.07}s` }}>
              <div className="amenity-card__icon">{item.icon}</div>
              <h4 className="amenity-card__title">{item.title}</h4>
              <p className="amenity-card__desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
