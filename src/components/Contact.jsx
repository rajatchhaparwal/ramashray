import { useState, useRef, useEffect } from 'react'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', purpose: '', date: '', guests: '', message: '' })
  const [status, setStatus] = useState('')
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in-view') }),
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    setTimeout(() => {
      setStatus('success')
      setForm({ name: '', phone: '', email: '', purpose: '', date: '', guests: '', message: '' })
    }, 1200)
  }

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  return (
    <section id="contact" className="contact" ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="contact__header">
          <span className="tag reveal">Get in Touch</span>
          <h2 className="contact__title reveal">
            Plan Your Perfect<br />
            <em>Visit or Event</em>
          </h2>
          <p className="contact__subtitle reveal">
            Our team is ready to help you plan every detail. Reach out and let's make your celebration or stay truly extraordinary.
          </p>
        </div>

        <div className="contact__grid">
          {/* Info Panel */}
          <div className="contact__info reveal">
            {/* Quick Contact Cards */}
            <a href="tel:+917272259000" className="contact-card">
              <div className="contact-card__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.72 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.63 1.4h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6.09 6.09l.97-.97a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <div>
                <span className="contact-card__label">Phone</span>
                <span className="contact-card__value">+91 72722 59000</span>
              </div>
              <svg className="contact-card__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>

            <div className="contact-card contact-card--static">
              <div className="contact-card__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div>
                <span className="contact-card__label">Address</span>
                <span className="contact-card__value">9, Vikas Nagar Square, AB Road, Ganga Nagar, Dewas – 455001</span>
              </div>
            </div>

            <div className="contact-card contact-card--static">
              <div className="contact-card__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <div>
                <span className="contact-card__label">Reception Hours</span>
                <span className="contact-card__value">Open 24 Hours · 7 Days a Week</span>
              </div>
            </div>

            {/* Google Map Embed placeholder */}
            <div className="contact-map">
              <a
                href="https://maps.app.goo.gl/jYMH4ciRQaMNGdSd7"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-map__link"
              >
                <img
                  src={`https://maps.googleapis.com/maps/api/staticmap?center=22.9481097,76.0349877&zoom=15&size=600x300&maptype=roadmap&markers=color:red%7C22.9481097,76.0349877&key=AIzaSyBoYjeRtfVI0Jd8Q_9mnflo9i4sOYpShB0`}
                  alt="Hotel location on map"
                  className="contact-map__img"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.parentElement.classList.add('contact-map__link--fallback')
                  }}
                />
                <div className="contact-map__overlay">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                  </svg>
                  <span>View on Google Maps</span>
                </div>
              </a>
            </div>
          </div>

          {/* Form */}
          <form className="contact__form reveal" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-field">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                />
              </div>
              <div className="form-field">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 XXXXX XXXXX"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                />
              </div>
              <div className="form-field">
                <label>Purpose *</label>
                <select name="purpose" value={form.purpose} onChange={handleChange} required>
                  <option value="">Select purpose</option>
                  <option value="wedding">Wedding / Reception</option>
                  <option value="corporate">Corporate Event</option>
                  <option value="stay">Room Stay</option>
                  <option value="sangeet">Sangeet / Mehndi</option>
                  <option value="birthday">Birthday Party</option>
                  <option value="conference">Conference / Seminar</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label>Preferred Date</label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                />
              </div>
              <div className="form-field">
                <label>Expected Guests</label>
                <select name="guests" value={form.guests} onChange={handleChange}>
                  <option value="">Select count</option>
                  <option value="1-50">1–50</option>
                  <option value="50-100">50–100</option>
                  <option value="100-200">100–200</option>
                  <option value="200-500">200–500</option>
                  <option value="500+">500+</option>
                </select>
              </div>
            </div>

            <div className="form-field">
              <label>Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us more about your requirements — dates, special requests, any specific needs..."
                rows={4}
              />
            </div>

            <button
              type="submit"
              className={`contact__submit btn-gold ${status === 'sending' ? 'contact__submit--loading' : ''}`}
              disabled={status === 'sending'}
            >
              {status === 'sending' ? (
                <>
                  <span className="contact__spinner" />
                  Sending...
                </>
              ) : (
                <>
                  Send Enquiry
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 2L11 13"/><path d="M22 2L15 22 11 13 2 9l20-7z"/>
                  </svg>
                </>
              )}
            </button>

            {status === 'success' && (
              <div className="contact__success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                Thank you! We've received your enquiry and will contact you within 24 hours.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
