import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import API_BASE_URL from "../api";
import {
  LuCircleAlert,
  LuArrowLeft,
  LuCircleCheck,
  LuCirclePlus,
} from "react-icons/lu";
import "../PharmacyMedAdd.css";

function PharmacyMedAdd() {
  const [inputField, setInputField] = useState({
    med_name: "",
    stock: "",
    price: "",
    expiry_date: "",
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const validateValues = (values) => {
    let errors = {};

    if (!values.med_name) errors.med_name = "Medicine name is required";

    if (!values.stock) errors.stock = "Stock is required";

    if (!values.price) errors.price = "Price is required";

    if (!values.expiry_date) errors.expiry_date = "Expiry date is required";

    return errors;
  };

  const handleChange = (e) => {
    setInputField({
      ...inputField,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validation = validateValues(inputField);

    setErrors(validation);

    if (Object.keys(validation).length !== 0) return;

    axios
      .post(`${API_BASE_URL}/api/add_med/`, inputField)
      .then(() => {
        setSuccess(true);
        setMessage("Medicine Added Successfully");

        setInputField({
          med_name: "",
          stock: "",
          price: "",
          expiry_date: "",
        });
      })
      .catch(() => {
        setSuccess(false);
        setMessage("Failed to Add Medicine");
      });
  };

  return (
    <div className="cf-page cf-page-narrow">
      <header className="cf-page-header">
        <div>
          <span className="cf-eyebrow">Pharmacy Stock</span>
          <h1 className="cf-page-title">Add Medicine</h1>
          <p className="cf-page-subtitle">
            Register new medication batches into the pharmacy inventory.
          </p>
        </div>

        <Link to="/" className="cf-btn cf-btn-secondary">
          <LuArrowLeft />
          <span>Back to Inventory</span>
        </Link>
      </header>

      <div className="cf-card">
        <div className="cf-card-header">
          <div>
            <h2 className="cf-card-title">Medicine Batch Details</h2>
            <p className="cf-card-subtitle">
              Specify name, stock units, unit price, and batch expiry date.
            </p>
          </div>
        </div>

        <div className="cf-card-body">
          {message && (
            <div
              className={`cf-alert ${
                success ? "cf-alert-success" : "cf-alert-danger"
              }`}
              style={{ marginBottom: "18px" }}
            >
              {success ? <LuCircleCheck /> : <LuCircleAlert />}
              <span>{message}</span>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: "20px" }}
          >
            <div className="cf-form-grid">
              <div className="cf-field">
                <label className="cf-label" htmlFor="med-name">
                  Medicine Name
                </label>
                <input
                  id="med-name"
                  className="cf-input"
                  type="text"
                  name="med_name"
                  placeholder="e.g. Paracetamol 500mg"
                  value={inputField.med_name}
                  onChange={handleChange}
                />
                {errors.med_name && (
                  <span className="cf-field-error">{errors.med_name}</span>
                )}
              </div>

              <div className="cf-field">
                <label className="cf-label" htmlFor="med-stock">
                  Stock Quantity
                </label>
                <input
                  id="med-stock"
                  className="cf-input"
                  type="number"
                  name="stock"
                  placeholder="Available units"
                  value={inputField.stock}
                  onChange={handleChange}
                />
                {errors.stock && (
                  <span className="cf-field-error">{errors.stock}</span>
                )}
              </div>

              <div className="cf-field">
                <label className="cf-label" htmlFor="med-price">
                  Unit Price (₹)
                </label>
                <input
                  id="med-price"
                  className="cf-input"
                  type="number"
                  name="price"
                  placeholder="Price per unit"
                  value={inputField.price}
                  onChange={handleChange}
                />
                {errors.price && (
                  <span className="cf-field-error">{errors.price}</span>
                )}
              </div>

              <div className="cf-field">
                <label className="cf-label" htmlFor="med-expiry">
                  Expiry Date
                </label>
                <input
                  id="med-expiry"
                  className="cf-input"
                  type="date"
                  name="expiry_date"
                  value={inputField.expiry_date}
                  onChange={handleChange}
                />
                {errors.expiry_date && (
                  <span className="cf-field-error">{errors.expiry_date}</span>
                )}
              </div>
            </div>

            <div className="pharmacy-form-footer">
              <Link to="/" className="cf-btn cf-btn-secondary">
                Cancel
              </Link>
              <button type="submit" className="cf-btn cf-btn-primary">
                <LuCirclePlus />
                <span>Add Medicine</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default PharmacyMedAdd;
