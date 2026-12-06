import { useState, useEffect } from "react";
import axios from "axios";
import API_BASE_URL from "../api";
import { Link } from "react-router-dom";
import {
  LuCircleAlert,
  LuCircleCheck,
  LuUserMinus,
  LuUserPlus,
} from "react-icons/lu";
import "../AddDoctor.css";

function AddDr() {
  const [dep_data, setDepartment] = useState([]);

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/api/dep_data/`)
      .then((res) => setDepartment(res.data))
      .catch((err) => console.log(err));
  }, []);

  const [inputFields, setInputFields] = useState({
    name: "",
    dr_img: null,
    qualification: "",
    department: null,
  });

  const [errors, setErrors] = useState({});
  const [submitting, setsubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const validateValues = (values) => {
    let errors = {};

    if (!values.name) {
      errors.name = "Doctor name is required";
    }

    if (!values.qualification) {
      errors.qualification = "Qualification is required";
    }

    if (!values.department) {
      errors.department = "Department is required";
    }

    return errors;
  };

  const handleChange = (e) => {
    setInputFields({ ...inputFields, [e.target.name]: e.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateValues(inputFields);
    setErrors(validationErrors);
    setsubmitting(true);

    if (Object.keys(validationErrors).length === 0) {
      submitToBackend();
    }
  };

  const submitToBackend = () => {
    const formData = new FormData();
    formData.append("name", inputFields.name);
    formData.append("dr_img", inputFields.dr_img);
    formData.append("qualification", inputFields.qualification);
    formData.append("department", inputFields.department);

    axios
      .post(`${API_BASE_URL}/api/add_dr/`, formData)
      .then((res) => {
        console.log(res.data);
        setIsError(false);
        setMessage("Doctor Added successfully");
      })
      .catch((err) => {
        console.error(err);
        setIsError(true);
        setMessage("Error Adding Doctor");
      });
  };

  useEffect(() => {
    if (Object.keys(errors).length === 0 && submitting) {
      console.log(inputFields);
    }
  }, [errors, submitting, inputFields]);

  return (
    <div className="cf-page cf-page-narrow">
      <header className="cf-page-header">
        <div>
          <span className="cf-eyebrow">Staff Registration</span>
          <h1 className="cf-page-title">Add Doctor</h1>
          <p className="cf-page-subtitle">
            Register a new physician and assign them to a hospital department.
          </p>
        </div>

        <Link to="/deldr" className="cf-btn cf-btn-danger-outline">
          <LuUserMinus />
          <span>Remove a Doctor</span>
        </Link>
      </header>

      <div className="cf-form-card">
        <div className="cf-card-header">
          <div>
            <h2 className="cf-card-title">Physician Details</h2>
            <p className="cf-card-subtitle">
              All fields marked below will appear in the patient and admin directories.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="cf-form-card-body">
          {Object.keys(errors).length === 0 && submitting && message && (
            <div
              className={`cf-alert ${
                isError ? "cf-alert-danger" : "cf-alert-success"
              }`}
            >
              {isError ? <LuCircleAlert /> : <LuCircleCheck />}
              <span>{message}</span>
            </div>
          )}

          <div className="cf-form-grid">
            <div className="cf-field">
              <label className="cf-label" htmlFor="dr-name">
                Doctor Name
              </label>
              <input
                id="dr-name"
                className="cf-input"
                name="name"
                type="text"
                placeholder="e.g. Dr. Arjun Menon"
                onChange={handleChange}
                value={inputFields.name}
              />
              {errors.name && (
                <span className="cf-field-error">{errors.name}</span>
              )}
            </div>

            <div className="cf-field">
              <label className="cf-label" htmlFor="dr-qual">
                Qualification
              </label>
              <input
                id="dr-qual"
                className="cf-input"
                name="qualification"
                type="text"
                placeholder="e.g. MBBS, MD (Cardiology)"
                onChange={handleChange}
                value={inputFields.qualification}
              />
              {errors.qualification && (
                <span className="cf-field-error">{errors.qualification}</span>
              )}
            </div>

            <div className="cf-field">
              <label className="cf-label" htmlFor="dr-dept">
                Department
              </label>
              <select
                id="dr-dept"
                className="cf-select"
                name="department"
                onChange={handleChange}
                value={inputFields.department || ""}
              >
                <option value="">Select Department</option>
                {dep_data.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.dep_name}
                  </option>
                ))}
              </select>
              {errors.department && (
                <span className="cf-field-error">{errors.department}</span>
              )}
            </div>

            <div className="cf-field">
              <label className="cf-label" htmlFor="dr-img">
                Profile Photo
              </label>
              <div className="cf-file-box">
                <input
                  id="dr-img"
                  name="doctor_img"
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setInputFields({
                      ...inputFields,
                      dr_img: e.target.files[0],
                    })
                  }
                />
              </div>
            </div>
          </div>

          <div className="cf-form-footer">
            <Link to="/doctors" className="cf-btn cf-btn-secondary">
              Back to Doctors List
            </Link>
            <button type="submit" className="cf-btn cf-btn-primary">
              <LuUserPlus />
              <span>Save Doctor</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddDr;
