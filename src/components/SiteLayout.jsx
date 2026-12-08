import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";

const schoolLogo = `${import.meta.env.BASE_URL}assets/goodwill-school-logo.png`;
const navigationLinks = [
  ["/", "Home"],
  ["/about", "About Us"],
  ["/programmes", "Our Programmes"],
  ["/admissions", "Admissions"],
  ["/news-events", "News & Events"],
  ["/contact", "Contact"],
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggleRef = useRef(null);
  const mobileNavRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    const firstLink = mobileNavRef.current?.querySelector("a[href]");
    const handleMenuKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }

      if (event.key !== "Tab") return;
      const links = mobileNavRef.current?.querySelectorAll("a[href]") ?? [];
      const first = links[0];
      const last = links[links.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.body.style.overflow = "hidden";
    const focusFrame = window.requestAnimationFrame(() => firstLink?.focus());
    document.addEventListener("keydown", handleMenuKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleMenuKeyDown);
      menuToggleRef.current?.focus();
    };
  }, [menuOpen]);

  return (
    <>
      <header className="site-header">
        <Link className="brand" to="/" onClick={() => setMenuOpen(false)}>
          <img
            className="brand-mark"
            src={schoolLogo}
            alt=""
          />
          <span>
            Good Will Nursery And Primary School
            <small>Shaped to Shape</small>
          </span>
        </Link>
        <button
          ref={menuToggleRef}
          className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-primary-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
        <nav className="primary-nav" aria-label="Main navigation">
          {navigationLinks.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) => (isActive ? "active" : undefined)}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <Link className="header-cta" to="/admissions" onClick={() => setMenuOpen(false)}>
          Apply Now <span aria-hidden="true">→</span>
        </Link>
      </header>

      <div
        className={`mobile-nav-overlay${menuOpen ? " is-open" : ""}`}
        aria-hidden={!menuOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
      >
        <button
          className="mobile-nav-backdrop"
          type="button"
          aria-label="Dismiss navigation drawer"
          tabIndex={-1}
          onClick={() => setMenuOpen(false)}
        />
        <nav id="mobile-primary-nav" ref={mobileNavRef} className="mobile-nav-drawer" aria-label="Mobile navigation">
          <div className="mobile-nav-links">
            {navigationLinks.filter(([to]) => to !== "/contact").map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) => (isActive ? "active" : undefined)}
                onClick={() => setMenuOpen(false)}
                tabIndex={menuOpen ? 0 : -1}
              >
                {label}
              </NavLink>
            ))}
          </div>
          <NavLink
            to="/contact"
            className={({ isActive }) => `mobile-nav-contact${isActive ? " active" : ""}`}
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? 0 : -1}
          >
            Contact Us
          </NavLink>
        </nav>
      </div>
    </>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-about">
          <Link className="footer-brand" to="/">
            <img
              className="footer-brand-mark"
              src={schoolLogo}
              alt=""
            />
            <span>
              <strong>Good Will Nursery And Primary School</strong>
              <small>Shaped to Shape</small>
            </span>
          </Link>
          <p>
            Nurturing young minds today, for a brighter tomorrow.
          </p>
        </div>

        <div className="footer-column">
          <h2>Explore</h2>
          <Link to="/about">About Us</Link>
          <Link to="/programmes">Our Programmes</Link>
          <Link to="/admissions">Admissions</Link>
        </div>

        <div className="footer-column">
          <h2>School Life</h2>
          <Link to="/news-events">News &amp; Events</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-column footer-cta">
          <h2>Join Our School</h2>
          <p>Take the next step in your child's learning journey.</p>
          <Link className="footer-action" to="/admissions">
            Apply Now <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Good Will Nursery And Primary School</span>
        <span>All rights reserved</span>
      </div>
    </footer>
  );
}
