import { useState, useEffect } from "react";
import axios from "axios";
import "../DrData.css";

function DrData() {
    const [dr_data, add_dr] = useState([]);

    useEffect(() => {
        axios
            .get("http://127.0.0.1:8000//api/dr_data/")
            .then((res) => add_dr(res.data))
            .catch((err) => console.log(err));
    }, []);

    return (
        <div className="doctors-page">

            {/* Header */}
            <div className="doctors-header">
                <div>
                    <span className="page-label">CAREFlOW ADMIN</span>
                    <h1>Doctors List</h1>
                    <p>Manage and view all registered doctors in the hospital.</p>
                </div>

                
            </div>

            {/* Stats */}
            <div className="doctor-stats">

                <div className="doctor-stat-card">
                    

                    <div>
                        <h2>{dr_data.length}</h2>
                        <p>Total Doctors</p>
                    </div>
                </div>

                <div className="doctor-stat-card">
                    

                    <div>
                        <h2>Active</h2>
                        <p>Medical Team</p>
                    </div>
                </div>

                <div className="doctor-stat-card">
                    

                    <div>
                        <h2>Available</h2>
                        <p>Registered Doctors</p>
                    </div>
                </div>

            </div>

            {/* Section Header */}
            <div className="doctors-section-header">
                <div>
                    <h2>Our Doctors</h2>
                    <p>Registered doctors and their specializations</p>
                </div>

                <div className="doctor-count">
                    {dr_data.length} Doctors
                </div>
            </div>

            {/* Doctors Grid */}
            <div className="doctor-grid">

                {dr_data.length === 0 ? (

                    <div className="no-doctors">
                        <div className="no-doctor-icon">👨‍⚕️</div>
                        <h2>No Doctors Found</h2>
                        <p>
                            There are currently no doctors registered
                            in the system.
                        </p>
                    </div>

                ) : (

                    dr_data.map((s) => (

                        <div className="doctor-profile-card" key={s.id}>

                            {/* Top Section */}
                            <div className="doctor-card-top">

                                <div className="doctor-image-wrapper">

                                    <img
                                        src={`http://127.0.0.1:8000${s.dr_img}`}
                                        alt={s.name}
                                    />

                                    <span className="online-dot"></span>

                                </div>

                                <span className="doctor-status">
                                    Active
                                </span>

                            </div>

                            {/* Doctor Details */}
                            <div className="doctor-details">

                                <h2>{s.name}</h2>

                                <p className="doctor-qualification">
                                    {s.qualification}
                                </p>

                                <div className="specialist-box">
                                    

                                    <div>
                                        <span>Specialist</span>
                                        <strong>{s.dep}</strong>
                                    </div>
                                </div>

                            </div>

                            {/* Bottom */}
                            <div className="doctor-card-footer">

                                <span>
                                    ID: #{s.id}
                                </span>

                                <span className="view-profile">
                                    Registered
                                </span>

                            </div>

                        </div>

                    ))

                )}

            </div>

        </div>
    );
}

export default DrData;