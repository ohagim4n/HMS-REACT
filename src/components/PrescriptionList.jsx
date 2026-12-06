import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import API_BASE_URL from "../api";
import { LuArrowLeft, LuClipboardList, LuSearch } from "react-icons/lu";
import "../Prescriptionlist.css";

function Prescriptionlist() {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const doctor_id = localStorage.getItem("doctor_id");

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/doctor_prescriptions/${doctor_id}/`)
      .then((res) => {
        setPrescriptions(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, [doctor_id]);

  const filtered = prescriptions.filter((item) => {
    const q = search.toLowerCase();
    return (
      (item.patient_name || "").toLowerCase().includes(q) ||
      (item.medicine || "").toLowerCase().includes(q) ||
      (item.notes || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="cf-page">
      <header className="cf-page-header">
        <div>
          <span className="cf-eyebrow">Clinical Records</span>
          <h1 className="cf-page-title">Prescription History</h1>
          <p className="cf-page-subtitle">
            Complete archive of prescriptions issued under your consultation queue.
          </p>
        </div>

        <Link to="/" className="cf-btn cf-btn-secondary">
          <LuArrowLeft />
          <span>Back to Appointments</span>
        </Link>
      </header>

      <div className="cf-toolbar">
        <div className="cf-search-wrap">
          <LuSearch className="cf-search-icon" />
          <input
            type="text"
            className="cf-search-input"
            placeholder="Search patient, medicine, or notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <span className="cf-badge cf-badge-neutral">
          {filtered.length} Prescriptions
        </span>
      </div>

      {loading ? (
        <div className="cf-card">
          <div className="cf-empty">
            <h3>Loading prescription records...</h3>
            <p>Fetching your consultation history from the server.</p>
          </div>
        </div>
      ) : filtered.length === 0 ? (
        <div className="cf-card">
          <div className="cf-empty">
            <div className="cf-empty-icon">
              <LuClipboardList />
            </div>
            <h3>No Prescriptions Found</h3>
            <p>Issued prescriptions will appear here once recorded.</p>
          </div>
        </div>
      ) : (
        <div className="cf-table-card">
          <div className="cf-table-scroll">
            <table className="cf-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Patient</th>
                  <th>Medicine</th>
                  <th>Clinical Notes</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr key={item.id}>
                    <td className="cf-mono">#{item.id}</td>
                    <td>
                      <strong>{item.patient_name}</strong>
                    </td>
                    <td>
                      <span className="cf-badge cf-badge-teal">
                        {item.medicine}
                      </span>
                    </td>
                    <td className="rx-notes-cell">{item.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default Prescriptionlist;
