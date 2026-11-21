import { useMemo, useState } from "react";
import {
  Search,
  Users,
  FileText,
  ShieldCheck,
  AlertCircle,
  X,
  CalendarDays,
  Stethoscope,
  Pill,
} from "lucide-react";

// US10 : seuls les patients autorisés doivent être renvoyés par le backend.
// Le filtrage côté interface ne remplace jamais une vérification d'autorisation serveur.
function Patients({ patients = [], loading = false, error = null }) {
  const [recherche, setRecherche] = useState("");
  const [patientSelectionne, setPatientSelectionne] = useState(null);

  const patientsFiltres = useMemo(() => {
    const terme = recherche.trim().toLocaleLowerCase("fr");
    return patients.filter((patient) => {
      const nomComplet = [patient.prenom, patient.nom]
        .filter(Boolean)
        .join(" ")
        .toLocaleLowerCase("fr");
      return nomComplet.includes(terme);
    });
  }, [patients, recherche]);

  const texte = (valeur) =>
    valeur === null || valeur === undefined || valeur === ""
      ? "Non renseigné"
      : String(valeur);

  const ouvrirDossier = (patient) => {
    // La récupération du dossier complet devra passer par une API sécurisée.
    // Ne pas supposer que la liste contient des données médicales sensibles.
    setPatientSelectionne(patient);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Mes patients</h1>
        <p className="mt-2 text-gray-500">
          Consultez les dossiers des patients pour lesquels vous disposez d'un accès autorisé.
        </p>
      </div>

      <div className="flex gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
        <ShieldCheck className="shrink-0 text-blue-600" size={21} />
        <p className="text-sm text-blue-800">
          L'accès aux dossiers médicaux est soumis aux autorisations vérifiées par le serveur.
          Aucune donnée médicale fictive n'est affichée.
        </p>
      </div>

      <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 p-6">
          <div className="mb-5 flex items-center gap-3">
            <Users className="text-teal-600" size={23} />
            <h2 className="text-xl font-semibold text-gray-800">Liste des patients</h2>
          </div>
          <div className="relative">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="search"
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              placeholder="Rechercher par nom ou prénom..."
              aria-label="Rechercher un patient"
              className="w-full rounded-xl border border-gray-200 py-3 pl-12 pr-4 outline-none focus:border-teal-500"
            />
          </div>
        </div>

        {loading ? (
          <div role="status" className="p-12 text-center text-gray-500">
            Chargement des patients autorisés...
          </div>
        ) : error ? (
          <div role="alert" className="flex flex-col items-center gap-3 p-12 text-center">
            <AlertCircle size={32} className="text-red-500" />
            <p className="font-medium text-gray-800">Impossible de charger les patients.</p>
            <p className="text-sm text-gray-500">{texte(error.message || error)}</p>
          </div>
        ) : patientsFiltres.length === 0 ? (
          <div className="flex flex-col items-center gap-3 p-12 text-center">
            <Users size={34} className="text-gray-400" />
            <h3 className="font-semibold text-gray-700">
              {recherche ? "Aucun patient ne correspond à la recherche" : "Aucun patient à afficher"}
            </h3>
            <p className="max-w-md text-sm text-gray-500">
              {recherche
                ? "Essayez un autre nom ou prénom."
                : "Les patients autorisés apparaîtront ici lorsque les données seront fournies par le serveur."}
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-gray-100">
            {patientsFiltres.map((patient) => (
              <li key={patient.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
                <div>
                  <p className="font-semibold text-gray-800">
                    {[patient.prenom, patient.nom].filter(Boolean).join(" ") || "Nom non renseigné"}
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    Identifiant : {texte(patient.id)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => ouvrirDossier(patient)}
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 font-medium text-white hover:bg-teal-700"
                >
                  <FileText size={18} />
                  Voir le dossier
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {patientSelectionne && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setPatientSelectionne(null);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="titre-dossier-patient"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <h2 id="titre-dossier-patient" className="text-xl font-bold text-gray-800">
                  Dossier patient
                </h2>
                <p className="mt-1 text-gray-500">
                  {[patientSelectionne.prenom, patientSelectionne.nom]
                    .filter(Boolean)
                    .join(" ") || "Nom non renseigné"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPatientSelectionne(null)}
                aria-label="Fermer le dossier"
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={21} />
              </button>
            </div>

            <div className="mb-5 flex gap-3 rounded-xl border border-amber-100 bg-amber-50 p-4">
              <AlertCircle size={20} className="shrink-0 text-amber-600" />
              <p className="text-sm text-amber-800">
                Aperçu limité aux informations de la liste. Les données médicales détaillées
                nécessitent une requête sécurisée dédiée, avec vérification des droits d'accès.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-gray-100 p-4">
                <div className="mb-2 flex items-center gap-2 text-teal-700">
                  <Users size={18} />
                  <h3 className="font-semibold">Informations générales</h3>
                </div>
                <p className="text-sm text-gray-600">Nom : {texte(patientSelectionne.nom)}</p>
                <p className="mt-1 text-sm text-gray-600">Prénom : {texte(patientSelectionne.prenom)}</p>
              </div>
              <div className="rounded-xl border border-gray-100 p-4">
                <div className="mb-2 flex items-center gap-2 text-teal-700">
                  <Stethoscope size={18} />
                  <h3 className="font-semibold">Dossier médical</h3>
                </div>
                <p className="text-sm text-gray-500">En attente de l'API sécurisée.</p>
              </div>
              <div className="rounded-xl border border-gray-100 p-4">
                <div className="mb-2 flex items-center gap-2 text-teal-700">
                  <CalendarDays size={18} />
                  <h3 className="font-semibold">Historique des consultations</h3>
                </div>
                <p className="text-sm text-gray-500">En attente de l'API sécurisée.</p>
              </div>
              <div className="rounded-xl border border-gray-100 p-4">
                <div className="mb-2 flex items-center gap-2 text-teal-700">
                  <Pill size={18} />
                  <h3 className="font-semibold">Ordonnances</h3>
                </div>
                <p className="text-sm text-gray-500">En attente de l'API sécurisée.</p>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

export default Patients;
