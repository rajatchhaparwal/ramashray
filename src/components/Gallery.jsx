import { useState, useRef, useEffect } from 'react'
import './Gallery.css'

const images = [
  { src: '/assets/Ramashraya-Marriage-Garden_RKGA-1.jpg', label: 'Hotel Exterior — Aerial View', span: 'wide' },
  { src: '/assets/201702091755265102-529a928cd46111e9a13f0242ac110002.jpg', label: 'Deluxe Room', span: '' },
  { src: '/assets/201702091755265102-c6e95cb8cf7c11e78c3e0224510f5e5b.jpg', label: 'Executive Suite', span: 'tall' },
  { src: '/assets/201702091755265102-15a66cfed45f11e990780242ac110005.jpg', label: 'Grand Lawn View', span: '' },
  { src: '/assets/201702091755265102-cede321254f711eda2020a58a9feac02.jpg', label: 'In-House Restaurant', span: '' },
  { src: '/assets/201702091755265102-61bb3b86cf7c11e7b4c80a9df65c8753.jpg', label: 'Standard Room', span: '' },
  { src: '/assets/1f84cf966f9d11e7a5fc025f77df004f.jpg', label: 'Hotel Front View', span: 'wide' },
  { src: '/assets/201702091755265102-c2415bf2cf7c11e78b190a9df65c8753.jpg', label: 'Room Sitting Area', span: '' },
]

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in-view') }),
      { threshold: 0.08 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleKey = (e) => {
      if (!lightbox) return
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowRight') setLightbox(l => (l + 1) % images.length)
      if (e.key === 'ArrowLeft') setLightbox(l => (l - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightbox])

  return (
    <section id="gallery" className="gallery" ref={sectionRef}>
      <div className="container">
        <div className="gallery__header">
          <span className="tag reveal">Photo Gallery</span>
          <h2 className="gallery__title reveal">
            A Glimpse of<br />
            <em>Ramashray Paradise</em>
          </h2>
          <p className="gallery__subtitle reveal">
            From stunning outdoor events to beautifully appointed rooms — explore the spaces that make Ramashray Paradise Dewas's favourite destination.
          </p>
        </div>

        <div className="gallery__grid reveal">
          {images.map((img, i) => (
            <div
              key={i}
              className={`gallery__item ${img.span ? `gallery__item--${img.span}` : ''}`}
              onClick={() => setLightbox(i)}
            >
              <img src={img.src} alt={img.label} loading="lazy" />
              <div className="gallery__item-overlay">
                <span className="gallery__item-label">{img.label}</span>
                <div className="gallery__item-zoom">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                    <line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <button className="lightbox__close" onClick={() => setLightbox(null)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
          <button
            className="lightbox__nav lightbox__nav--prev"
            onClick={(e) => { e.stopPropagation(); setLightbox(l => (l - 1 + images.length) % images.length) }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>
          <div className="lightbox__img-wrap" onClick={(e) => e.stopPropagation()}>
            <img src={images[lightbox].src} alt={images[lightbox].label} />
            <p className="lightbox__label">{images[lightbox].label}</p>
          </div>
          <button
            className="lightbox__nav lightbox__nav--next"
            onClick={(e) => { e.stopPropagation(); setLightbox(l => (l + 1) % images.length) }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        </div>
      )}
    </section>
  )
}
