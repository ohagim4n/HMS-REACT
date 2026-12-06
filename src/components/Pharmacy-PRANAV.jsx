import { useState } from "react";
import axios from "axios";
import "../PharmacyMedAdd.css";

function PharmacyMedAdd() {

  const [inputField, setInputField] = useState({
    med_name: "",
    stock: "",
    price: "",
    expiry_date: ""
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const validateValues = (values) => {

    let errors = {};

    if (!values.med_name)
      errors.med_name = "Medicine name is required";

    if (!values.stock)
      errors.stock = "Stock is required";

    if (!values.price)
      errors.price = "Price is required";

    if (!values.expiry_date)
      errors.expiry_date = "Expiry date is required";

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
      .post(
        "http://127.0.0.1:8000/api/add_med/",
        inputField
      )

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

    <div className="medicine-page">

      {/* Header */}

      <div className="medicine-header">

        <div>

          <h1> Add Medicine</h1>

          <p>
            Add new medicines to the pharmacy inventory.
          </p>

        </div>

      </div>

      {/* Form */}

      <div className="medicine-card">

        {message && (

          <div
            className={
              success
                ? "success-box"
                : "error-box"
            }
          >
            {message}
          </div>

        )}

        <form onSubmit={handleSubmit}>

          <div className="form-grid">

            <div className="input-group">

              <label>Medicine Name</label>

              <input
                type="text"
                name="med_name"
                placeholder="Paracetamol 500mg"
                value={inputField.med_name}
                onChange={handleChange}
              />

              {errors.med_name &&
                <small>{errors.med_name}</small>}

            </div>

            <div className="input-group">

              <label>Stock</label>

              <input
                type="number"
                name="stock"
                placeholder="Available Stock"
                value={inputField.stock}
                onChange={handleChange}
              />

              {errors.stock &&
                <small>{errors.stock}</small>}

            </div>

            <div className="input-group">

              <label>Price</label>

              <input
                type="number"
                name="price"
                placeholder="Price"
                value={inputField.price}
                onChange={handleChange}
              />

              {errors.price &&
                <small>{errors.price}</small>}

            </div>

            <div className="input-group">

              <label>Expiry Date</label>

              <input
                type="date"
                name="expiry_date"
                value={inputField.expiry_date}
                onChange={handleChange}
              />

              {errors.expiry_date &&
                <small>{errors.expiry_date}</small>}

            </div>

          </div>

          <button
            type="submit"
            className="save-btn"
          >
            + Add Medicine
          </button>

        </form>

      </div>

    </div>

  );

}

export default PharmacyMedAdd;