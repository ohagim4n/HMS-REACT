import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import API_BASE_URL from "../api";
import { LuCalendarPlus, LuSearch, LuStethoscope } from "react-icons/lu";
import "../Home1.css";

function Doctors() {
  const [dr_data, add_dr] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedDep, setSelectedDep] = useState("All");

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/api/dr_data/`)
      .then((res) => add_dr(res.data))
      .catch((err) => console.log(err));
  }, []);

  const departments = [
    "All",
    ...Array.from(new Set(dr_data.map((d) => d.dep).filter(Boolean))),
  ];

  const filteredDoctors = dr_data.filter((doc) => {
    const matchesDep = selectedDep === "All" || doc.dep === selectedDep;
    const q = search.toLowerCase();
    const matchesSearch =
      (doc.name || "").toLowerCase().includes(q) ||
      (doc.dep || "").toLowerCase().includes(q) ||
      (doc.qualification || "").toLowerCase().includes(q);
    return matchesDep && matchesSearch;
  });

  return (
    <section className="pt-section" style={{ paddingTop: "40px" }}>
      <div className="pt-container">
        <div className="pt-section-head">
          <div>
            <span className="cf-eyebrow">Specialist Directory</span>
            <h2>Meet Our Expert Doctors</h2>
            <p>
              Browse board-certified physicians across every CareFlow department
              and book your outpatient visit.
            </p>
          </div>
          <a href="/patient#appointment" className="cf-btn cf-btn-primary">
            <LuCalendarPlus />
            <span>Book Appointment</span>
          </a>
        </div>

        <div className="pt-filter-row">
          <div className="cf-search-wrap">
            <LuSearch className="cf-search-icon" />
            <input
              type="text"
              className="cf-search-input"
              placeholder="Search doctor name, specialty, or degree..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="pt-pill-row">
            {departments.map((dep) => (
              <button
                key={dep}
                type="button"
                className={`pt-filter-pill ${
                  selectedDep === dep ? "is-active" : ""
                }`}
                onClick={() => setSelectedDep(dep)}
              >
                {dep}
              </button>
            ))}
          </div>
        </div>

        {filteredDoctors.length === 0 ? (
          <div className="cf-card">
            <div className="cf-empty">
              <div className="cf-empty-icon">
                <LuStethoscope />
              </div>
              <h3>No matching doctors found</h3>
              <p>Try clearing your search or selecting another department.</p>
            </div>
          </div>
        ) : (
          <div className="pt-card-grid">
            {filteredDoctors.map((s) => (
              <article className="pt-entity-card" key={s.id}>
                <div className="pt-entity-media">
                  <img
                    src={`${API_BASE_URL}${s.dr_img}`}
                    alt={s.name}
                  />
                </div>
                <div className="pt-entity-body">
                  <div>
                    <span className="cf-badge cf-badge-teal">
                      {s.dep} Specialist
                    </span>
                  </div>
                  <h3>{s.name}</h3>
                  <p>{s.qualification}</p>
                  <div className="pt-entity-footer">
                    <Link
                      to="/patient#appointment"
                      className="cf-btn cf-btn-secondary cf-btn-sm"
                    >
                      <LuCalendarPlus />
                      <span>Schedule Visit</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Doctors;
