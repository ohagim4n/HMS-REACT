import { useState, useEffect } from "react";
import axios from "axios";
import API_BASE_URL from "../api";
import { Link } from "react-router-dom";
import {
  LuCircleAlert,
  LuArrowRight,
  LuBuilding2,
  LuCalendarCheck2,
  LuCircleCheck,
  LuClock,
  LuFlaskConical,
  LuHeartPulse,
  LuMail,
  LuMapPin,
  LuPhone,
  LuShieldCheck,
  LuStethoscope,
} from "react-icons/lu";
import "../Home1.css";

function Home() {
  /* ===========================
      Department Data
  =========================== */

  const [dep_data, setDepartment] = useState([]);

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/api/dep_data/`)
      .then((res) => setDepartment(res.data))
      .catch((err) => console.log(err));
  }, []);

  /* ===========================
      Doctor Data
  =========================== */

  const [dr_data, setDoctor] = useState([]);

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/api/dr_data/`)
      .then((res) => setDoctor(res.data))
      .catch((err) => console.log(err));
  }, []);

  /* ===========================
      Appointment Form
  =========================== */

  const [inputFields, setInputFields] = useState({
    petient_name: "",
    phone: "",
    age: "",
    gender: "",
    department: "",
    dr: "",
    date: "",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const validateValues = (values) => {
    let errors = {};

    if (!values.petient_name)
      errors.petient_name = "Patient Name is required";

    if (!values.phone || values.phone.length !== 10)
      errors.phone = "Enter valid phone number";

    if (!values.age) errors.age = "Age is required";

    if (!values.gender) errors.gender = "Select gender";

    if (!values.department) errors.department = "Select department";

    if (!values.dr) errors.dr = "Select doctor";

    if (!values.date) errors.date = "Select appointment date";

    return errors;
  };

  const handleChange = (e) => {
    setInputFields({
      ...inputFields,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateValues(inputFields);

    setErrors(validationErrors);
    setSubmitting(true);

    if (Object.keys(validationErrors).length === 0) {
      submitToBackend();
    }
  };

  const submitToBackend = () => {
    axios
      .post(`${API_BASE_URL}/api/patient_booking/`, inputFields)
      .then(() => {
        setIsError(false);
        setMessage("Appointment Booked Successfully");

        setInputFields({
          petient_name: "",
          phone: "",
          age: "",
          gender: "",
          department: "",
          dr: "",
          date: "",
        });

        setErrors({});
      })
      .catch(() => {
        setIsError(true);
        setMessage("Something went wrong");
      });
  };

  return (
    <div>
      {/* HERO */}
      <section className="pt-hero" id="home">
        <div className="pt-container pt-hero-grid">
          <div>
            <span className="pt-hero-tag">
              <LuShieldCheck />
              <span>Medicare Multi-Specialty Hospital</span>
            </span>

            <h1>
              Trusted Clinical Care.
              <br />
              Built Around Patients.
            </h1>

            <p className="pt-hero-lead">
              Consult experienced specialists, explore clinical departments, and
              schedule outpatient visits online without waiting in long queues.
            </p>

            <div className="pt-hero-actions">
              <a
                href="#appointment"
                className="cf-btn cf-btn-primary cf-btn-lg"
              >
                <LuCalendarCheck2 />
                <span>Book Appointment</span>
              </a>

              <Link
                to="/patient/doctors"
                className="cf-btn cf-btn-secondary cf-btn-lg"
              >
                <LuStethoscope />
                <span>Find Doctors</span>
              </Link>
            </div>

            <div className="pt-hero-stats">
              <div className="pt-hero-stat">
                <strong>24 / 7</strong>
                <span>Emergency Care</span>
              </div>
              <div className="pt-hero-stat">
                <strong>{dr_data.length || "15+"}</strong>
                <span>Specialist Doctors</span>
              </div>
              <div className="pt-hero-stat">
                <strong>{dep_data.length || "8+"}</strong>
                <span>Clinical Departments</span>
              </div>
            </div>
          </div>

          <div className="pt-hero-media">
            <img src="/about-img.png" alt="CareFlow Medical Center" />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="pt-section" id="about">
        <div className="pt-container pt-about-grid">
          <div className="pt-about-media">
            <img src="/about-img.png" alt="Clinical Care Team" />
          </div>

          <div className="pt-about-copy">
            <span className="cf-eyebrow">About CareFlow Hospital</span>
            <h2>
              Comprehensive Healthcare Backed by Experienced Professionals
            </h2>
            <p>
              We combine qualified medical specialists, modern diagnostic
              laboratories, and streamlined digital scheduling so patients
              receive timely, transparent, and compassionate care.
            </p>

            <div className="pt-pillar-grid">
              <div className="pt-pillar-item">
                <LuStethoscope />
                <span>Experienced Doctors</span>
              </div>
              <div className="pt-pillar-item">
                <LuHeartPulse />
                <span>24/7 Emergency Care</span>
              </div>
              <div className="pt-pillar-item">
                <LuFlaskConical />
                <span>Modern Laboratory</span>
              </div>
              <div className="pt-pillar-item">
                <LuCalendarCheck2 />
                <span>Online Appointment</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DEPARTMENTS */}
      <section className="pt-section pt-section-muted" id="department">
        <div className="pt-container">
          <div className="pt-section-head">
            <div>
              <span className="cf-eyebrow">Our Departments</span>
              <h2>Medical Departments</h2>
              <p>
                Choose the specialized unit suited to your symptoms and connect
                with dedicated physicians.
              </p>
            </div>
            <a href="#appointment" className="cf-btn cf-btn-secondary">
              <span>Schedule Consultation</span>
              <LuArrowRight />
            </a>
          </div>

          <div className="pt-card-grid">
            {dep_data.map((dep) => (
              <article className="pt-entity-card" key={dep.id}>
                <div className="pt-entity-media">
                  <img
                    src={`${API_BASE_URL}${dep.dep_image}`}
                    alt={dep.dep_name}
                  />
                </div>
                <div className="pt-entity-body">
                  <h3>{dep.dep_name}</h3>
                  <p>{dep.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DOCTORS */}
      <section className="pt-section" id="doctors">
        <div className="pt-container">
          <div className="pt-section-head">
            <div>
              <span className="cf-eyebrow">Medical Team</span>
              <h2>Meet Our Specialists</h2>
              <p>
                Dedicated physicians across cardiology, neurology, orthopaedics,
                and general medicine.
              </p>
            </div>
            <Link to="/patient/doctors" className="cf-btn cf-btn-secondary">
              <span>View All Doctors</span>
              <LuArrowRight />
            </Link>
          </div>

          <div className="pt-card-grid">
            {dr_data.slice(0, 6).map((doctor) => (
              <article className="pt-entity-card" key={doctor.id}>
                <div className="pt-entity-media">
                  <img
                    src={`${API_BASE_URL}${doctor.dr_img}`}
                    alt={doctor.name}
                  />
                </div>
                <div className="pt-entity-body">
                  <div>
                    <span className="cf-badge cf-badge-teal">{doctor.dep}</span>
                  </div>
                  <h3>{doctor.name}</h3>
                  {doctor.qualification && <p>{doctor.qualification}</p>}
                  <div className="pt-entity-footer">
                    <a
                      href="#appointment"
                      className="cf-btn cf-btn-secondary cf-btn-sm"
                    >
                      Book Visit
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* APPOINTMENT */}
      <section className="pt-section pt-section-muted" id="appointment">
        <div className="pt-container pt-booking-layout">
          <aside className="pt-booking-aside">
            <div>
              <span className="cf-eyebrow" style={{ color: "#5eead4" }}>
                Online Registration
              </span>
              <h2>Schedule Your Visit</h2>
              <p>
                Complete the appointment form to reserve a consultation slot
                with your preferred department and doctor.
              </p>
            </div>

            <div className="pt-booking-steps">
              <div className="pt-booking-step">
                <span className="pt-step-num">1</span>
                <div>
                  <strong>Patient Details</strong>
                  <span>Provide name, phone number, age, and gender.</span>
                </div>
              </div>
              <div className="pt-booking-step">
                <span className="pt-step-num">2</span>
                <div>
                  <strong>Choose Department & Doctor</strong>
                  <span>Pick your specialty unit and available specialist.</span>
                </div>
              </div>
              <div className="pt-booking-step">
                <span className="pt-step-num">3</span>
                <div>
                  <strong>Instant Confirmation</strong>
                  <span>Your booking appears directly in the hospital queue.</span>
                </div>
              </div>
            </div>
          </aside>

          <div className="pt-booking-card">
            {submitting && Object.keys(errors).length === 0 && message && (
              <div
                className={`cf-alert ${
                  isError ? "cf-alert-danger" : "cf-alert-success"
                }`}
                style={{ marginBottom: "20px" }}
              >
                {isError ? <LuCircleAlert /> : <LuCircleCheck />}
                <span>{message}</span>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: "18px" }}
            >
              <div className="cf-form-grid">
                <div className="cf-field">
                  <label className="cf-label">Patient Name</label>
                  <input
                    className="cf-input"
                    type="text"
                    name="petient_name"
                    placeholder="Full name"
                    value={inputFields.petient_name}
                    onChange={handleChange}
                  />
                  {errors.petient_name && (
                    <span className="cf-field-error">
                      {errors.petient_name}
                    </span>
                  )}
                </div>

                <div className="cf-field">
                  <label className="cf-label">Phone Number</label>
                  <input
                    className="cf-input"
                    type="text"
                    name="phone"
                    placeholder="10-digit mobile number"
                    value={inputFields.phone}
                    onChange={handleChange}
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
                    placeholder="Years"
                    value={inputFields.age}
                    onChange={handleChange}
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
                    value={inputFields.gender}
                    onChange={handleChange}
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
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
                    value={inputFields.department}
                    onChange={handleChange}
                  >
                    <option value="">Select Department</option>
                    {dep_data.map((dep) => (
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
                    value={inputFields.dr}
                    onChange={handleChange}
                  >
                    <option value="">Select Doctor</option>
                    {dr_data.map((doctor) => (
                      <option key={doctor.id} value={doctor.id}>
                        {doctor.name} - {doctor.dep}
                      </option>
                    ))}
                  </select>
                  {errors.dr && (
                    <span className="cf-field-error">{errors.dr}</span>
                  )}
                </div>

                <div className="cf-field cf-field-full">
                  <label className="cf-label">Appointment Date</label>
                  <input
                    className="cf-input"
                    type="date"
                    name="date"
                    value={inputFields.date}
                    onChange={handleChange}
                  />
                  {errors.date && (
                    <span className="cf-field-error">{errors.date}</span>
                  )}
                </div>
              </div>

              <button
                className="cf-btn cf-btn-primary cf-btn-lg"
                type="submit"
              >
                <LuCalendarCheck2 />
                <span>Confirm Appointment</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="pt-section" id="contact">
        <div className="pt-container">
          <div className="pt-section-head">
            <div>
              <span className="cf-eyebrow">Contact & Helpline</span>
              <h2>We're Here To Help</h2>
              <p>
                Reach our front desk for outpatient appointments, emergency
                assistance, or medical inquiries.
              </p>
            </div>
          </div>

          <div className="pt-contact-grid">
            <div className="pt-contact-card">
              <span className="pt-contact-icon">
                <LuMapPin />
              </span>
              <h3>Address</h3>
              <p>Medicare Hospital</p>
              <p>Palayam, Kozhikode</p>
            </div>

            <div className="pt-contact-card">
              <span className="pt-contact-icon">
                <LuPhone />
              </span>
              <h3>Phone</h3>
              <p>+91 12345 67890</p>
              <p>+91 98765 43210</p>
            </div>

            <div className="pt-contact-card">
              <span className="pt-contact-icon">
                <LuMail />
              </span>
              <h3>Email</h3>
              <p>careflow@gmail.com</p>
              <p>support@medicare.com</p>
            </div>

            <div className="pt-contact-card">
              <span className="pt-contact-icon">
                <LuClock />
              </span>
              <h3>Working Hours</h3>
              <p>Monday - Saturday</p>
              <p>24 Hours Emergency</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="pt-footer">
        <div className="pt-container">
          <div className="pt-footer-grid">
            <div>
              <h2>CareFlow Medicare</h2>
              <p>
                Delivering dependable clinical care with experienced
                physicians, modern diagnostics, and digital patient services.
              </p>
            </div>

            <div>
              <h3>Quick Links</h3>
              <ul>
                <li>
                  <a href="#home">Home</a>
                </li>
                <li>
                  <a href="#about">About</a>
                </li>
                <li>
                  <a href="#department">Departments</a>
                </li>
                <li>
                  <Link to="/patient/doctors">Doctors</Link>
                </li>
              </ul>
            </div>

            <div>
              <h3>Services</h3>
              <ul>
                <li>Cardiology</li>
                <li>Neurology</li>
                <li>Orthopaedics</li>
                <li>General Medicine</li>
              </ul>
            </div>

            <div>
              <h3>Contact</h3>
              <p>+91 12345 67890</p>
              <p>careflow@gmail.com</p>
              <p>Kozhikode, Kerala</p>
            </div>
          </div>

          <div className="pt-footer-bottom">
            <span>© 2026 CareFlow Medicare Hospital. All Rights Reserved.</span>
            <Link to="/" style={{ color: "#94a3b8" }}>
              <LuBuilding2 style={{ verticalAlign: "middle", marginRight: 6 }} />
              Staff Portal
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
