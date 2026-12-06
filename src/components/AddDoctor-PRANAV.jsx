import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../AddDoctor.css";

function AddDr() {

    const [dep_data, setDepartment] = useState([]);

    useEffect(() => {
        axios
            .get("http://127.0.0.1:8000//api/dep_data/")
            .then(res => setDepartment(res.data))
            .catch(err => console.log(err));
    }, []);


    const [inputFields, setInputFields] = useState({
        name: "",
        dr_img: null,
        qualification: "",
        department: ""
    });

    const [errors, setErrors] = useState({});
    const [submitting, setsubmitting] = useState(false);
    const [message, setMessage] = useState("");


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

        setInputFields({
            ...inputFields,
            [e.target.name]: e.target.value
        });

        setErrors({
            ...errors,
            [e.target.name]: ""
        });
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
            .post(
                "http://127.0.0.1:8000/api/add_dr/",
                formData
            )
            .then(res => {

                console.log(res.data);

                setMessage("Doctor Added Successfully");

                setInputFields({
                    name: "",
                    dr_img: null,
                    qualification: "",
                    department: ""
                });

                setErrors({});
                setsubmitting(false);
            })
            .catch(err => {

                console.error(err);

                setMessage("Error Adding Doctor");
            });
    };


    return (

        <div className="add-doctor-page">

            {/* ================= HEADER ================= */}

            <div className="add-doctor-header">

                <div>

                    <span className="add-doctor-label">
                        CAREFLOW ADMIN
                    </span>

                    <h1>Add New Doctor</h1>

                    <p>
                        Register a new doctor and add them
                        to the hospital medical team.
                    </p>

                </div>

                

            </div>


            {/* ================= MAIN CONTENT ================= */}

            <div className="add-doctor-layout">

                {/* FORM CARD */}

                <div className="add-doctor-card">

                    <div className="form-card-heading">

                        <div className="form-heading-icon">
                            +
                        </div>

                        <div>
                            <h2>Doctor Information</h2>

                            <p>
                                Enter the doctor's details below
                            </p>
                        </div>

                    </div>


                    {/* MESSAGE */}

                    {message && (

                        <div
                            className={
                                message.includes("Successfully")
                                    ? "doctor-success"
                                    : "doctor-error"
                            }
                        >
                            {message}
                        </div>

                    )}


                    <form onSubmit={handleSubmit}>

                        {/* Doctor Name */}

                        <div className="doctor-input-group">

                            <label>
                                Doctor Name
                            </label>

                            <div className="input-wrapper">

                               

                                <input
                                    name="name"
                                    type="text"
                                    placeholder="Enter doctor name"
                                    onChange={handleChange}
                                    value={inputFields.name}
                                />

                            </div>

                            {errors.name && (
                                <small>
                                    {errors.name}
                                </small>
                            )}

                        </div>


                        {/* Qualification */}

                        <div className="doctor-input-group">

                            <label>
                                Qualification
                            </label>

                            <div className="input-wrapper">

                                

                                <input
                                    name="qualification"
                                    type="text"
                                    placeholder="Example: MBBS, MD"
                                    onChange={handleChange}
                                    value={inputFields.qualification}
                                />

                            </div>

                            {errors.qualification && (
                                <small>
                                    {errors.qualification}
                                </small>
                            )}

                        </div>


                        {/* Department */}

                        <div className="doctor-input-group">

                            <label>
                                Department
                            </label>

                            <div className="input-wrapper">

                               

                                <select
                                    name="department"
                                    onChange={handleChange}
                                    value={inputFields.department}
                                >

                                    <option value="">
                                        Select Department
                                    </option>

                                    {dep_data.map((s) => (

                                        <option
                                            key={s.id}
                                            value={s.id}
                                        >
                                            {s.dep_name}
                                        </option>

                                    ))}

                                </select>

                            </div>

                            {errors.department && (
                                <small>
                                    {errors.department}
                                </small>
                            )}

                        </div>


                        {/* Doctor Image */}

                        <div className="doctor-input-group">

                            <label>
                                Doctor Image
                            </label>

                            <div className="file-upload-box">

                               

                                <div className="file-text">

                                    <strong>
                                        Upload Doctor Photo
                                    </strong>

                                    <span>
                                        JPG, PNG or JPEG
                                    </span>

                                </div>

                                <input
                                    name="dr_img"
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) =>
                                        setInputFields({
                                            ...inputFields,
                                            dr_img:
                                                e.target.files[0]
                                        })
                                    }
                                />

                            </div>

                        </div>


                        {/* Submit */}

                        <button
                            type="submit"
                            className="add-doctor-submit"
                        >

                            <span>
                                ✓
                            </span>

                            Add Doctor

                        </button>

                    </form>

                </div>


                {/* SIDE INFORMATION */}

                <div className="doctor-info-panel">

                 

                    <h2>
                        Doctor Registration
                    </h2>

                    <p>
                        Add qualified doctors to your CareFlow
                        hospital management system.
                    </p>


                    <div className="info-item">

                        <span>✓</span>

                        <div>
                            <strong>
                                Doctor Profile
                            </strong>

                            <p>
                                Store doctor information securely.
                            </p>
                        </div>

                    </div>


                    <div className="info-item">

                        <span>✓</span>

                        <div>
                            <strong>
                                Department
                            </strong>

                            <p>
                                Assign the doctor to a department.
                            </p>
                        </div>

                    </div>


                    <div className="info-item">

                        <span>✓</span>

                        <div>
                            <strong>
                                Medical Team
                            </strong>

                            <p>
                                Keep your hospital team organized.
                            </p>

                        </div>

                    </div>


                    <div className="info-bottom">

                        <span>
                            Need to remove a doctor?
                        </span>

                        <Link to="/deldr">
                            Remove Doctor →
                        </Link>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default AddDr;