import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import API_BASE_URL from "../api";
import {
  LuCircleAlert,
  LuTriangleAlert,
  LuCircleCheck,
  LuFolderMinus,
} from "react-icons/lu";
import "../AddDoctor.css";

function RemoveDepartment() {
  const [dep_data, setDepartment] = useState([]);

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/api/dep_data/`)
      .then((res) => setDepartment(res.data))
      .catch((err) => console.log(err));
  }, []);

  const [deleted_dep, DeletDep] = useState({
    id: null,
  });

  const [submitt, SetSubmit] = useState(false);
  const [errors, SetErrors] = useState({});
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const validateValues = (values) => {
    let errors = {};

    if (!values.id) {
      errors.id = "Please select a department";
    }

    return errors;
  };

  const handleChange = (e) => {
    DeletDep({ ...deleted_dep, [e.target.name]: e.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    SetSubmit(true);

    const validationErrors = validateValues(deleted_dep);
    SetErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      submitToBackend();
    }
  };

  const submitToBackend = () => {
    axios
      .post(`${API_BASE_URL}/api/del_dep/`, deleted_dep)
      .then((res) => {
        console.log(res.data);
        setIsError(false);
        setMessage("Department deleted successfully");
      })
      .catch((err) => {
        console.error(err);
        setIsError(true);
        setMessage("Error deleting Department");
      });
  };

  return (
    <div className="cf-page cf-page-narrow">
      <header className="cf-page-header">
        <div>
          <span className="cf-eyebrow">Directory Maintenance</span>
          <h1 className="cf-page-title">Remove Department</h1>
          <p className="cf-page-subtitle">
            Remove a clinical department from the hospital directory.
          </p>
        </div>

        <Link to="/dep" className="cf-btn cf-btn-secondary">
          View Departments
        </Link>
      </header>

      <div className="cf-form-card" id="remove-dep-div">
        <div className="cf-card-header">
          <div>
            <h2 className="cf-card-title">Archive Department</h2>
            <p className="cf-card-subtitle">
              Choose the department to permanently remove.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="cf-form-card-body">
          <div className="cf-danger-callout">
            <LuTriangleAlert />
            <div>
              <strong>Permanent action:</strong> Ensure no active appointments
              depend on this department before removing it.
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
            <label className="cf-label" htmlFor="del-dep-select">
              Select Department
            </label>
            <select
              id="del-dep-select"
              className="cf-select"
              name="id"
              onChange={handleChange}
              value={deleted_dep.id || ""}
            >
              <option value="">Choose a department...</option>
              {dep_data.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.dep_name}
                </option>
              ))}
            </select>
            {errors.id && <span className="cf-field-error">{errors.id}</span>}
          </div>

          <div className="cf-form-footer">
            <Link to="/addDep" className="cf-btn cf-btn-secondary">
              Cancel
            </Link>
            <button id="dr-del-btn" type="submit" className="cf-btn cf-btn-danger">
              <LuFolderMinus />
              <span>Confirm & Remove Department</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default RemoveDepartment;
