import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import API_BASE_URL from "../api";
import {
  LuArrowRight,
  LuBuilding2,
  LuCalendarCheck2,
  LuFolderMinus,
  LuFolderPlus,
  LuStethoscope,
  LuUserCheck,
  LuUserMinus,
  LuUserPlus,
  LuUsers,
} from "react-icons/lu";
import "../AdminDashboard.css";

function AdminDashboard() {
  const [dr_data, add_dr] = useState([]);
  const [dep_data, setDepartment] = useState([]);
  const [petient_data, setPetient] = useState([]);

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/api/dr_data/`)
      .then((res) => add_dr(res.data))
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/api/dep_data/`)
      .then((res) => setDepartment(res.data))
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/api/booked_petients/`)
      .then((res) => setPetient(res.data))
      .catch((err) => console.log(err));
  }, []);

  var dr_count = dr_data.length;
  var dep_count = dep_data.length;
  var petient_count = petient_data.length;

  return (
    <div className="cf-page">
      {/* Header */}
      <header className="cf-page-header">
        <div>
          <span className="cf-eyebrow">Hospital Administration</span>
          <h1 className="cf-page-title">Operations Overview</h1>
          <p className="cf-page-subtitle">
            Monitor daily appointments, active physicians, and hospital departments.
          </p>
        </div>

        <div className="cf-header-actions">
          <Link to="/addDr" className="cf-btn cf-btn-primary">
            <LuUserPlus />
            <span>Add Doctor</span>
          </Link>
          <Link to="/addDep" className="cf-btn cf-btn-secondary">
            <LuFolderPlus />
            <span>Add Department</span>
          </Link>
        </div>
      </header>

      {/* KPI Cards */}
      <section className="cf-kpi-grid">
        <div className="cf-kpi-card">
          <div className="cf-kpi-top">
            <span className="cf-kpi-label">Today's Appointments</span>
            <span className="cf-kpi-icon">
              <LuCalendarCheck2 />
            </span>
          </div>
          <div className="cf-kpi-value">{petient_count}</div>
          <div className="cf-kpi-meta">Scheduled patient bookings</div>
        </div>

        <div className="cf-kpi-card">
          <div className="cf-kpi-top">
            <span className="cf-kpi-label">Active Doctors</span>
            <span className="cf-kpi-icon">
              <LuStethoscope />
            </span>
          </div>
          <div className="cf-kpi-value">{dr_count}</div>
          <div className="cf-kpi-meta">Registered medical specialists</div>
        </div>

        <div className="cf-kpi-card">
          <div className="cf-kpi-top">
            <span className="cf-kpi-label">Departments</span>
            <span className="cf-kpi-icon">
              <LuBuilding2 />
            </span>
          </div>
          <div className="cf-kpi-value">{dep_count}</div>
          <div className="cf-kpi-meta">Clinical units available</div>
        </div>

        <div className="cf-kpi-card">
          <div className="cf-kpi-top">
            <span className="cf-kpi-label">Operational Status</span>
            <span className="cf-kpi-icon">
              <LuUserCheck />
            </span>
          </div>
          <div className="cf-kpi-value">Active</div>
          <div className="cf-kpi-meta">Reception, Doctor & Pharmacy online</div>
        </div>
      </section>

      {/* Main Grid: Recent Appointments + Quick Directory Actions */}
      <section className="admin-overview-grid">
        <div className="cf-table-card">
          <div className="cf-card-header">
            <div>
              <h2 className="cf-card-title">Recent Patient Appointments</h2>
              <p className="cf-card-subtitle">
                Latest bookings across all hospital departments
              </p>
            </div>
            <Link to="/patient" className="cf-btn cf-btn-secondary cf-btn-sm">
              <span>View All</span>
              <LuArrowRight />
            </Link>
          </div>

          <div className="cf-table-scroll">
            {petient_data.length === 0 ? (
              <div className="cf-empty">
                <div className="cf-empty-icon">
                  <LuUsers />
                </div>
                <h3>No appointments booked</h3>
                <p>Booked patients will appear here as they register.</p>
              </div>
            ) : (
              <table className="cf-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Patient</th>
                    <th>Doctor</th>
                    <th>Department</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {petient_data.slice(0, 6).map((s) => (
                    <tr key={s.id}>
                      <td className="cf-mono">#{s.id}</td>
                      <td>
                        <strong>{s.petient_name}</strong>
                      </td>
                      <td>{s.doctor}</td>
                      <td>
                        <span className="cf-badge cf-badge-teal">{s.dep}</span>
                      </td>
                      <td className="cf-mono">{s.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        <div className="cf-card">
          <div className="cf-card-header">
            <div>
              <h2 className="cf-card-title">Management Actions</h2>
              <p className="cf-card-subtitle">Quick access to hospital records</p>
            </div>
          </div>

          <div className="admin-quick-list">
            <Link to="/doctors" className="admin-quick-item">
              <div className="admin-quick-left">
                <span className="admin-quick-icon">
                  <LuStethoscope />
                </span>
                <div className="admin-quick-text">
                  <strong>Doctors Directory</strong>
                  <span>View {dr_count} registered specialists</span>
                </div>
              </div>
              <LuArrowRight className="admin-quick-arrow" />
            </Link>

            <Link to="/dep" className="admin-quick-item">
              <div className="admin-quick-left">
                <span className="admin-quick-icon">
                  <LuBuilding2 />
                </span>
                <div className="admin-quick-text">
                  <strong>Departments</strong>
                  <span>Browse {dep_count} clinical departments</span>
                </div>
              </div>
              <LuArrowRight className="admin-quick-arrow" />
            </Link>

            <Link to="/patient" className="admin-quick-item">
              <div className="admin-quick-left">
                <span className="admin-quick-icon">
                  <LuUsers />
                </span>
                <div className="admin-quick-text">
                  <strong>Patient Appointments</strong>
                  <span>Inspect all scheduled visits</span>
                </div>
              </div>
              <LuArrowRight className="admin-quick-arrow" />
            </Link>

            <Link to="/deldr" className="admin-quick-item">
              <div className="admin-quick-left">
                <span className="admin-quick-icon is-danger">
                  <LuUserMinus />
                </span>
                <div className="admin-quick-text">
                  <strong>Remove Doctor</strong>
                  <span>Offboard a physician from directory</span>
                </div>
              </div>
              <LuArrowRight className="admin-quick-arrow" />
            </Link>

            <Link to="/deldep" className="admin-quick-item">
              <div className="admin-quick-left">
                <span className="admin-quick-icon is-danger">
                  <LuFolderMinus />
                </span>
                <div className="admin-quick-text">
                  <strong>Remove Department</strong>
                  <span>Archive a hospital department</span>
                </div>
              </div>
              <LuArrowRight className="admin-quick-arrow" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AdminDashboard;
