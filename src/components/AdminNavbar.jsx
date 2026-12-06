import { Link, Outlet, useLocation } from "react-router-dom";
import { useState } from "react";
import {
  LuActivity,
  LuBuilding2,
  LuCalendarCheck2,
  LuClipboardList,
  LuFolderPlus,
  LuLayoutDashboard,
  LuLogOut,
  LuMenu,
  LuPill,
  LuCirclePlus,
  LuStethoscope,
  LuUserMinus,
  LuUserPlus,
  LuUsers,
  LuX,
} from "react-icons/lu";
import "../AdminNav.css";

function AdminNavbar() {
  const role = localStorage.getItem("role");
  const doctorName = localStorage.getItem("doctor_name");
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState(false);

  const logout = () => {
    localStorage.clear();
    window.location.reload();
  };

  const closeMenu = () => setOpenMenu(false);

  const isActive = (targetPath) => {
    const normalized = targetPath.startsWith("/") ? targetPath : `/${targetPath}`;
    if (normalized === "/") {
      return location.pathname === "/";
    }
    return location.pathname === normalized;
  };

  const roleLabels = {
    admin: "Administration",
    doctor: "Physician Workspace",
    pharmacist: "Pharmacy & Inventory",
    receptionist: "Front Desk Reception",
  };

  const displayName =
    role === "doctor" && doctorName
      ? `Dr. ${doctorName}`
      : role === "admin"
      ? "Hospital Admin"
      : role === "pharmacist"
      ? "Chief Pharmacist"
      : "Reception Desk";

  const avatarInitial = displayName.charAt(0).toUpperCase();

  return (
    <div className="staff-shell">
      {/* Mobile Header */}
      <header className="staff-mobile-bar">
        <div className="staff-mobile-brand">
          <div className="staff-brand-mark">
            <LuActivity />
          </div>
          <span>CareFlow</span>
        </div>

        <button
          type="button"
          className="staff-menu-trigger"
          onClick={() => setOpenMenu(!openMenu)}
          aria-label="Toggle navigation menu"
        >
          <LuMenu />
        </button>
      </header>

      {/* Mobile Overlay */}
      <div
        className={`staff-backdrop ${openMenu ? "is-open" : ""}`}
        onClick={closeMenu}
      />

      {/* Sidebar */}
      <aside className={`staff-sidebar ${openMenu ? "is-open" : ""}`}>
        <div className="staff-sidebar-header">
          <div className="staff-brand">
            <div className="staff-brand-mark">
              <LuActivity />
            </div>
            <div className="staff-brand-text">
              <strong>CareFlow</strong>
              <span>{roleLabels[role] || "Clinical Portal"}</span>
            </div>
          </div>

          <button
            type="button"
            className="cf-icon-btn staff-close-btn"
            onClick={closeMenu}
            aria-label="Close navigation menu"
          >
            <LuX />
          </button>
        </div>

        <nav className="staff-nav-scroll">
          {role === "admin" && (
            <>
              <div>
                <div className="staff-nav-group-label">Overview</div>
                <div className="staff-nav-list">
                  <Link
                    to="/"
                    onClick={closeMenu}
                    className={`staff-nav-link ${isActive("/") ? "is-active" : ""}`}
                  >
                    <LuLayoutDashboard />
                    <span>Dashboard</span>
                  </Link>
                  <Link
                    to="doctors"
                    onClick={closeMenu}
                    className={`staff-nav-link ${isActive("/doctors") ? "is-active" : ""}`}
                  >
                    <LuStethoscope />
                    <span>Doctors List</span>
                  </Link>
                  <Link
                    to="dep"
                    onClick={closeMenu}
                    className={`staff-nav-link ${isActive("/dep") ? "is-active" : ""}`}
                  >
                    <LuBuilding2 />
                    <span>Departments</span>
                  </Link>
                  <Link
                    to="patient"
                    onClick={closeMenu}
                    className={`staff-nav-link ${isActive("/patient") ? "is-active" : ""}`}
                  >
                    <LuUsers />
                    <span>Patients</span>
                  </Link>
                </div>
              </div>

              <div>
                <div className="staff-nav-group-label">Directory Actions</div>
                <div className="staff-nav-list">
                  <Link
                    to="addDr"
                    onClick={closeMenu}
                    className={`staff-nav-link ${isActive("/addDr") ? "is-active" : ""}`}
                  >
                    <LuUserPlus />
                    <span>Add Doctor</span>
                  </Link>
                  <Link
                    to="addDep"
                    onClick={closeMenu}
                    className={`staff-nav-link ${isActive("/addDep") ? "is-active" : ""}`}
                  >
                    <LuFolderPlus />
                    <span>Add Department</span>
                  </Link>
                  <Link
                    to="deldr"
                    onClick={closeMenu}
                    className={`staff-nav-link ${isActive("/deldr") ? "is-active" : ""}`}
                  >
                    <LuUserMinus />
                    <span>Remove Doctor</span>
                  </Link>
                </div>
              </div>
            </>
          )}

          {role === "doctor" && (
            <div>
              <div className="staff-nav-group-label">Clinical</div>
              <div className="staff-nav-list">
                <Link
                  to="/"
                  onClick={closeMenu}
                  className={`staff-nav-link ${isActive("/") ? "is-active" : ""}`}
                >
                  <LuLayoutDashboard />
                  <span>Appointments</span>
                </Link>
                <Link
                  to="presc"
                  onClick={closeMenu}
                  className={`staff-nav-link ${isActive("/presc") ? "is-active" : ""}`}
                >
                  <LuClipboardList />
                  <span>Prescription History</span>
                </Link>
              </div>
            </div>
          )}

          {role === "pharmacist" && (
            <div>
              <div className="staff-nav-group-label">Pharmacy</div>
              <div className="staff-nav-list">
                <Link
                  to="/"
                  onClick={closeMenu}
                  className={`staff-nav-link ${isActive("/") ? "is-active" : ""}`}
                >
                  <LuPill />
                  <span>Inventory & Billing</span>
                </Link>
                <Link
                  to="med_add"
                  onClick={closeMenu}
                  className={`staff-nav-link ${isActive("/med_add") ? "is-active" : ""}`}
                >
                  <LuCirclePlus />
                  <span>Add Medicine</span>
                </Link>
                <Link
                  to="pres"
                  onClick={closeMenu}
                  className={`staff-nav-link ${isActive("/pres") ? "is-active" : ""}`}
                >
                  <LuClipboardList />
                  <span>Prescriptions</span>
                </Link>
              </div>
            </div>
          )}

          {role === "receptionist" && (
            <div>
              <div className="staff-nav-group-label">Front Desk</div>
              <div className="staff-nav-list">
                <Link
                  to="/"
                  onClick={closeMenu}
                  className={`staff-nav-link ${isActive("/") ? "is-active" : ""}`}
                >
                  <LuLayoutDashboard />
                  <span>Dashboard</span>
                </Link>
                <a
                  href="#appointment"
                  onClick={closeMenu}
                  className="staff-nav-link"
                >
                  <LuCalendarCheck2 />
                  <span>Book Appointment</span>
                </a>
                <a
                  href="#patients"
                  onClick={closeMenu}
                  className="staff-nav-link"
                >
                  <LuUsers />
                  <span>Patient Queue</span>
                </a>
                <a
                  href="#departments"
                  onClick={closeMenu}
                  className="staff-nav-link"
                >
                  <LuBuilding2 />
                  <span>Departments</span>
                </a>
              </div>
            </div>
          )}
        </nav>

        <div className="staff-sidebar-footer">
          <div className="staff-user-chip">
            <div className="staff-user-avatar">{avatarInitial}</div>
            <div className="staff-user-meta">
              <strong>{displayName}</strong>
              <span>{role}</span>
            </div>
          </div>

          <button type="button" onClick={logout} className="staff-logout-btn">
            <LuLogOut />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Page Outlet */}
      <main className="staff-main">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminNavbar;
