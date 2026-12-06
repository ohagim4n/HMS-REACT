import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";



import Login from "./components/Login";

import Petient_nav from "./components/Petient-nav";
import Home from "./components/Home";
import Doctors from "./components/Alldoctors";

import AdminNavbar from "./components/AdminNavbar";

import AdminDashboard from "./components/Adminpage";
import DrData from "./components/Drdata";
import DepData from "./components/DepData";
import PetientData from "./components/PetiantList";
import AddDr from "./components/AddDoctor";
import AddDep from "./components/AddDep";
import RemoveDoctor from "./components/RemoveDr";
import RemoveDepartment from "./components/RemoveDep";
import Prescriptionlist from "./components/PrescriptionList";

import DoctorDashboard from "./components/DoctorDashboard";

import ReceptionHome from "./components/Reception_home";

import PharmacyHome from "./components/PharmacyHome";
import PharmacyMedAdd from "./components/Pharmacy";
import PrescriptionList from "./components/Prescription_list";

function App() {

  const role = localStorage.getItem("role");

  return (
    <BrowserRouter>
      <Routes>

        {/* ---------------- Patient Website ---------------- */}

        <Route path="/patient" element={<Petient_nav />}>
          <Route index element={<Home />} />
          <Route path="doctors" element={<Doctors />} />
        </Route>

        {/* ---------------- Login ---------------- */}

        {!role ? (
          <>
            <Route path="/" element={<Login />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        ) : (
          <>
            {/* ---------------- Admin ---------------- */}

            {role === "admin" && (
              <Route path="/" element={<AdminNavbar />}>
                <Route index element={<AdminDashboard />} />
                <Route path="doctors" element={<DrData />} />
                <Route path="dep" element={<DepData />} />
                <Route path="patientList" element={<PetientData />} />
                <Route path="addDr" element={<AddDr />} />
                <Route path="addDep" element={<AddDep />} />
                <Route path="deldr" element={<RemoveDoctor />} />
                <Route path="deldep" element={<RemoveDepartment />} />
              </Route>
            )}

            {/* ---------------- Doctor ---------------- */}

            {role === "doctor" && (
              <Route path="/" element={<AdminNavbar />}>
                <Route index element={<DoctorDashboard />} />
                 <Route path="presc" element={<Prescriptionlist />} />
              </Route>
            )}

            {/* ---------------- Reception ---------------- */}

            {role === "receptionist" && (
              <Route path="/" element={<AdminNavbar />}>
                <Route index element={<ReceptionHome />} />
              </Route>
            )}

            {/* ---------------- Pharmacy ---------------- */}

            {role === "pharmacist" && (
              <Route path="/" element={<AdminNavbar />}>
                <Route index element={<PharmacyHome />} />
                <Route path="med_add" element={<PharmacyMedAdd />} />
                <Route path="pres" element={<PrescriptionList />} />
              </Route>
            )}

            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        )}

      </Routes>
    </BrowserRouter>
  );
}

export default App;