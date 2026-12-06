import { useState, useEffect } from "react";
import axios from "axios";
import API_BASE_URL from "../api";
import { LuSearch, LuUsers } from "react-icons/lu";

function PetientData() {
  const [petient_data, setPetient] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/api/booked_petients/`)
      .then((res) => setPetient(res.data))
      .catch((err) => console.log(err));
  }, []);

  const filteredPatients = petient_data.filter((s) => {
    const q = search.toLowerCase();
    return (
      (s.petient_name || "").toLowerCase().includes(q) ||
      (s.doctor || "").toLowerCase().includes(q) ||
      (s.dep || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="cf-page">
      <header className="cf-page-header">
        <div>
          <span className="cf-eyebrow">Appointments</span>
          <h1 className="cf-page-title">Patient List</h1>
          <p className="cf-page-subtitle">
            Complete register of booked patient appointments across all departments.
          </p>
        </div>

        <span className="cf-badge cf-badge-teal">
          Total Bookings: {petient_data.length}
        </span>
      </header>

      <div className="cf-toolbar">
        <div className="cf-search-wrap">
          <LuSearch className="cf-search-icon" />
          <input
            type="text"
            className="cf-search-input"
            placeholder="Search by patient, doctor, or department..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <span className="cf-badge cf-badge-neutral">
          Showing {filteredPatients.length} records
        </span>
      </div>

      <div className="cf-table-card">
        <div className="cf-table-scroll">
          {filteredPatients.length === 0 ? (
            <div className="cf-empty">
              <div className="cf-empty-icon">
                <LuUsers />
              </div>
              <h3>No patient records found</h3>
              <p>Scheduled appointments will be displayed here.</p>
            </div>
          ) : (
            <table className="cf-table">
              <thead>
                <tr>
                  <th>Patient ID</th>
                  <th>Name</th>
                  <th>Doctor</th>
                  <th>Department</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.map((s) => (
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
    </div>
  );
}

export default PetientData;
