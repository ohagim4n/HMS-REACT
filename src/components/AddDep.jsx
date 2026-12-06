import { useState } from "react";
import axios from "axios";
import API_BASE_URL from "../api";
import { Link } from "react-router-dom";
import {
  LuCircleAlert,
  LuCircleCheck,
  LuFolderMinus,
  LuFolderPlus,
} from "react-icons/lu";
import "../AddDoctor.css";

function AddDep() {
  const [InputFields, SetInputFields] = useState({
    dep_name: "",
    dep_image: null,
    description: "",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setsubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const validateValues = (values) => {
    let errors = {};

    if (!values.dep_name) {
      errors.dep_name = "Department name is required";
    }

    if (!values.description) {
      errors.description = "Description is required";
    }

    if (!values.dep_image) {
      errors.dep_image = "Department image is required";
    }

    return errors;
  };

  const handleChange = (e) => {
    SetInputFields({ ...InputFields, [e.target.name]: e.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateValues(InputFields);
    setErrors(validationErrors);
    setsubmitting(true);

    if (Object.keys(validationErrors).length === 0) {
      submitToBackend();
    }
  };

  const submitToBackend = () => {
    const formData = new FormData();
    formData.append("dep_name", InputFields.dep_name);
    formData.append("dep_image", InputFields.dep_image);
    formData.append("description", InputFields.description);

    axios
      .post(`${API_BASE_URL}/api/add_dep/`, formData)
      .then((res) => {
        console.log(res.data);
        setIsError(false);
        setMessage("Department Added successfully");
      })
      .catch((err) => {
        console.error(err);
        setIsError(true);
        setMessage("Error Adding Department");
      });
  };

  return (
    <div className="cf-page cf-page-narrow">
      <header className="cf-page-header">
        <div>
          <span className="cf-eyebrow">Clinical Units</span>
          <h1 className="cf-page-title">Add Department</h1>
          <p className="cf-page-subtitle">
            Create a new specialized department in CareFlow Hospital.
          </p>
        </div>

        <Link to="/deldep" className="cf-btn cf-btn-danger-outline">
          <LuFolderMinus />
          <span>Remove a Department</span>
        </Link>
      </header>

      <div className="cf-form-card" id="add-dep-div">
        <div className="cf-card-header">
          <div>
            <h2 className="cf-card-title">Department Information</h2>
            <p className="cf-card-subtitle">
              Provide the department title, cover photo, and clinical scope.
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
              <label className="cf-label" htmlFor="dep-name">
                Department Name
              </label>
              <input
                id="dep-name"
                className="cf-input"
                type="text"
                name="dep_name"
                placeholder="e.g. Cardiology"
                value={InputFields.dep_name}
                onChange={handleChange}
              />
              {errors.dep_name && (
                <span className="cf-field-error">{errors.dep_name}</span>
              )}
            </div>

            <div className="cf-field">
              <label className="cf-label" htmlFor="dep-image">
                Department Cover Image
              </label>
              <div className="cf-file-box">
                <input
                  id="dep-image"
                  type="file"
                  name="dep_image"
                  accept="image/*"
                  onChange={(e) =>
                    SetInputFields({
                      ...InputFields,
                      dep_image: e.target.files[0],
                    })
                  }
                />
              </div>
              {errors.dep_image && (
                <span className="cf-field-error">{errors.dep_image}</span>
              )}
            </div>

            <div className="cf-field cf-field-full">
              <label className="cf-label" htmlFor="dep-desc">
                Description
              </label>
              <textarea
                id="dep-desc"
                className="cf-textarea"
                name="description"
                placeholder="Describe clinical services, facilities, and specialist treatments..."
                value={InputFields.description}
                onChange={handleChange}
              />
              {errors.description && (
                <span className="cf-field-error">{errors.description}</span>
              )}
            </div>
          </div>

          <div className="cf-form-footer">
            <Link to="/dep" className="cf-btn cf-btn-secondary">
              Back to Departments
            </Link>
            <button type="submit" className="cf-btn cf-btn-primary">
              <LuFolderPlus />
              <span>Save Department</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddDep;
