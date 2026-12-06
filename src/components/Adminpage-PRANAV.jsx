import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../AdminDashboard.css";

function AdminDashboard() {

  const [drData, setDrData] = useState([]);
  const [depData, setDepData] = useState([]);
  const [patientData, setPatientData] = useState([]);

  /* =========================
        GET DOCTORS
  ========================= */

  useEffect(() => {

    axios
      .get("http://127.0.0.1:8000/api/dr_data/")
      .then((res) => {
        setDrData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, []);


  /* =========================
        GET DEPARTMENTS
  ========================= */

  useEffect(() => {

    axios
      .get("http://127.0.0.1:8000/api/dep_data/")
      .then((res) => {
        setDepData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, []);


  /* =========================
        GET PATIENTS
  ========================= */

  useEffect(() => {

    axios
      .get("http://127.0.0.1:8000/api/booked_petients/")
      .then((res) => {
        setPatientData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, []);


  const doctorCount = drData.length;
  const departmentCount = depData.length;
  const patientCount = patientData.length;


  return (

    <div className="admin-dashboard">

      {/* =========================
              HEADER
      ========================= */}

      <div className="admin-dashboard-header">

        <div className="header-content">

          <div>

            <span className="dashboard-label">
              ADMIN PANEL
            </span>

            <h1>
              Welcome to CareFlow
            </h1>

            <p>
              Manage your hospital operations from one place.
            </p>

          </div>

          

        </div>

      </div>


      {/* =========================
             STATISTICS
      ========================= */}

      <div className="admin-stat-grid">

        {/* APPOINTMENTS */}

        <div className="admin-stat-card appointment-card">

          <div className="stat-top">

            <div className="stat-icon">
              <img
                src="/apoinment-icon.png"
                alt="Appointments"
              />
            </div>

            <span className="stat-status">
              Today
            </span>

          </div>

          <div className="stat-content">

            <h2>
              {patientCount}
            </h2>

            <p>
              Today's Appointments
            </p>

          </div>

        </div>


        {/* DOCTORS */}

        <div className="admin-stat-card doctor-card">

          <div className="stat-top">

            <div className="stat-icon">
              <img
                src="/doctor-icon.png"
                alt="Doctors"
              />
            </div>

            <span className="stat-status">
              Active
            </span>

          </div>

          <div className="stat-content">

            <h2>
              {doctorCount}
            </h2>

            <p>
              Doctors
            </p>

          </div>

        </div>


        {/* DEPARTMENTS */}

        <div className="admin-stat-card department-card">

          <div className="stat-top">

            <div className="stat-icon">
              <img
                src="/dep-icon.png"
                alt="Departments"
              />
            </div>

            <span className="stat-status">
              Available
            </span>

          </div>

          <div className="stat-content">

            <h2>
              {departmentCount}
            </h2>

            <p>
              Departments
            </p>

          </div>

        </div>


        {/* STAFF */}

        <div className="admin-stat-card staff-card">

          <div className="stat-top">

            <div className="stat-icon">
              <img
                src="/staff-icon.png"
                alt="Staff"
              />
            </div>

            <span className="stat-status">
              Team
            </span>

          </div>

          <div className="stat-content">

            <h2>
              —
            </h2>

            <p>
              Other Staff
            </p>

          </div>

        </div>

      </div>


      {/* =========================
             QUICK ACTIONS
      ========================= */}

      <div className="quick-action-section">

        <div className="section-heading">

          <div>

            <h2>
              Quick Actions
            </h2>

            <p>
              Frequently used administration tools
            </p>

          </div>

        </div>


        <div className="quick-action-grid">

          {/* ADD DOCTOR */}

          <Link
            to="addDr/"
            className="quick-action-card"
          >

            

            <div className="action-info">

              <h3>
                Add Doctor
              </h3>

              <p>
                Register a new doctor
              </p>

            </div>

            <span className="action-arrow">
              →
            </span>

          </Link>


          {/* ADD DEPARTMENT */}

          <Link
            to="addDep/"
            className="quick-action-card"
          >

            

            <div className="action-info">

              <h3>
                Add Department
              </h3>

              <p>
                Create a hospital department
              </p>

            </div>

            <span className="action-arrow">
              →
            </span>

          </Link>


          {/* DOCTOR LIST */}

          <Link
            to="doctors/"
            className="quick-action-card"
          >

           

            <div className="action-info">

              <h3>
                Doctors List
              </h3>

              <p>
                View all doctors
              </p>

            </div>

            <span className="action-arrow">
              →
            </span>

          </Link>


          {/* PATIENT LIST */}

          <Link
            to="patientList/"
            className="quick-action-card"
          >

            

            <div className="action-info">

              <h3>
                Patient List
              </h3>

              <p>
                View appointments and patients
              </p>

            </div>

            <span className="action-arrow">
              →
            </span>

          </Link>

        </div>

      </div>


      {/* =========================
              SUMMARY
      ========================= */}

      <div className="dashboard-summary">

        <div className="summary-card">

          

          <div>

            <h3>
              Hospital Overview
            </h3>

            <p>
              CareFlow management system is ready.
              Monitor doctors, departments and patient
              appointments from your dashboard.
            </p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default AdminDashboard;