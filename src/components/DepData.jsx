import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import API_BASE_URL from "../api";
import {
  LuBuilding2,
  LuFolderMinus,
  LuFolderPlus,
  LuSearch,
} from "react-icons/lu";
import "../AdminDashboard.css";

function DepData() {
  const [dep_data, setDepartment] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/api/dep_data/`)
      .then((res) => setDepartment(res.data))
      .catch((err) => console.log(err));
  }, []);

  const filteredDeps = dep_data.filter((dep) => {
    const q = search.toLowerCase();
    return (
      (dep.dep_name || "").toLowerCase().includes(q) ||
      (dep.description || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="cf-page">
      <header className="cf-page-header">
        <div>
          <span className="cf-eyebrow">Clinical Units</span>
          <h1 className="cf-page-title">Hospital Departments</h1>
          <p className="cf-page-subtitle">
            {dep_data.length} active medical departments providing specialized care.
          </p>
        </div>

        <div className="cf-header-actions">
          <Link to="/addDep" className="cf-btn cf-btn-primary">
            <LuFolderPlus />
            <span>Add Department</span>
          </Link>
          <Link to="/deldep" className="cf-btn cf-btn-danger-outline">
            <LuFolderMinus />
            <span>Remove Department</span>
          </Link>
        </div>
      </header>

      <div className="cf-toolbar">
        <div className="cf-search-wrap">
          <LuSearch className="cf-search-icon" />
          <input
            type="text"
            className="cf-search-input"
            placeholder="Search departments..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <span className="cf-badge cf-badge-neutral">
          Showing {filteredDeps.length} of {dep_data.length}
        </span>
      </div>

      {filteredDeps.length === 0 ? (
        <div className="cf-card">
          <div className="cf-empty">
            <div className="cf-empty-icon">
              <LuBuilding2 />
            </div>
            <h3>No departments found</h3>
            <p>Add a new hospital department or adjust your search filter.</p>
          </div>
        </div>
      ) : (
        <div className="cf-directory-grid" id="dep">
          {filteredDeps.map((s) => (
            <article className="cf-doctor-card" key={s.id}>
              <div className="cf-doctor-media">
                <img
                  src={`${API_BASE_URL}${s.dep_image}`}
                  alt={s.dep_name}
                />
              </div>
              <div className="cf-doctor-body">
                <h3>{s.dep_name}</h3>
                <p className="cf-dept-desc">{s.description}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default DepData;
