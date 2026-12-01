import { useMemo, useState } from "react";
import { ClipboardList, Search, Stethoscope, Info, X, FileText } from "lucide-react";

const CONSULTATIONS_VIDES = [];

// À remplacer par les consultations autorisées renvoyées par l'API Spring Boot.
// Aucun dossier médical fictif n'est créé dans le frontend.
export default function Consultations({ consultations, chargement = false, erreur = "" }) {
  const [recherche, setRecherche] = useState("");
  const [filtre, setFiltre] = useState("tous");
  const [selection, setSelection] = useState(null);
  const [noteBrouillon, setNoteBrouillon] = useState("");

  const liste = Array.isArray(consultations) ? consultations : CONSULTATIONS_VIDES;
  const filtres = useMemo(() => {
    return liste.filter((consultation) => {
      const patient = consultation.patient;
      const nom = [patient?.prenom, patient?.nom].filter(Boolean).join(" ").toLowerCase();
      const rechercheOK = nom.includes(recherche.trim().toLowerCase());
      const statutOK = filtre === "tous" || consultation.statut === filtre;
      return rechercheOK && statutOK;
    });
  }, [liste, recherche, filtre]);

  const ouvrirDetails = (consultation) => {
    setSelection(consultation);
    setNoteBrouillon(consultation.notesMedecin ?? "");
  };

  const fermerDetails = () => {
    setSelection(null);
    setNoteBrouillon("");
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-gray-800">Mes consultations</h1>
        <p className="mt-2 text-gray-500">Retrouvez les consultations et leurs comptes rendus médicaux.</p>
      </header>

      <div className="flex gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
        <Info className="shrink-0 text-blue-600" size={20} />
        <p className="text-sm text-blue-800">
          En attente de connexion à l'API : les consultations et les comptes rendus
          seront chargés depuis le serveur. Les notes saisies ici ne sont pas enregistrées.
        </p>
      </div>

      <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <Stethoscope className="text-teal-600" />
          <h2 className="text-lg font-semibold text-gray-800">Rechercher une consultation</h2>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="relative">
            <Search size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              aria-label="Rechercher un patient"
              placeholder="Nom ou prénom du patient..."
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              className="w-full rounded-xl border border-gray-200 py-3 pl-12 pr-4"
            />
          </div>
          <select
            aria-label="Filtrer les consultations"
            value={filtre}
            onChange={(e) => setFiltre(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3"
          >
            <option value="tous">Tous les statuts</option>
            <option value="planifiee">Planifiée</option>
            <option value="en_cours">En cours</option>
            <option value="terminee">Terminée</option>
            <option value="a_finaliser">À finaliser</option>
          </select>
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-gray-800">Liste des consultations</h2>
        </div>

        {chargement ? (
          <p role="status" className="p-8 text-center text-gray-500">Chargement des consultations...</p>
        ) : erreur ? (
          <p role="alert" className="p-8 text-center text-red-600">{erreur}</p>
        ) : filtres.length === 0 ? (
          <div className="flex flex-col items-center px-4 py-16 text-center">
            <div className="mb-4 rounded-full bg-teal-50 p-4">
              <ClipboardList size={30} className="text-teal-600" />
            </div>
            <h3 className="font-semibold text-gray-700">
              {liste.length === 0 ? "Aucune consultation chargée" : "Aucun résultat"}
            </h3>
            <p className="mt-2 text-sm text-gray-400">
              {liste.length === 0
                ? "Les consultations apparaîtront ici après la connexion à l'API."
                : "Essayez une autre recherche ou un autre filtre."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-500">
                <tr>
                  <th className="px-6 py-4">Patient</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Statut</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtres.map((consultation) => (
                  <tr key={consultation.id} className="border-t border-gray-100">
                    <td className="px-6 py-4 font-medium text-gray-800">
                      {[consultation.patient?.prenom, consultation.patient?.nom].filter(Boolean).join(" ") || "—"}
                    </td>
                    <td className="px-6 py-4 text-gray-600">{consultation.date ?? "—"}</td>
                    <td className="px-6 py-4 text-gray-600">{consultation.statut ?? "—"}</td>
                    <td className="px-6 py-4">
                      <button
                        type="button"
                        onClick={() => ouvrirDetails(consultation)}
                        className="rounded-lg px-3 py-2 font-medium text-teal-700 hover:bg-teal-50"
                      >
                        Voir les détails
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {selection && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={fermerDetails}>
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="titre-consultation"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <h2 id="titre-consultation" className="text-xl font-bold text-gray-800">Détails de la consultation</h2>
                <p className="mt-1 text-sm text-gray-500">{selection.date ?? "Date non renseignée"}</p>
              </div>
              <button type="button" aria-label="Fermer" onClick={fermerDetails} className="rounded-lg p-2 hover:bg-gray-100">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5">
              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-xs text-gray-500">Patient</p>
                <p className="font-semibold text-gray-800">
                  {[selection.patient?.prenom, selection.patient?.nom].filter(Boolean).join(" ") || "—"}
                </p>
                <p className="mt-2 text-xs text-gray-500">Statut : {selection.statut ?? "—"}</p>
              </div>

              <div>
                <h3 className="mb-2 flex items-center gap-2 font-semibold text-gray-800">
                  <FileText size={18} className="text-teal-600" /> Compte rendu médical
                </h3>
                <p className="rounded-xl border border-gray-100 bg-gray-50 p-4 text-sm text-gray-700 whitespace-pre-wrap">
                  {selection.compteRendu ?? "Aucun compte rendu disponible."}
                </p>
              </div>

              <div>
                <label htmlFor="notes-consultation" className="mb-2 block font-semibold text-gray-800">
                  Notes du médecin (brouillon local)
                </label>
                <textarea
                  id="notes-consultation"
                  rows={5}
                  value={noteBrouillon}
                  onChange={(e) => setNoteBrouillon(e.target.value)}
                  placeholder="Saisir des notes de consultation..."
                  className="w-full rounded-xl border border-gray-200 p-3"
                />
                <p className="mt-2 text-xs text-amber-700">
                  Brouillon non sauvegardé : ne saisissez pas de données médicales réelles avant la mise en place de l'enregistrement sécurisé.
                </p>
              </div>

              <button
                type="button"
                onClick={fermerDetails}
                className="rounded-xl bg-teal-600 px-5 py-3 font-medium text-white hover:bg-teal-700"
              >
                Fermer
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
