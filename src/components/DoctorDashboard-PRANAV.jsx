import { useState, useEffect } from "react";
import axios from "axios";
import "../DoctorDashboard.css";

function DoctorDashboard() {

  const doctor = localStorage.getItem("doctor_name");
  const doctor_id = localStorage.getItem("doctor_id");

  const [appointments, setAppointments] = useState([]);
  const [inputFields, setInputFields] = useState({});
  const [message, setMessage] = useState("");

  useEffect(() => {

    axios
      .get(`http://127.0.0.1:8000/api/dr_apoinments/${doctor_id}/`)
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

      .post(
        "http://127.0.0.1:8000/api/prescription/",
        backendData
      )

      .then(() => {

        setMessage(
          `Prescription Added for ${appointment.petient_name}`
        );

        setInputFields((prev) => ({

          ...prev,

          [appointment.id]: {

            medicine: "",

            notes: "",

          },

        }));

      })

      .catch(() => {

        setMessage("Failed to Save Prescription");

      });

  };

  return (

    <div className="doctor-dashboard">

      {/* HERO */}

      <div className="doctor-hero">

        <div>

          <h1>

             Welcome Dr. {doctor}

          </h1>

          <p>

            Manage appointments and prescriptions efficiently.

          </p>

        </div>

        <div className="doctor-card" id="d-card">

          <h2>

            {appointments.length}

          </h2>

          <p>Today's Appointments</p>

        </div>

      </div>

      {/* DASHBOARD CARDS */}

      <div className="doctor-cards">

        {/* <div className="doctor-card" id="d-card">

          <h2>

            {appointments.length}

          </h2>

          <p>Today's Appointments</p>

        </div> */}

        <div className="doctor-card">

                  <div className="appointment-grid">

          {appointments.length === 0 ? (

            <div className="no-patient">

              <h3>No Appointments Found</h3>

              <p>No patients are assigned today.</p>

            </div>

          ) : (

            appointments.map((appointment) => (

              <div
                className="appointment-card"
                key={appointment.id}
              >

                <div className="patient-header">

                  <h3>{appointment.petient_name}</h3>

                  <span>
                    Appointment #{appointment.id}
                  </span>

                </div>

                <div className="patient-details">

                  <p>

                    <strong>Age :</strong>{" "}
                    {appointment.age}

                  </p>

                  <p>

                    <strong>Gender :</strong>{" "}
                    {appointment.gender}

                  </p>

                  <p>

                    <strong>Department :</strong>{" "}
                    {appointment.dep}

                  </p>

                  <p>

                    <strong>Date :</strong>{" "}
                    {appointment.date}

                  </p>

                </div>

                <form
                  className="prescription-form"
                  onSubmit={(e) =>
                    handleSubmit(e, appointment)
                  }
                >

                  <input
                    type="text"
                    name="medicine"
                    placeholder="Medicine Name"
                    value={
                      inputFields[appointment.id]
                        ?.medicine || ""
                    }
                    onChange={(e) =>
                      handleChange(e, appointment.id)
                    }
                  />

                  <textarea
                    rows="4"
                    name="notes"
                    placeholder="Prescription Notes"
                    value={
                      inputFields[appointment.id]
                        ?.notes || ""
                    }
                    onChange={(e) =>
                      handleChange(e, appointment.id)
                    }
                  />

                  <button
                    type="submit"
                    className="submit-btn"
                  >

                    Save Prescription

                  </button>

                </form>

              </div>

            ))

          )}

        </div>

      </div>

    </div>
    </div>

  );

}

export default DoctorDashboard;