import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import "../Login.css";

function Login() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");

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
      .post("http://127.0.0.1:8000/api/login/", formData)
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
    <div className="login-page">

      {/* Left Side */}
      {/* <div className="login-left">

        <div className="login-brand">
          <div className="brand-logo">✚</div>
          <span>CareFlow</span>
        </div>

        <div className="login-welcome">
          <span className="welcome-badge">
            HEALTHCARE MANAGEMENT SYSTEM
          </span>

          <h1>
            Welcome back to
            <span> CareFlow</span>
          </h1>

          <p>
            Manage hospital operations, doctors, patients and
            appointments from one secure platform.
          </p>
        </div>

        <div className="login-features">

          <div className="login-feature">
            <div className="feature-icon">✓</div>
            <div>
              <h4>Secure Access</h4>
              <p>Your healthcare data stays protected.</p>
            </div>
          </div>

          <div className="login-feature">
            <div className="feature-icon">⌁</div>
            <div>
              <h4>Easy Management</h4>
              <p>Everything you need in one place.</p>
            </div>
          </div>

          <div className="login-feature">
            <div className="feature-icon">♥</div>
            <div>
              <h4>Better Healthcare</h4>
              <p>Designed for smooth hospital workflows.</p>
            </div>
          </div>

        </div>

        <div className="login-left-footer">
          © 2026 CareFlow Healthcare Management
        </div>

      </div> */}


      {/* Right Side */}
      <div className="login-right">

        <div className="login-card">

          <div className="mobile-logo">
            <div className="brand-logo">✚</div>
            <span>CareFlow</span>
          </div>

          <div className="login-heading">
            <span className="small-title">ACCOUNT LOGIN</span>

            <h2>Sign in to your account</h2>

            <p>
              Enter your credentials to access your dashboard.
            </p>
          </div>


          {error && (
            <div className="login-errors">
              <span>!</span>
              <p>{error}</p>
            </div>
          )}


          <form onSubmit={handleSubmit}>

            <div className="login-input-group">

              <label htmlFor="username">
                Username
              </label>

              <div className="input-wrapper">
                <span className="input-icon">◉</span>

                <input
                  id="username"
                  type="text"
                  name="username"
                  placeholder="Enter your username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>


            <div className="login-input-group">

              <label htmlFor="password">
                Password
              </label>

              <div className="input-wrapper">
                <span className="input-icon">●</span>

                <input
                  id="password"
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>


            <button
              type="submit"
              className="login-button"
            >
              <span>Sign In</span>
              <span className="login-arrow">→</span>
            </button>

          </form>


          <div className="patient-login">

            <div className="divider">
              <span>OR</span>
            </div>

            <Link to="/patient" className="patient-link">

              <div className="patient-icon">
                ♡
              </div>

              <div className="patient-link-text">
                <strong>Continue as Patient</strong>
                <span>View patient portal</span>
              </div>

              <span className="patient-arrow">→</span>

            </Link>

          </div>


          <div className="login-security">
            <span>🔒</span>
            <p>Your connection is secure and protected.</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;