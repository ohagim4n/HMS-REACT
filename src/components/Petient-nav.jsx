import { useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import {
  LuActivity,
  LuCalendarPlus,
  LuHouse,
  LuLogIn,
  LuMenu,
  LuStethoscope,
  LuX,
} from "react-icons/lu";
import "../petient-nav.css";

function Petient_nav() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isDoctors = location.pathname === "/patient/doctors";
  const isHome = location.pathname === "/patient";

  const closeMobile = () => setMobileOpen(false);

  return (
    <div className="patient-shell">
      <nav className="patient-nav">
        <div className="patient-nav-inner">
          <Link to="/patient" className="patient-brand" onClick={closeMobile}>
            <div className="patient-brand-mark">
              <LuActivity />
            </div>
            <div className="patient-brand-text">
              <strong>CareFlow</strong>
              <span>Medical Center</span>
            </div>
          </Link>

          <ul className="patient-nav-links">
            <li>
              <Link
                to="/patient"
                className={`patient-nav-link ${isHome ? "is-active" : ""}`}
              >
                <LuHouse />
                <span>Home</span>
              </Link>
            </li>
            <li>
              <a href="/patient#about" className="patient-nav-link">
                <span>About</span>
              </a>
            </li>
            <li>
              <a href="/patient#department" className="patient-nav-link">
                <span>Departments</span>
              </a>
            </li>
            <li>
              <Link
                to="/patient/doctors"
                className={`patient-nav-link ${isDoctors ? "is-active" : ""}`}
              >
                <LuStethoscope />
                <span>Doctors</span>
              </Link>
            </li>
            <li>
              <a href="/patient#contact" className="patient-nav-link">
                <span>Contact</span>
              </a>
            </li>
          </ul>

          <div className="patient-nav-actions">
            <Link to="/" className="cf-btn cf-btn-secondary cf-btn-sm">
              <LuLogIn />
              <span>Staff Login</span>
            </Link>
            <a href="/patient#appointment" className="cf-btn cf-btn-primary cf-btn-sm">
              <LuCalendarPlus />
              <span>Book Appointment</span>
            </a>
          </div>

          <button
            type="button"
            className="cf-icon-btn patient-mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <LuX /> : <LuMenu />}
          </button>
        </div>

        <div className={`patient-mobile-drawer ${mobileOpen ? "is-open" : ""}`}>
          <Link
            to="/patient"
            className={`patient-nav-link ${isHome ? "is-active" : ""}`}
            onClick={closeMobile}
          >
            <LuHouse />
            <span>Home</span>
          </Link>
          <a
            href="/patient#department"
            className="patient-nav-link"
            onClick={closeMobile}
          >
            <span>Departments</span>
          </a>
          <Link
            to="/patient/doctors"
            className={`patient-nav-link ${isDoctors ? "is-active" : ""}`}
            onClick={closeMobile}
          >
            <LuStethoscope />
            <span>Doctors</span>
          </Link>
          <a
            href="/patient#appointment"
            className="cf-btn cf-btn-primary"
            onClick={closeMobile}
          >
            <LuCalendarPlus />
            <span>Book Appointment</span>
          </a>
          <Link to="/" className="cf-btn cf-btn-secondary" onClick={closeMobile}>
            <LuLogIn />
            <span>Staff Login</span>
          </Link>
        </div>
      </nav>

      <main className="patient-main">
        <Outlet />
      </main>
    </div>
  );
}

export default Petient_nav;
