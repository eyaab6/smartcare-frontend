import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  CalendarDays,
  Clock3,
  Users,
  Stethoscope,
  FileText,
  BrainCircuit,
  MessageSquare,
  UserRound,
  LogOut,
  HeartPulse
} from "lucide-react";

const menuItems = [
  { name: "Tableau de bord", path: "/medecin", icon: LayoutDashboard },
  { name: "Mon agenda", path: "/medecin/agenda", icon: CalendarDays },
  { name: "Rendez-vous", path: "/medecin/rendez-vous", icon: Clock3 },
  { name: "Mes patients", path: "/medecin/patients", icon: Users },
  { name: "Consultations", path: "/medecin/consultations", icon: Stethoscope },
  { name: "Prescriptions", path: "/medecin/prescriptions", icon: FileText },
  { name: "Synthèses IA", path: "/medecin/syntheses-ia", icon: BrainCircuit },
  { name: "Messagerie", path: "/medecin/messagerie", icon: MessageSquare },
  { name: "Mon profil", path: "/medecin/profil", icon: UserRound }
];

function DoctorSidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login", { replace: true });
  };

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-gray-200 flex flex-col shrink-0">
      <div className="p-6 flex items-center gap-3 border-b border-gray-100">
        <div className="bg-teal-600 p-2 rounded-xl">
          <HeartPulse className="text-white" size={26} />
        </div>

        <div>
          <h1 className="text-xl font-bold text-gray-800">
            SmartCare
          </h1>
          <p className="text-xs text-gray-400">
            Espace Médecin
          </p>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/medecin"}
              className={({ isActive }) =>
                `w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-teal-50 text-teal-700"
                    : "text-gray-600 hover:bg-gray-100"
                }`
              }
            >
              <Icon size={19} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      {/* Bouton de déconnexion */}
      <div className="p-4 border-t border-gray-100">
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 text-sm font-medium transition-colors cursor-pointer"
        >
          <LogOut size={19} />
          Déconnexion
        </button>
      </div>
    </aside>
  );
}

export default DoctorSidebar;
