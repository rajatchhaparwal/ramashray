import { useState, useEffect } from 'react'
import './Hero.css'

const slides = [
  {
    image: '/assets/Ramashraya-Marriage-Garden_RKGA-1.jpg',
    tag: 'Welcome to Ramashray Paradise',
    title: 'Where Every\nCelebration\nFinds its Stage',
    subtitle: 'Dewas\'s premier destination for weddings, corporate events, and luxury stays on AB Road, Ganga Nagar.',
  },
  {
    image: '/assets/1f84cf966f9d11e7a5fc025f77df004f.jpg',
    tag: 'Rooms & Suites',
    title: 'Rest in\nRefined\nComfort',
    subtitle: 'Spacious, elegantly furnished rooms with modern amenities — your perfect retreat in the heart of Dewas.',
  },
  {
    image: '/assets/201702091755265102-15a66cfed45f11e990780242ac110005.jpg',
    tag: 'Grand Lawn & Banquets',
    title: 'Grand Spaces\nFor Grand\nOccasions',
    subtitle: 'A sprawling lawn for 500+ guests and two elegant banquet halls — the perfect canvas for your dream event.',
  },
]

const stats = [
  { num: '4.1★', label: 'Google Rating' },
  { num: '2500+', label: 'Guest Reviews' },
  { num: '500+', label: 'Event Capacity' },
  { num: '24/7', label: 'Service & Security' },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      goToSlide((current + 1) % slides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [current])

  const goToSlide = (idx) => {
    if (isTransitioning || idx === current) return
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrent(idx)
      setIsTransitioning(false)
    }, 400)
  }

  return (
    <section id="hero" className="hero">
      {/* Slides */}
      <div className={`hero__slides ${isTransitioning ? 'hero__slides--fade' : ''}`}>
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`hero__slide ${i === current ? 'hero__slide--active' : ''}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          />
        ))}
      </div>

      {/* Overlay */}
      <div className="hero__overlay" />

      {/* Content */}
      <div className={`hero__content container ${isTransitioning ? 'hero__content--hidden' : ''}`}>
        <span className="tag hero__tag">
          <span className="hero__tag-dot" />
          {slides[current].tag}
        </span>

        <h1 className="hero__title">
          {slides[current].title.split('\n').map((line, i) => (
            <span key={i} className="hero__title-line">
              {i === 1 ? <em className="hero__italic">{line}</em> : line}
            </span>
          ))}
        </h1>

        <p className="hero__subtitle">{slides[current].subtitle}</p>

        <div className="hero__actions">
          <a href="#contact" className="hero__btn hero__btn--primary">
            Check Availability
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
          <a href="#banquets" className="hero__btn hero__btn--outline">
            Explore Venues
          </a>
        </div>
      </div>

      {/* Slide Controls */}
      <div className="hero__controls">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`hero__dot ${i === current ? 'hero__dot--active' : ''}`}
            onClick={() => goToSlide(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Stats Strip */}
      <div className="hero__stats">
        {stats.map((stat, i) => (
          <div key={i} className="hero__stat">
            <span className="hero__stat-num">{stat.num}</span>
            <span className="hero__stat-label">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="hero__scroll">
        <div className="hero__scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  )
}
