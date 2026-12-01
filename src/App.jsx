import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet
} from "react-router-dom";

import DoctorSidebar from "./components/DoctorSidebar";
import Dashboard from "./pages/medecin/Dashboard";
import Agenda from "./pages/medecin/Agenda";
import RendezVous from "./pages/medecin/RendezVous";
import Patients from "./pages/medecin/Patients";
import Consultations from "./pages/medecin/Consultations";
import Prescriptions from "./pages/medecin/Prescriptions";
import SynthesesIA from "./pages/medecin/SynthesesIA";
import Messagerie from "./pages/medecin/Messagerie";
import ProfilMedecin from "./pages/medecin/ProfilMedecin";
import Login from "./pages/medecin/auth/Login";
import Register from "./pages/medecin/auth/Register";

function DoctorLayout() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <DoctorSidebar />

      <main className="flex-1 min-w-0 p-4 md:p-8">
        <Outlet />
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Redirection vers la connexion */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/register" element={<Register />} />

        {/* Page de connexion */}
        <Route path="/login" element={<Login />} />

        {/* Espace médecin */}
        <Route path="/medecin" element={<DoctorLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="agenda" element={<Agenda />} />
          <Route path="rendez-vous" element={<RendezVous />} />
          <Route path="patients" element={<Patients />} />
          <Route path="consultations" element={<Consultations />} />
          <Route path="prescriptions" element={<Prescriptions />} />
          <Route path="syntheses-ia" element={<SynthesesIA />} />
          <Route path="syntheses" element={<Navigate to="/medecin/syntheses-ia" replace />} />
          <Route path="messagerie" element={<Messagerie />} />
          <Route path="profil" element={<ProfilMedecin />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
