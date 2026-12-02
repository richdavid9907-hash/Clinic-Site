
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  Stethoscope,
  Microscope,
  CalendarDays,
  UserRoundCheck,
  HeartHandshake,
  Building2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { services, doctors, testimonials } from '../data';

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: .65 } }
};

export function SectionHeading({ eyebrow, title, copy, center = false }) {
  return (
    <motion.div
      className={'section-heading ' + (center ? 'center' : '')}
      variants={reveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: .2 }}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </motion.div>
  );
}

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-image"></div>
      <div className="hero-shade"></div>

      <div className="container hero-content">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
        >
          <span className="eyebrow eyebrow-light">
            CARE THAT SEES THE WHOLE YOU
          </span>

          <h1>
            Exceptional healthcare.<br />
            <em>A better tomorrow.</em>
          </h1>

          <p>
            Personalized medical care, experienced specialists,
            and advanced facilities — all under one roof.
          </p>

          <div className="hero-actions">
            <Link className="button button-gold" to="/contact#booking">
              Book an Appointment <ArrowUpRight size={17} />
            </Link>

            <Link className="text-link light-link" to="/services">
              Explore our services <ArrowRight size={17} />
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="hero-index">
        01 <span></span> 04
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section className="stats">
      <div className="container stats-grid">
        {[
          ['15+', 'Years of experience'],
          ['25+', 'Specialist doctors'],
          ['20k+', 'Patients cared for'],
          ['98%', 'Patient satisfaction']
        ].map(([n, l]) => (
          <div className="stat" key={l}>
            <strong>{n}</strong>
            <span>{l}</span>
          </div>
        ))}
      </div>

      <div className="container">
        <p className="micro-note">
          Illustrative sample figures — replace with verified clinic data before publishing.
        </p>
      </div>
    </section>
  );
}

export function ServiceGrid({ limit }) {
  const list = limit ? services.slice(0, limit) : services;

  return (
    <div className="service-grid">
      {list.map((s, i) => (
        <motion.article
          className="service-card"
          key={s.name}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * .06 }}
        >
          <div className="service-image">
            <img src={s.image} alt={s.name} loading="lazy" />
            <span>{s.icon}</span>
          </div>

          <div className="service-info">
            <h3>{s.name}</h3>
            <p>{s.desc}</p>
            <Link to="/services" className="text-link">
              Learn more <ArrowUpRight size={16} />
            </Link>
          </div>
        </motion.article>
      ))}
    </div>
  );
}

export function DoctorGrid() {
  return (
    <div className="doctor-grid">
      {doctors.map((d, i) => (
        <motion.article
          className="doctor-card"
          key={d.name}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * .08 }}
        >
          <div className="doctor-photo">
            <img src={d.image} alt={d.name} loading="lazy" />
            <span>{d.experience} experience</span>
          </div>

          <div className="doctor-info">
            <span className="eyebrow">{d.specialty}</span>
            <h3>{d.name}</h3>
            <p>{d.qualification}</p>

            <div className="doctor-actions">
              <Link to="/doctors" className="text-link">
                View profile <ArrowUpRight size={15} />
              </Link>

              <Link
                to="/contact#booking"
                className="round-arrow"
                aria-label="Book appointment"
              >
                <ArrowUpRight />
              </Link>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}

export function WhyUs() {
  const items = [
    [Stethoscope, 'Experienced specialists', 'A collaborative team with a depth of clinical expertise.'],
    [Microscope, 'Advanced technology', 'Modern tools supporting thoughtful diagnosis and care.'],
    [HeartHandshake, 'Personalized treatment', 'Care plans shaped around your needs and preferences.'],
    [UserRoundCheck, 'Patient-first approach', 'Clear communication and respect at every step.'],
    [Building2, 'Modern facilities', 'Comfortable spaces designed around your experience.'],
    [CalendarDays, 'Convenient appointments', 'A straightforward path to the care you need.']
  ];

  return (
    <div className="why-grid">
      {items.map(([Icon, t, d], i) => (
        <div className="why-item" key={t}>
          <span className="why-icon"><Icon /></span>

          <div>
            <h3>{t}</h3>
            <p>{d}</p>
          </div>

          <span className="why-num">0{i + 1}</span>
        </div>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <div className="testimonial-grid">
      {testimonials.map((t, i) => (
        <article className="testimonial" key={t.name}>
          <div className="stars">★★★★★</div>

          <blockquote>“{t.quote}”</blockquote>

          <div className="testimonial-person">
            <span className="avatar">{t.name[0]}</span>

            <div>
              <strong>{t.name}</strong>
              <small>{t.detail}</small>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function BookingForm() {
  const [status, setStatus] = useState('');

  function submit(e) {
    e.preventDefault();

    setStatus(
      'Your details have been validated. This demo is not connected to a booking system, so no appointment has been submitted. Please contact the clinic directly to confirm a visit.'
    );
  }

  return (
    <form className="booking-form" onSubmit={submit}>
      <div className="form-grid">
        <label>
          Full name
          <input required placeholder="Your full name" />
        </label>

        <label>
          Email address
          <input required type="email" placeholder="you@example.com" />
        </label>

        <label>
          Phone number
          <input required type="tel" placeholder="+1 (555) 000-0000" />
        </label>

        <label>
          Medical department
          <select required defaultValue="">
            <option value="" disabled>Select department</option>
            {services.map(s => (
              <option key={s.name}>{s.name}</option>
            ))}
          </select>
        </label>

        <label>
          Preferred doctor
          <select defaultValue="">
            <option value="">No preference</option>
            {doctors.map(d => (
              <option key={d.name}>{d.name}</option>
            ))}
          </select>
        </label>

        <label>
          Preferred date
          <input
            type="date"
            required
            min={new Date().toISOString().split('T')[0]}
          />
        </label>

        <label>
          Preferred time
          <select required defaultValue="">
            <option value="" disabled>Select time</option>
            {[
              '09:00 AM',
              '10:00 AM',
              '11:00 AM',
              '01:00 PM',
              '02:00 PM',
              '03:00 PM',
              '04:00 PM'
            ].map(t => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>

        <label className="full-field">
          Additional message
          <textarea rows="4" placeholder="How can we help?" />
        </label>
      </div>

      <button className="button button-dark" type="submit">
        Request an appointment <ArrowUpRight size={16} />
      </button>

      {status && (
        <p className="form-status" role="status">
          {status}
        </p>
      )}
    </form>
  );
}
