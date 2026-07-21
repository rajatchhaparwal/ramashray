import { useState, useRef, useEffect } from 'react'
import './Testimonials.css'

const testimonials = [
  {
    name: 'Priya Sharma',
    location: 'Dewas, MP',
    rating: 5,
    type: 'Wedding',
    text: 'We hosted our daughter\'s wedding at Ramashray Paradise and it was absolutely perfect. The lawn was beautifully set up, the staff were attentive and the food was outstanding. Could not have asked for better service!',
    avatar: 'P',
    date: 'January 2024',
  },
  {
    name: 'Rajesh Malhotra',
    location: 'Indore, MP',
    rating: 5,
    type: 'Corporate Event',
    text: 'Used their banquet hall for our company\'s annual conference. The AV setup, catering and management were all top-notch. Very professional team. Will definitely book again for our next event.',
    avatar: 'R',
    date: 'March 2024',
  },
  {
    name: 'Sunita & Vikram Joshi',
    location: 'Bhopal, MP',
    rating: 4,
    type: 'Hotel Stay',
    text: 'Comfortable rooms, very clean washrooms and the restaurant food was genuinely tasty. Good security and friendly staff. Perfect location on AB Road. A reliable choice every time we visit Dewas.',
    avatar: 'S',
    date: 'February 2024',
  },
  {
    name: 'Amit Verma',
    location: 'Dewas, MP',
    rating: 5,
    type: 'Reception',
    text: 'Hosted our reception ceremony at the grand lawn — it was magical in the evening with the lighting setup. The team handled everything beautifully and all our guests were highly impressed.',
    avatar: 'A',
    date: 'December 2023',
  },
  {
    name: 'Meena Patel',
    location: 'Ujjain, MP',
    rating: 4,
    type: 'Family Stay',
    text: 'We stayed here for a week during a family function. The rooms are spacious and well maintained. Housekeeping was excellent. The in-house restaurant served delicious meals. Highly recommend!',
    avatar: 'M',
    date: 'November 2023',
  },
  {
    name: 'Dr. Suresh Agrawal',
    location: 'Dewas, MP',
    rating: 5,
    type: 'Conference',
    text: 'Organized a two-day medical conference here. Excellent infrastructure, reliable power backup and great support from their team. Every detail was handled professionally. Exceptional value.',
    avatar: 'D',
    date: 'October 2023',
  },
]

const colors = ['#8B4513', '#1B4332', '#1e3a5f', '#4a1942', '#3d2b00', '#1a3a2a']

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in-view') }),
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg key={i} className={`testi-star ${i < rating ? 'testi-star--filled' : ''}`} viewBox="0 0 24 24">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ))
  }

  const perPage = 3
  const pages = Math.ceil(testimonials.length / perPage)
  const visible = testimonials.slice(current * perPage, current * perPage + perPage)

  return (
    <section id="testimonials" className="testimonials" ref={sectionRef}>
      <div className="container">
        <div className="testimonials__header">
          <span className="tag reveal">Guest Reviews</span>
          <h2 className="testimonials__title reveal">
            What Our Guests<br />
            <em>Say About Us</em>
          </h2>

          <div className="testimonials__rating reveal">
            <div className="testi-overall">
              <span className="testi-overall-num">4.1</span>
              <div>
                <div className="testi-overall-stars">
                  {renderStars(4)}
                </div>
                <span className="testi-overall-label">Based on 2,500+ Google reviews</span>
              </div>
            </div>
          </div>
        </div>

        <div className="testimonials__grid reveal">
          {visible.map((t, i) => (
            <div key={i} className="testi-card">
              <div className="testi-card__header">
                <div className="testi-avatar" style={{ background: colors[testimonials.indexOf(t)] }}>
                  {t.avatar}
                </div>
                <div className="testi-meta">
                  <span className="testi-name">{t.name}</span>
                  <span className="testi-location">{t.location}</span>
                </div>
                <span className="testi-type">{t.type}</span>
              </div>

              <div className="testi-stars-row">
                {renderStars(t.rating)}
                <span className="testi-date">{t.date}</span>
              </div>

              <p className="testi-text">{t.text}</p>

              <div className="testi-verified">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                </svg>
                Verified Google Review
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="testimonials__pagination reveal">
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              className={`testi-page ${i === current ? 'testi-page--active' : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Page ${i + 1}`}
            />
          ))}
        </div>

        {/* Google CTA */}
        <div className="testimonials__google reveal">
          <svg viewBox="0 0 24 24" fill="currentColor" className="testi-google-icon">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          <p>Read all 2,500+ reviews on</p>
          <a href="https://maps.app.goo.gl/jYMH4ciRQaMNGdSd7" target="_blank" rel="noopener noreferrer" className="btn-gold">
            Google Maps
          </a>
        </div>
      </div>
    </section>
  )
}
