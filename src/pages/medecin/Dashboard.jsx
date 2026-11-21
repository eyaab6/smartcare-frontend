
import {
  CalendarDays,
  Users,
  Stethoscope,
  BrainCircuit,
  CalendarX
} from "lucide-react";

function Dashboard() {
  // Ces données seront récupérées depuis le backend.
  const statistiques = [
    {
      titre: "Rendez-vous du jour",
      valeur: null,
      icon: CalendarDays,
      couleur: "text-blue-600 bg-blue-50"
    },
    {
      titre: "Patients suivis",
      valeur: null,
      icon: Users,
      couleur: "text-teal-600 bg-teal-50"
    },
    {
      titre: "Consultations à finaliser",
      valeur: null,
      icon: Stethoscope,
      couleur: "text-orange-600 bg-orange-50"
    },
    {
      titre: "Synthèses IA à valider",
      valeur: null,
      icon: BrainCircuit,
      couleur: "text-purple-600 bg-purple-50"
    }
  ];

  // Aucun rendez-vous chargé pour le moment.
  const rendezVous = [];

  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Tableau de bord
        </h1>
        <p className="text-gray-500 mt-2">
          Gérez vos rendez-vous et vos consultations.
        </p>
      </div>

      {/* Cartes statistiques */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {statistiques.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.titre}
              className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm"
            >
              <div className={`inline-flex p-3 rounded-xl ${stat.couleur}`}>
                <Icon size={23} />
              </div>

              <p className="text-gray-500 text-sm mt-5">
                {stat.titre}
              </p>

              <h2 className="text-3xl font-bold text-gray-800 mt-2">
                {stat.valeur ?? "—"}
              </h2>
            </div>
          );
        })}
      </div>

      {/* Rendez-vous */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">

        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">
            Rendez-vous du jour
          </h2>
        </div>

        {rendezVous.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
            <div className="bg-teal-50 p-4 rounded-full mb-4">
              <CalendarX
                size={30}
                className="text-teal-600"
              />
            </div>

            <h3 className="font-semibold text-gray-700">
              Aucun rendez-vous à afficher
            </h3>

            <p className="text-gray-400 text-sm mt-2">
              Les rendez-vous apparaîtront ici
              après la connexion au serveur.
            </p>
          </div>
        ) : (
          <div className="p-6">
            {rendezVous.map((rdv) => (
              <div key={rdv.id}>
                {rdv.patient}
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

export default Dashboard;
