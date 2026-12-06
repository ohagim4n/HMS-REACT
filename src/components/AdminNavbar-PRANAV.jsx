import { Link, Outlet } from "react-router-dom";
import { useState } from "react";
import "../AdminNav.css";


function AdminNavbar(){

    const role = localStorage.getItem("role");

    const [openMenu,setOpenMenu] = useState(false);


    const logout = ()=>{
        localStorage.clear();
        window.location.reload();
    };


    return(

    <div>


    {/* MOBILE MENU BUTTON */}

    <button 
    className="menu-btn"
    onClick={()=>setOpenMenu(!openMenu)}
    >
        ☰
    </button>



    {/* ADMIN */}

    {role==="admin" &&

    <div className={`admin-nav ${openMenu ? "show-menu":""}`}>

        <div className="name">
            CareFlow
        </div>


        <div className="admin-ul">


        <Link to="/">
            <div className="nav-menus">
                Dashboard
            </div>
        </Link>


        <Link to="doctors">
            <div className="nav-menus">
                Doctors List
            </div>
        </Link>


        <Link to="dep">
            <div className="nav-menus">
                Departments
            </div>
        </Link>


        <Link to="patientList">
            <div className="nav-menus">
                Patients
            </div>
        </Link>


        <Link to="addDr">
            <div className="nav-menus">
                Add Doctor
            </div>
        </Link>


        </div>


        <div className="nav-right">

        <button onClick={logout}>
            Logout
        </button>

        </div>


    </div>

    }



    {/* DOCTOR */}

    {role==="doctor" &&

    <div className={`admin-nav ${openMenu ? "show-menu":""}`}>

        <div className="name">
            CareFlow
        </div>


        <div className="admin-ul">


        <Link to="/">
            <div className="nav-menus">
                Dashboard
            </div>
        </Link>
        <Link to="presc">
            <div className="nav-menus">
                Prescreption List
            </div>
        </Link>


        </div>


        <div className="nav-right">
            <button onClick={logout}>
                Logout
            </button>
        </div>


    </div>

    }



    {/* PHARMACY */}

    {role==="pharmacist" &&

    <div className={`admin-nav ${openMenu ? "show-menu":""}`}>

        <div className="name">
            CareFlow
        </div>


        <div className="admin-ul">


        <Link to="/">
            <div className="nav-menus">
                Dashboard
            </div>
        </Link>


        <Link to="med_add">
            <div className="nav-menus">
                Add Medicine
            </div>
        </Link>


        <Link to="pres">
            <div className="nav-menus">
                Prescription
            </div>
        </Link>


        </div>


        <div className="nav-right">

        <button onClick={logout}>
            Logout
        </button>

        </div>


    </div>

    }



    {/* RECEPTION */}


    {role === "receptionist" && (

    <div className={`admin-nav ${openMenu ? "show-menu" : ""}`}>

        {/* Logo */}
        <div className="name">
            CareFlow
        </div>


        <div className="admin-ul">

            {/* Dashboard */}
            <a href="Home">
                <div className="nav-menus">
                     Dashboard
                </div>
            </a>


            {/* Appointment - Same Reception Page */}
            <a href="#appointment">
                <div className="nav-menus">
                     Appointment
                </div>
            </a>


            {/* Patient - Patient table */}
            <a href="#pt">
                <div className="nav-menus">
                     Patients
                </div>
            </a>


            {/* Departments */}
            <a href="#departments">
                <div className="nav-menus">
                     Departments
                </div>
            </a>

        </div>


        {/* Logout */}
        <div className="nav-right">

            <button onClick={logout}>
                Logout
            </button>

        </div>

    </div>

)}




    <main className="page-container">

        <Outlet/>

    </main>


    </div>

    )

}


export default AdminNavbar;