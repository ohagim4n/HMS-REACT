import { useState, useEffect } from "react";
import axios from "axios";
import "../DepData.css";

function DepData() {
    const [dep_data, setDepartment] = useState([]);

    useEffect(() => {
        axios
            .get("http://127.0.0.1:8000//api/dep_data/")
            .then((res) => setDepartment(res.data))
            .catch((err) => console.log(err));
    }, []);

    return (
        <div className="departments-page">

            {/* Header */}
            <div className="departments-header">
                <div className="departments-header-content">
                    <span className="page-label">
                        CAREFLOW ADMIN
                    </span>

                    <h1>Department List</h1>

                    <p>
                        Manage and view all hospital departments
                        from one place.
                    </p>
                </div>

                
            </div>


            {/* Statistics */}
            <div className="department-stats">

                <div className="department-stat-card">
                    

                    <div>
                        <h2>{dep_data.length}</h2>
                        <p>Total Departments</p>
                    </div>
                </div>


                <div className="department-stat-card">
                    

                    <div>
                        <h2>Active</h2>
                        <p>Hospital Services</p>
                    </div>
                </div>


                <div className="department-stat-card">
                   

                    <div>
                        <h2>Available</h2>
                        <p>Medical Departments</p>
                    </div>
                </div>

            </div>


            {/* Section Header */}
            <div className="department-section-heading">

                <div>
                    <h2>Hospital Departments</h2>

                    <p>
                        Explore the departments available
                        in CareFlow Hospital.
                    </p>
                </div>

                <div className="department-count">
                    {dep_data.length} Departments
                </div>

            </div>


            {/* Department Grid */}
            <div className="department-grid">

                {dep_data.length === 0 ? (

                    <div className="no-departments">

                       

                        <h2>No Departments Found</h2>

                        <p>
                            There are currently no departments
                            registered in the system.
                        </p>

                    </div>

                ) : (

                    dep_data.map((s) => (

                        <div
                            className="department-card"
                            key={s.id}
                        >

                            {/* Image */}
                            <div className="department-image-container">

                                <img
                                    src={`http://127.0.0.1:8000${s.dep_image}`}
                                    alt={s.dep_name}
                                />

                                <div className="department-image-overlay">
                                    <span>
                                        Department
                                    </span>
                                </div>

                            </div>


                            {/* Content */}
                            <div className="department-card-content">

                                <div className="department-title-row">

                                    

                                    <span className="department-status">
                                        Active
                                    </span>

                                </div>


                                <h2>
                                    {s.dep_name}
                                </h2>


                                <p>
                                    {s.description}
                                </p>

                            </div>


                            {/* Footer */}
                            <div className="department-card-footer">

                                <span>
                                    Department ID: #{s.id}
                                </span>

                                <span className="department-active">
                                    ● Available
                                </span>

                            </div>

                        </div>

                    ))

                )}

            </div>

        </div>
    );
}

export default DepData;