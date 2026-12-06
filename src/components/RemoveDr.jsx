import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import API_BASE_URL from "../api";
import {
  LuCircleAlert,
  LuTriangleAlert,
  LuCircleCheck,
  LuUserMinus,
} from "react-icons/lu";
import "../AddDoctor.css";

function RemoveDoctor() {
  const [dr_data, add_dr] = useState([]);

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/api/dr_data/`)
      .then((res) => add_dr(res.data))
      .catch((err) => console.log(err));
  }, []);

  const [deleted_dr, DeletDr] = useState({
    id: null,
  });

  const [submitt, SetSubmit] = useState(false);
  const [errors, SetErrors] = useState({});
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const validateValues = (values) => {
    let errors = {};

    if (!values.id) {
      errors.id = "Please select a doctor";
    }

    return errors;
  };

  const handleChange = (e) => {
    DeletDr({ ...deleted_dr, [e.target.name]: e.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    SetSubmit(true);

    const validationErrors = validateValues(deleted_dr);
    SetErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      submitToBackend();
    }
  };

  const submitToBackend = () => {
    axios
      .post(`${API_BASE_URL}/api/del_dr/`, deleted_dr)
      .then((res) => {
        console.log(res.data);
        setIsError(false);
        setMessage("Doctor deleted successfully");
      })
      .catch((err) => {
        console.error(err);
        setIsError(true);
        setMessage("Error deleting Doctor");
      });
  };

  return (
    <div className="cf-page cf-page-narrow">
      <header className="cf-page-header">
        <div>
          <span className="cf-eyebrow">Directory Maintenance</span>
          <h1 className="cf-page-title">Remove Doctor</h1>
          <p className="cf-page-subtitle">
            Remove an existing physician from the active hospital directory.
          </p>
        </div>

        <Link to="/doctors" className="cf-btn cf-btn-secondary">
          View Doctors List
        </Link>
      </header>

      <div className="cf-form-card" id="remove-dr-div">
        <div className="cf-card-header">
          <div>
            <h2 className="cf-card-title">Offboard Physician</h2>
            <p className="cf-card-subtitle">
              Select the doctor profile you wish to remove.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="cf-form-card-body">
          <div className="cf-danger-callout">
            <LuTriangleAlert />
            <div>
              <strong>Permanent action:</strong> Removing a doctor deletes their
              directory profile from active scheduling.
            </div>
          </div>

          {Object.keys(errors).length === 0 && submitt && message && (
            <div
              className={`cf-alert ${
                isError ? "cf-alert-danger" : "cf-alert-success"
              }`}
            >
              {isError ? <LuCircleAlert /> : <LuCircleCheck />}
              <span>{message}</span>
            </div>
          )}

          <div className="cf-field">
            <label className="cf-label" htmlFor="del-dr-select">
              Select Doctor
            </label>
            <select
              id="del-dr-select"
              className="cf-select"
              name="id"
              onChange={handleChange}
              value={deleted_dr.id || ""}
            >
              <option value="">Choose a doctor...</option>
              {dr_data.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} — {s.dep}
                </option>
              ))}
            </select>
            {errors.id && <span className="cf-field-error">{errors.id}</span>}
          </div>

          <div className="cf-form-footer">
            <Link to="/addDr" className="cf-btn cf-btn-secondary">
              Cancel
            </Link>
            <button id="dr-del-btn" type="submit" className="cf-btn cf-btn-danger">
              <LuUserMinus />
              <span>Confirm & Remove Doctor</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default RemoveDoctor;
