import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import API_BASE_URL from "../api";
import {
  LuSearch,
  LuStethoscope,
  LuUserMinus,
  LuUserPlus,
} from "react-icons/lu";
import "../AdminDashboard.css";

function DrData() {
  const [dr_data, add_dr] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/api/dr_data/`)
      .then((res) => add_dr(res.data))
      .catch((err) => console.log(err));
  }, []);

  const filteredDoctors = dr_data.filter((doc) => {
    const q = search.toLowerCase();
    return (
      (doc.name || "").toLowerCase().includes(q) ||
      (doc.dep || "").toLowerCase().includes(q) ||
      (doc.qualification || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="cf-page">
      <header className="cf-page-header">
        <div>
          <span className="cf-eyebrow">Medical Staff</span>
          <h1 className="cf-page-title">Doctors Directory</h1>
          <p className="cf-page-subtitle">
            {dr_data.length} registered physicians across hospital departments.
          </p>
        </div>

        <div className="cf-header-actions">
          <Link to="/addDr" className="cf-btn cf-btn-primary">
            <LuUserPlus />
            <span>Add Doctor</span>
          </Link>
          <Link to="/deldr" className="cf-btn cf-btn-danger-outline">
            <LuUserMinus />
            <span>Remove Doctor</span>
          </Link>
        </div>
      </header>

      <div className="cf-toolbar">
        <div className="cf-search-wrap">
          <LuSearch className="cf-search-icon" />
          <input
            type="text"
            className="cf-search-input"
            placeholder="Search by doctor name, department, or qualification..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <span className="cf-badge cf-badge-neutral">
          Showing {filteredDoctors.length} of {dr_data.length}
        </span>
      </div>

      {filteredDoctors.length === 0 ? (
        <div className="cf-card">
          <div className="cf-empty">
            <div className="cf-empty-icon">
              <LuStethoscope />
            </div>
            <h3>No doctors found</h3>
            <p>Try adjusting your search query or add a new doctor.</p>
          </div>
        </div>
      ) : (
        <div className="cf-directory-grid">
          {filteredDoctors.map((s) => (
            <article className="cf-doctor-card" key={s.id}>
              <div className="cf-doctor-media">
                <img
                  src={`${API_BASE_URL}${s.dr_img}`}
                  alt={s.name}
                />
              </div>
              <div className="cf-doctor-body">
                <div>
                  <span className="cf-badge cf-badge-teal">{s.dep}</span>
                </div>
                <h3>{s.name}</h3>
                <p className="cf-doctor-qual">{s.qualification}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default DrData;
