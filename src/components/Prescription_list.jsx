import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import API_BASE_URL from "../api";
import { LuArrowLeft, LuClipboardList, LuPill, LuSearch } from "react-icons/lu";
import "../Prescreption_list.css";

function PrescriptionList() {
  const [search, setSearch] = useState("");
  const [prescriptions, setPrescriptions] = useState([]);

  const fetchPrescriptions = useCallback(() => {
    axios
      .get(`${API_BASE_URL}/api/prescriptionlist/?search=${search}`)
      .then((res) => setPrescriptions(res.data))
      .catch((err) => console.log(err));
  }, [search]);

  useEffect(() => {
    fetchPrescriptions();
  }, [fetchPrescriptions]);

  return (
    <div className="cf-page">
      <header className="cf-page-header">
        <div>
          <span className="cf-eyebrow">Dispensing Queue</span>
          <h1 className="cf-page-title">Doctor Prescriptions</h1>
          <p className="cf-page-subtitle">
            View and verify all physician prescription orders for dispensing.
          </p>
        </div>

        <Link to="/" className="cf-btn cf-btn-secondary">
          <LuArrowLeft />
          <span>Back to Inventory</span>
        </Link>
      </header>

      <div className="cf-toolbar">
        <div className="cf-search-wrap">
          <LuSearch className="cf-search-icon" />
          <input
            className="cf-search-input"
            type="text"
            placeholder="Search patient name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <span className="cf-badge cf-badge-neutral">
          {prescriptions.length} Prescriptions
        </span>
      </div>

      <div className="cf-table-card">
        <div className="cf-table-scroll">
          <table className="cf-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Patient</th>
                <th>Prescribing Doctor</th>
                <th>Medicine</th>
              </tr>
            </thead>
            <tbody>
              {prescriptions.length === 0 ? (
                <tr>
                  <td colSpan="4">
                    <div className="cf-empty">
                      <div className="cf-empty-icon">
                        <LuClipboardList />
                      </div>
                      <h3>No Prescriptions Found</h3>
                      <p>Doctor prescription orders will appear here.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                prescriptions.map((p) => (
                  <tr key={p.id}>
                    <td className="cf-mono">#{p.id}</td>
                    <td>
                      <strong>{p.patient_name}</strong>
                    </td>
                    <td>Dr. {p.doctor_name}</td>
                    <td>
                      <span className="cf-badge cf-badge-teal pres-med-pill">
                        <LuPill />
                        <span>{p.medicine}</span>
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default PrescriptionList;
