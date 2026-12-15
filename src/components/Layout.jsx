import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import markUrl from "../../assets/qc-mark.svg";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Divisions", to: "/divisions" },
  { label: "Projects", to: "/projects" },
  { label: "Events", to: "/events" },
  { label: "Team", to: "/team" },
];

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header">
        <Link className="brand" to="/" aria-label="Quantum Crew home">
          <img src={markUrl} alt="" width="36" height="36" />
          <span>
            QUANTUM<span className="brand-light">CREW</span>
          </span>
        </Link>
        <button
          className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav
          id="primary-navigation"
          className={`primary-nav ${menuOpen ? "is-open" : ""}`}
          aria-label="Primary navigation"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) => (isActive ? "is-active" : "")}
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink className="nav-cta" to="/join">
            Join Us <span aria-hidden="true">↗</span>
          </NavLink>
        </nav>
      </header>

      <main id="main-content">{children}</main>

      <footer className="site-footer section-shell">
        <div className="footer-top">
          <Link className="brand" to="/">
            <img src={markUrl} alt="" width="32" height="32" />
            <span>
              QUANTUM<span className="brand-light">CREW</span>
            </span>
          </Link>
          <p>Think beyond boundaries. Build beyond expectations.</p>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} QUANTUM CREW</span>
          <span>LEARN — BUILD — EVOLVE</span>
          <div className="footer-links">
            <a href="mailto:quantum.crew07@gmail.com">EMAIL</a>
            <a
              href="https://quantumcrew.in/"
              target="_blank"
              rel="noopener noreferrer"
            >
              WEBSITE ↗
            </a>
            <a
              href="https://github.com/vijayant930-cmyk/Quantum-Crew"
              target="_blank"
              rel="noopener noreferrer"
            >
              GITHUB ↗
            </a>
            <a
              href="https://quantumcrew.in/admin/login"
              rel="noopener noreferrer"
            >
              FOUNDER LOGIN ↗
            </a>
            <a
              href="https://www.instagram.com/quantumcrew.in"
              target="_blank"
              rel="noopener noreferrer"
            >
              INSTAGRAM ↗
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
