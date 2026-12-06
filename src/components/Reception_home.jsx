import { useState, useEffect } from "react";
import axios from "axios";
import API_BASE_URL from "../api";
import {
  LuCircleAlert,
  LuBuilding2,
  LuCalendarCheck2,
  LuCalendarPlus,
  LuCircleCheck,
  LuSearch,
  LuStethoscope,
  LuUsers,
} from "react-icons/lu";
import "../Reception.css";

function ReceptionHome() {
  const [depData, setDepData] = useState([]);
  const [doctorData, setDoctorData] = useState([]);
  const [patientData, setPatientData] = useState([]);
  const [search, setSearch] = useState("");

  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    petient_name: "",
    phone: "",
    age: "",
    gender: "",
    department: "",
    dr: "",
    date: "",
  });

  /* ---------------- Departments ---------------- */

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/api/dep_data/`)
      .then((res) => {
        setDepData(res.data);
      })
      .catch((err) => console.log(err));
  }, []);

  /* ---------------- Patients ---------------- */

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/api/booked_petients/`)
      .then((res) => {
        setPatientData(res.data);
      })
      .catch((err) => console.log(err));
  }, []);

  /* ---------------- Doctors by Department ---------------- */

  useEffect(() => {
    if (!formData.department) {
      setDoctorData([]);
      return;
    }

    axios
      .post(`${API_BASE_URL}/api/dep_id/`, {
        department: formData.department,
      })
      .then((res) => {
        setDoctorData(res.data);
      })
      .catch((err) => console.log(err));
  }, [formData.department]);

  /* ---------------- Input Change ---------------- */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* ---------------- Validation ---------------- */

  const validate = () => {
    let newErrors = {};

    if (!formData.petient_name.trim()) {
      newErrors.petient_name = "Patient name is required";
    }

    if (!formData.phone || formData.phone.length !== 10) {
      newErrors.phone = "Enter a valid phone number";
    }

    if (!formData.age) {
      newErrors.age = "Age is required";
    }

    if (!formData.gender) {
      newErrors.gender = "Select gender";
    }

    if (!formData.department) {
      newErrors.department = "Select department";
    }

    if (!formData.dr) {
      newErrors.dr = "Select doctor";
    }

    if (!formData.date) {
      newErrors.date = "Select appointment date";
    }

    return newErrors;
  };

  /* ---------------- Submit ---------------- */

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    axios
      .post(`${API_BASE_URL}/api/patient_booking/`, formData)
      .then((res) => {
        setIsError(false);
        setMessage("Appointment Booked Successfully");

        setPatientData((prev) => [...prev, res.data]);

        setFormData({
          petient_name: "",
          phone: "",
          age: "",
          gender: "",
          department: "",
          dr: "",
          date: "",
        });
      })
      .catch((err) => {
        console.log(err);
        setIsError(true);
        setMessage("Booking Failed");
      });
  };

  const filteredPatients = patientData.filter((patient) => {
    const q = search.toLowerCase();
    return (
      (patient.petient_name || "").toLowerCase().includes(q) ||
      (patient.doctor || "").toLowerCase().includes(q) ||
      (patient.dep || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="cf-page">
      {/* Header */}
      <header className="cf-page-header">
        <div>
          <span className="cf-eyebrow">Front Desk Operations</span>
          <h1 className="cf-page-title">Reception Dashboard</h1>
          <p className="cf-page-subtitle">
            Register walk-in or scheduled patients, assign doctors, and monitor
            daily queue traffic.
          </p>
        </div>

        <a href="#appointment" className="cf-btn cf-btn-primary">
          <LuCalendarPlus />
          <span>Book Appointment</span>
        </a>
      </header>

      {/* KPI Strip */}
      <section className="cf-kpi-grid cf-kpi-grid-3">
        <div className="cf-kpi-card">
          <div className="cf-kpi-top">
            <span className="cf-kpi-label">Total Patients</span>
            <span className="cf-kpi-icon">
              <LuUsers />
            </span>
          </div>
          <div className="cf-kpi-value">{patientData.length}</div>
          <div className="cf-kpi-meta">Active appointment bookings</div>
        </div>

        <div className="cf-kpi-card">
          <div className="cf-kpi-top">
            <span className="cf-kpi-label">Departments</span>
            <span className="cf-kpi-icon">
              <LuBuilding2 />
            </span>
          </div>
          <div className="cf-kpi-value">{depData.length}</div>
          <div className="cf-kpi-meta">Available clinical specialties</div>
        </div>

        <div className="cf-kpi-card">
          <div className="cf-kpi-top">
            <span className="cf-kpi-label">Available Doctors</span>
            <span className="cf-kpi-icon">
              <LuStethoscope />
            </span>
          </div>
          <div className="cf-kpi-value">{doctorData.length}</div>
          <div className="cf-kpi-meta">
            {formData.department
              ? "Doctors in selected department"
              : "Select a department below"}
          </div>
        </div>
      </section>

      {/* Appointment Booking Form */}
      <section id="appointment" className="cf-card">
        <div className="cf-card-header">
          <div>
            <h2 className="cf-card-title">New Patient Appointment</h2>
            <p className="cf-card-subtitle">
              Fill patient intake details and choose a department to list
              available doctors.
            </p>
          </div>
          <span className="cf-badge cf-badge-teal">
            <LuCalendarCheck2 />
            <span>Direct Scheduling</span>
          </span>
        </div>

        <div className="cf-card-body">
          {message && (
            <div
              className={`cf-alert ${
                isError ? "cf-alert-danger" : "cf-alert-success"
              }`}
              style={{ marginBottom: "18px" }}
            >
              {isError ? <LuCircleAlert /> : <LuCircleCheck />}
              <span>{message}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div className="cf-form-grid">
              <div className="cf-field">
                <label className="cf-label">Patient Name</label>
                <input
                  className="cf-input"
                  type="text"
                  name="petient_name"
                  value={formData.petient_name}
                  onChange={handleChange}
                  placeholder="Enter patient name"
                />
                {errors.petient_name && (
                  <span className="cf-field-error">{errors.petient_name}</span>
                )}
              </div>

              <div className="cf-field">
                <label className="cf-label">Phone Number</label>
                <input
                  className="cf-input"
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                />
                {errors.phone && (
                  <span className="cf-field-error">{errors.phone}</span>
                )}
              </div>

              <div className="cf-field">
                <label className="cf-label">Age</label>
                <input
                  className="cf-input"
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="Age in years"
                />
                {errors.age && (
                  <span className="cf-field-error">{errors.age}</span>
                )}
              </div>

              <div className="cf-field">
                <label className="cf-label">Gender</label>
                <select
                  className="cf-select"
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                >
                  <option value="">Choose Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
                {errors.gender && (
                  <span className="cf-field-error">{errors.gender}</span>
                )}
              </div>

              <div className="cf-field">
                <label className="cf-label">Department</label>
                <select
                  className="cf-select"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                >
                  <option value="">Select Department</option>
                  {depData.map((dep) => (
                    <option key={dep.id} value={dep.id}>
                      {dep.dep_name}
                    </option>
                  ))}
                </select>
                {errors.department && (
                  <span className="cf-field-error">{errors.department}</span>
                )}
              </div>

              <div className="cf-field">
                <label className="cf-label">Doctor</label>
                <select
                  className="cf-select"
                  name="dr"
                  value={formData.dr}
                  onChange={handleChange}
                >
                  <option value="">
                    {formData.department
                      ? "Select Doctor"
                      : "Select a department first"}
                  </option>
                  {doctorData.map((doctor) => (
                    <option key={doctor.id} value={doctor.id}>
                      {doctor.name}
                    </option>
                  ))}
                </select>
                {errors.dr && (
                  <span className="cf-field-error">{errors.dr}</span>
                )}
              </div>

              <div className="cf-field">
                <label className="cf-label">Appointment Date</label>
                <input
                  className="cf-input"
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                />
                {errors.date && (
                  <span className="cf-field-error">{errors.date}</span>
                )}
              </div>
            </div>

            <div className="reception-form-actions">
              <button type="submit" className="cf-btn cf-btn-primary cf-btn-lg">
                <LuCalendarPlus />
                <span>Confirm Appointment</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Patient Queue Table */}
      <section id="patients" className="reception-section">
        <div className="reception-section-head">
          <div>
            <h2>Patient Appointments</h2>
            <p>Live register of registered patient visits</p>
          </div>

          <div className="cf-search-wrap">
            <LuSearch className="cf-search-icon" />
            <input
              type="text"
              className="cf-search-input"
              placeholder="Search patient, doctor, or department..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="cf-table-card">
          <div className="cf-table-scroll">
            <table className="cf-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Patient Name</th>
                  <th>Doctor</th>
                  <th>Department</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.length > 0 ? (
                  filteredPatients.map((patient) => (
                    <tr key={patient.id}>
                      <td className="cf-mono">#{patient.id}</td>
                      <td>
                        <strong>{patient.petient_name}</strong>
                      </td>
                      <td>{patient.doctor}</td>
                      <td>
                        <span className="cf-badge cf-badge-teal">
                          {patient.dep}
                        </span>
                      </td>
                      <td className="cf-mono">{patient.date}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5">
                      <div className="cf-empty">
                        <div className="cf-empty-icon">
                          <LuUsers />
                        </div>
                        <h3>No Patient Records Found</h3>
                        <p>Booked appointments will appear in this register.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Hospital Departments Reference */}
      <section id="departments" className="reception-section">
        <div className="reception-section-head">
          <div>
            <h2>Hospital Departments</h2>
            <p>Clinical units available for appointment referrals</p>
          </div>
        </div>

        <div className="reception-dept-grid">
          {depData.map((dep) => (
            <article className="reception-dept-card" key={dep.id}>
              <div className="reception-dept-media">
                <img
                  src={`${API_BASE_URL}${dep.dep_image}`}
                  alt={dep.dep_name}
                />
              </div>
              <div className="reception-dept-body">
                <h3>{dep.dep_name}</h3>
                <p>{dep.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ReceptionHome;
