import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import API_BASE_URL from "../api";
import {
  LuCircleAlert,
  LuCalendarCheck2,
  LuCircleCheck,
  LuClipboardList,
  LuFilePlus2,
  LuStethoscope,
} from "react-icons/lu";
import "../DoctorDashboard.css";

function DoctorDashboard() {
  const doctor = localStorage.getItem("doctor_name");
  const doctor_id = localStorage.getItem("doctor_id");

  const [appointments, setAppointments] = useState([]);
  const [inputFields, setInputFields] = useState({});
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/api/dr_apoinments/${doctor_id}/`)
      .then((res) => setAppointments(res.data))
      .catch((err) => console.log(err));
  }, [doctor_id]);

  const handleChange = (e, appointmentId) => {
    setInputFields((prev) => ({
      ...prev,
      [appointmentId]: {
        ...prev[appointmentId],
        [e.target.name]: e.target.value,
      },
    }));
  };

  const handleSubmit = (e, appointment) => {
    e.preventDefault();

    const values = inputFields[appointment.id];

    if (!values?.medicine || !values?.notes) {
      alert("Please fill all fields");
      return;
    }

    const backendData = {
      appointment: appointment.id,
      doctor: doctor_id,
      patient_name: appointment.petient_name,
      medicine: values.medicine,
      notes: values.notes,
    };

    axios
      .post(`${API_BASE_URL}/api/prescription/`, backendData)
      .then(() => {
        setIsError(false);
        setMessage(`Prescription Added for ${appointment.petient_name}`);

        setInputFields((prev) => ({
          ...prev,
          [appointment.id]: {
            medicine: "",
            notes: "",
          },
        }));
      })
      .catch(() => {
        setIsError(true);
        setMessage("Failed to Save Prescription");
      });
  };

  return (
    <div className="cf-page">
      <header className="cf-page-header">
        <div>
          <span className="cf-eyebrow">Physician Workspace</span>
          <h1 className="cf-page-title">Welcome, Dr. {doctor}</h1>
          <p className="cf-page-subtitle">
            Review assigned patient consultations and issue prescriptions.
          </p>
        </div>

        <div className="cf-header-actions">
          <span className="cf-badge cf-badge-teal">
            <LuCalendarCheck2 />
            <span>{appointments.length} Assigned Today</span>
          </span>
          <Link to="/presc" className="cf-btn cf-btn-secondary">
            <LuClipboardList />
            <span>Prescription History</span>
          </Link>
        </div>
      </header>

      {message && (
        <div
          className={`cf-alert ${
            isError ? "cf-alert-danger" : "cf-alert-success"
          }`}
          role="status"
        >
          {isError ? <LuCircleAlert /> : <LuCircleCheck />}
          <span>{message}</span>
        </div>
      )}

      {appointments.length === 0 ? (
        <div className="cf-card">
          <div className="cf-empty">
            <div className="cf-empty-icon">
              <LuStethoscope />
            </div>
            <h3>No Appointments Found</h3>
            <p>No patients are currently assigned to your queue today.</p>
          </div>
        </div>
      ) : (
        <div className="doctor-queue-grid">
          {appointments.map((appointment) => (
            <article className="doctor-appt-card" key={appointment.id}>
              <div className="doctor-appt-head">
                <div className="doctor-appt-patient">
                  <div className="doctor-patient-avatar">
                    {(appointment.petient_name || "P").charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3>{appointment.petient_name}</h3>
                    <span>Consultation Visit</span>
                  </div>
                </div>
                <span className="cf-badge cf-badge-neutral">
                  #{appointment.id}
                </span>
              </div>

              <div className="doctor-meta-grid">
                <div className="doctor-meta-item">
                  <span className="doctor-meta-label">Age</span>
                  <span className="doctor-meta-value">
                    {appointment.age} yrs
                  </span>
                </div>
                <div className="doctor-meta-item">
                  <span className="doctor-meta-label">Gender</span>
                  <span className="doctor-meta-value">{appointment.gender}</span>
                </div>
                <div className="doctor-meta-item">
                  <span className="doctor-meta-label">Department</span>
                  <span className="doctor-meta-value">{appointment.dep}</span>
                </div>
                <div className="doctor-meta-item">
                  <span className="doctor-meta-label">Date</span>
                  <span className="doctor-meta-value cf-mono">
                    {appointment.date}
                  </span>
                </div>
              </div>

              <form
                className="doctor-rx-form"
                onSubmit={(e) => handleSubmit(e, appointment)}
              >
                <div className="cf-field">
                  <label className="cf-label">Prescribed Medicine</label>
                  <input
                    className="cf-input"
                    type="text"
                    name="medicine"
                    placeholder="e.g. Amoxicillin 500mg, Paracetamol"
                    value={inputFields[appointment.id]?.medicine || ""}
                    onChange={(e) => handleChange(e, appointment.id)}
                  />
                </div>

                <div className="cf-field">
                  <label className="cf-label">Dosage & Clinical Notes</label>
                  <textarea
                    className="cf-textarea"
                    rows="3"
                    name="notes"
                    placeholder="Dosage instructions, duration, and follow-up advice..."
                    value={inputFields[appointment.id]?.notes || ""}
                    onChange={(e) => handleChange(e, appointment.id)}
                  />
                </div>

                <button type="submit" className="cf-btn cf-btn-primary">
                  <LuFilePlus2 />
                  <span>Save Prescription</span>
                </button>
              </form>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default DoctorDashboard;
