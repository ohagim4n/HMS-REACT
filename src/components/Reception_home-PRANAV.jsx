import { useState, useEffect } from "react";
import axios from "axios";
import "../Reception.css"

function ReceptionHome() {

  const [depData, setDepData] = useState([]);
  const [doctorData, setDoctorData] = useState([]);
  const [patientData, setPatientData] = useState([]);

  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    petient_name: "",
    phone: "",
    age: "",
    gender: "",
    department: "",
    dr: "",
    date: ""
  });

  /* ---------------- Departments ---------------- */

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/dep_data/")
      .then((res) => {
        setDepData(res.data);
      })
      .catch((err) => console.log(err));
  }, []);

  /* ---------------- Patients ---------------- */

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/booked_petients/")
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
      .post("http://127.0.0.1:8000/api/dep_id/", {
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
      .post(
        "http://127.0.0.1:8000/api/patient_booking/",
        formData
      )
      .then((res) => {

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
        setMessage("Booking Failed");
      });

  };

  return (
    <div className="reception-container">
            {/* ================= HERO SECTION ================= */}

      <section id="Home" className="reception-hero">

        <div className="hero-overlay">

          <h1>Reception Dashboard</h1>

          <p>
            Welcome to <span>CareFlow Hospital Management System</span>.
            Manage appointments, patients and departments easily.
          </p>

          <a href="#appointment">
            <button className="hero-btn">
              + Book Appointment
            </button>
          </a>

        </div>

      </section>

      {/* ================= DASHBOARD CARDS ================= */}

      <section className="dashboard-cards">

        <div className="dashboard-card">
          <h2>{patientData.length}</h2>
          <p>Total Patients</p>
        </div>

        <div className="dashboard-card">
          <h2>{depData.length}</h2>
          <p>Departments</p>
        </div>

        <div className="dashboard-card">
          <h2>{doctorData.length}</h2>
          <p>Available Doctors</p>
        </div>

      </section>

      {/* ================= PATIENT TABLE ================= */}

      <section className="patient-table-section">

        <div className="section-title">

          <h2>Patient Appointments</h2>

          <a href="#appointment">
            <button className="table-btn">
              + New Appointment
            </button>
          </a>

        </div>

        <div className="table-wrapper">

          <table id='pt' className="patient-table">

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

              {patientData.length > 0 ? (

                patientData.map((patient) => (

                  <tr key={patient.id}>

                    <td>{patient.id}</td>

                    <td>{patient.petient_name}</td>

                    <td>{patient.doctor}</td>

                    <td>{patient.dep}</td>

                    <td>{patient.date}</td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td colSpan="5" className="empty-table">
                    No Patient Records Found
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </section>
            {/* ================= DEPARTMENTS ================= */}

      <section id="departments" className="department-section">

        <div className="section-title">
          <h2>Hospital Departments</h2>
          <p>Select the right department for your appointment</p>
        </div>

        <div className="department-grid">

          {depData.map((dep) => (

            <div className="department-card" key={dep.id}>

              <img
                src={`http://127.0.0.1:8000${dep.dep_image}`}
                alt={dep.dep_name}
              />

              <div className="department-content">

                <h3>{dep.dep_name}</h3>

                <p>{dep.description}</p>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* ================= APPOINTMENT FORM ================= */}

      <section id="appointment" className="appointment-section">

        <div className="appointment-card">

          <h2>Book Appointment</h2>

          {message && (
            <div className="success-message">
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {/* Patient Details */}

            <div className="form-grid">

              <div className="form-group">
                <label>Patient Name</label>

                <input
                  type="text"
                  name="petient_name"
                  value={formData.petient_name}
                  onChange={handleChange}
                  placeholder="Enter patient name"
                />

                {errors.petient_name &&
                  <small>{errors.petient_name}</small>}
              </div>

              <div className="form-group">
                <label>Phone Number</label>

                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="9876543210"
                />

                {errors.phone &&
                  <small>{errors.phone}</small>}
              </div>

              <div className="form-group">
                <label>Age</label>

                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="Age"
                />

                {errors.age &&
                  <small>{errors.age}</small>}
              </div>

              <div className="form-group">

                <label>Gender</label>

                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                >
                  <option value="">Choose Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>

                {errors.gender &&
                  <small>{errors.gender}</small>}
              </div>

            </div>

            {/* Department & Doctor */}

            <div className="form-grid">

              <div className="form-group">

                <label>Department</label>

                <select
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

                {errors.department &&
                  <small>{errors.department}</small>}

              </div>

              <div className="form-group">

                <label>Doctor</label>

                <select
                  name="dr"
                  value={formData.dr}
                  onChange={handleChange}
                >

                  <option value="">Select Doctor</option>

                  {doctorData.map((doctor) => (

                    <option key={doctor.id} value={doctor.id}>
                      {doctor.name}
                    </option>

                  ))}

                </select>

                {errors.dr &&
                  <small>{errors.dr}</small>}

              </div>

              <div className="form-group">

                <label>Appointment Date</label>

                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                />

                {errors.date &&
                  <small>{errors.date}</small>}

              </div>

            </div>

            <button
              type="submit"
              className="book-btn"
            >
              Book Appointment
            </button>

          </form>

        </div>

      </section>
            {/* ================= FOOTER ================= */}

      <footer className="reception-footer">

        <div className="footer-grid">

          <div className="footer-box">
            <h3>CareFlow</h3>
            <p>
              Smart Hospital Management System for better patient care and
              appointment management.
            </p>
          </div>

          <div className="footer-box">
            <h3>Contact</h3>
            <p>Kozhikode, Kerala</p>
            <p>careflow@gmail.com</p>
            <p>+91 9876543210</p>
          </div>

          <div className="footer-box">
            <h3>Departments</h3>
            <p>Cardiology</p>
            <p>Neurology</p>
            <p>Orthopedics</p>
            <p>Pediatrics</p>
          </div>

          <div className="footer-box">
            <h3>Working Hours</h3>
            <p>Monday - Friday</p>
            <p>9:00 AM - 6:00 PM</p>
            <br />
            <p>Saturday</p>
            <p>10:00 AM - 5:00 PM</p>
          </div>

        </div>

        

      </footer>

    </div>
  );
}

export default ReceptionHome;