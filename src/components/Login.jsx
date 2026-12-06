import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import API_BASE_URL from "../api";
import {
  LuActivity,
  LuCircleAlert,
  LuArrowRight,
  LuCalendarCheck2,
  LuEye,
  LuEyeOff,
  LuHeartPulse,
  LuKeyRound,
  LuLock,
  LuPill,
  LuShieldCheck,
  LuStethoscope,
  LuUser,
  LuUsers,
} from "react-icons/lu";
import "../Login.css";

function Login() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const demoAccounts = [
    { role: "Admin", username: "admin", password: "admin@123" },
    { role: "Doctor", username: "doctor", password: "doctor@123" },
    { role: "Receptionist", username: "reception", password: "reception@123" },
    { role: "Pharmacy", username: "pharmacy", password: "pharmacy@123" },
  ];

  const fillDemoAccount = (account) => {
    setError("");
    setFormData({
      username: account.username,
      password: account.password,
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");

    axios
      .post(`${API_BASE_URL}/api/login/`, formData)
      .then((res) => {
        const role = res.data.role;

        localStorage.setItem("role", role);

        if (role === "doctor") {
          localStorage.setItem("doctor_id", res.data.doctor_id);
          localStorage.setItem("doctor_name", res.data.doctor_name);
        }

        // Reload App.js so it re-reads localStorage
        window.location.href = "/";
      })
      .catch((err) => {
        console.log(err.response);
        setError(
          err.response?.data?.message || "Invalid username or password"
        );
      });
  };

  return (
    <div className="login-shell">
      <aside className="login-brand-panel">
        <div className="login-brand-top">
          <div className="login-logo-mark">
            <LuActivity />
          </div>
          <div className="login-brand-name">
            <strong>CareFlow</strong>
            <span>Hospital Operations Suite</span>
          </div>
        </div>

        <div className="login-brand-content">
          <span className="login-system-tag">
            <LuShieldCheck />
            Clinical Portal Access
          </span>

          <h1>Unified hospital operations for modern care teams.</h1>
          <p>
            Sign in with your assigned department credentials to manage patient
            appointments, consultations, prescriptions, and pharmacy inventory.
          </p>

          <div className="login-module-list">
            <div className="login-module-item">
              <div className="login-module-icon">
                <LuUsers />
              </div>
              <div>
                <h4>Administration</h4>
                <p>Departments, doctor roster & patient overview</p>
              </div>
            </div>

            <div className="login-module-item">
              <div className="login-module-icon">
                <LuStethoscope />
              </div>
              <div>
                <h4>Physician Desk</h4>
                <p>Daily queue & digital prescription orders</p>
              </div>
            </div>

            <div className="login-module-item">
              <div className="login-module-icon">
                <LuCalendarCheck2 />
              </div>
              <div>
                <h4>Front Reception</h4>
                <p>Patient intake & appointment scheduling</p>
              </div>
            </div>

            <div className="login-module-item">
              <div className="login-module-icon">
                <LuPill />
              </div>
              <div>
                <h4>Pharmacy</h4>
                <p>Stock tracking, dispensing & billing</p>
              </div>
            </div>
          </div>
        </div>

        <div className="login-brand-footer">
          <span>© 2026 CareFlow Healthcare Systems</span>
          <span>Role-Based Access Control</span>
        </div>
      </aside>

      <main className="login-form-panel">
        <div className="login-card">
          <div className="login-mobile-brand">
            <div className="login-logo-mark">
              <LuActivity />
            </div>
            <strong>CareFlow HMS</strong>
          </div>

          <div className="login-card-header">
            <h2>Staff Sign In</h2>
            <p>Enter your credentials to continue to your workspace.</p>
          </div>

          {error && (
            <div className="login-error-banner" role="alert">
              <LuCircleAlert />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="cf-field">
              <label className="cf-label" htmlFor="username">
                Username
              </label>
              <div className="login-input-wrap">
                <LuUser className="login-input-icon" />
                <input
                  id="username"
                  className="cf-input"
                  type="text"
                  name="username"
                  placeholder="Enter your username"
                  value={formData.username}
                  onChange={handleChange}
                  autoComplete="username"
                  required
                />
              </div>
            </div>

            <div className="cf-field">
              <label className="cf-label" htmlFor="password">
                Password
              </label>
              <div className="login-input-wrap">
                <LuLock className="login-input-icon" />
                <input
                  id="password"
                  className="cf-input"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="login-pw-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <LuEyeOff /> : <LuEye />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="cf-btn cf-btn-primary login-submit-btn"
            >
              <span>Sign In</span>
              <LuArrowRight />
            </button>
          </form>

          <div className="login-demo-box">
            <div className="login-demo-header">
              <span className="login-demo-title">
                <LuKeyRound />
                <span>Demo Credentials</span>
              </span>
              <span className="login-demo-hint">Click any role to autofill</span>
            </div>

            <div className="login-demo-list">
              {demoAccounts.map((acc) => {
                const isSelected =
                  formData.username === acc.username &&
                  formData.password === acc.password;
                return (
                  <button
                    key={acc.role}
                    type="button"
                    className={`login-demo-row ${
                      isSelected ? "is-selected" : ""
                    }`}
                    onClick={() => fillDemoAccount(acc)}
                  >
                    <span className="login-demo-role">{acc.role}</span>
                    <span className="login-demo-creds">
                      <code>{acc.username}</code>
                      <span>/</span>
                      <code>{acc.password}</code>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="login-divider">
            <span>Public Access</span>
          </div>

          <Link to="/patient" className="login-patient-card">
            <div className="login-patient-left">
              <div className="login-patient-icon">
                <LuHeartPulse />
              </div>
              <div className="login-patient-text">
                <strong>Enter as Patient</strong>
                <span>Browse specialists & book an appointment</span>
              </div>
            </div>
            <LuArrowRight className="login-patient-arrow" />
          </Link>

          <div className="login-footnote">
            <LuShieldCheck />
            <span>Authorized clinical personnel only</span>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Login;
