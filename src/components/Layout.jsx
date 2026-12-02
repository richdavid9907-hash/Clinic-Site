
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ArrowUpRight, MapPin, Phone, Mail } from 'lucide-react';

const links = [
  ['Home', '/'],
  ['About Us', '/about'],
  ['Services', '/services'],
  ['Our Doctors', '/doctors'],
  ['Contact', '/contact']
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="container nav">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">L<span>✳</span></span>
          <span>LUMIÈRE<small>MEDICAL CENTER</small></span>
        </Link>

        <nav className={open ? 'nav-links open' : 'nav-links'}>
          {links.map(([n, p]) => (
            <NavLink key={p} to={p} onClick={() => setOpen(false)}>
              {n}
            </NavLink>
          ))}
        </nav>

        <Link className="button button-dark nav-cta" to="/contact#booking">
          Book an Appointment <ArrowUpRight size={16} />
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Link to="/" className="brand brand-light">
              <span className="brand-mark">L<span>✳</span></span>
              <span>LUMIÈRE<small>MEDICAL CENTER</small></span>
            </Link>

            <p className="footer-copy">
              Thoughtful care. Modern medicine.
              <br />
              A healthier tomorrow, together.
            </p>
          </div>

          <div>
            <h4>Explore</h4>
            {links.map(([n, p]) => (
              <Link key={p} to={p}>{n}</Link>
            ))}
          </div>

          <div>
            <h4>Departments</h4>
            <Link to="/services">Cardiology</Link>
            <Link to="/services">General Medicine</Link>
            <Link to="/services">Dermatology</Link>
            <Link to="/services">Diagnostics</Link>
          </div>

          <div>
            <h4>Get in touch</h4>
            <p><MapPin /> 120 Wellness Avenue, Your City</p>
            <p><Phone /> +1 (555) 014-2080</p>
            <p><Mail /> hello@lumiere.example</p>

            <div className="socials">
              <a href="#instagram" aria-label="Instagram">Instagram</a>
              <a href="#facebook" aria-label="Facebook">Facebook</a>
              <a href="#linkedin" aria-label="LinkedIn">LinkedIn</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Lumière Medical Center. All rights reserved.
          </span>
          <span>
            <a href="#privacy">Privacy Policy</a> ·{' '}
            <a href="#terms">Terms & Conditions</a>
          </span>
        </div>

        <p className="disclaimer">
          Demonstration website. Clinic details, figures, doctors and testimonials
          are sample content and must be verified before publication.
        </p>
      </div>
    </footer>
  );
}

export function Layout({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
