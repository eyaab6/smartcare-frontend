import Pauses from "../../components/Pauses";
import { useState } from "react";
import {
  CalendarDays,
  Clock3,
  Plus,
  Trash2,
  Info,
  Pencil,
  X
} from "lucide-react";

import Indisponibilites from "../../components/Indisponibilites";

const joursSemaine = [
  "Lundi",
  "Mardi",
  "Mercredi",
  "Jeudi",
  "Vendredi",
  "Samedi",
  "Dimanche"
];

function Agenda() {
  // Données locales temporaires.
  // Elles seront remplacées par les données du backend.
  const [creneaux, setCreneaux] = useState([]);

  const [creneauEnModification, setCreneauEnModification] =
    useState(null);

  const [jour, setJour] = useState("Lundi");
  const [heureDebut, setHeureDebut] = useState("");
  const [heureFin, setHeureFin] = useState("");
  const [message, setMessage] = useState("");

  // Réinitialiser le formulaire
  const reinitialiserFormulaire = () => {
    setCreneauEnModification(null);
    setJour("Lundi");
    setHeureDebut("");
    setHeureFin("");
  };

  // Ajouter ou modifier une disponibilité
  const ajouterCreneau = (e) => {
    e.preventDefault();
    setMessage("");

    if (!heureDebut || !heureFin) {
      setMessage("Veuillez renseigner les deux horaires.");
      return;
    }

    if (heureDebut >= heureFin) {
      setMessage(
        "L'heure de fin doit être après l'heure de début."
      );
      return;
    }

    // Vérifier les chevauchements pour le même jour
    const conflit = creneaux.some(
      (c) =>
        c.id !== creneauEnModification &&
        c.jour === jour &&
        heureDebut < c.heureFin &&
        heureFin > c.heureDebut
    );

    if (conflit) {
      setMessage(
        "Ce créneau chevauche une disponibilité existante."
      );
      return;
    }

    if (creneauEnModification !== null) {
      // Modifier un créneau existant
      setCreneaux((prev) =>
        prev.map((c) =>
          c.id === creneauEnModification
            ? { ...c, jour, heureDebut, heureFin }
            : c
        )
      );

      setMessage("Créneau modifié localement.");
    } else {
      // Ajouter un nouveau créneau
      const nouveauCreneau = {
        id: crypto.randomUUID(),
        jour,
        heureDebut,
        heureFin
      };

      setCreneaux((prev) => [...prev, nouveauCreneau]);

      setMessage("Créneau ajouté localement.");
    }

    reinitialiserFormulaire();
  };

  // Préparer la modification d'un créneau
  const modifierCreneau = (creneau) => {
    setCreneauEnModification(creneau.id);
    setJour(creneau.jour);
    setHeureDebut(creneau.heureDebut);
    setHeureFin(creneau.heureFin);
    setMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Supprimer un créneau
  const supprimerCreneau = (id) => {
    setCreneaux((prev) =>
      prev.filter((c) => c.id !== id)
    );

    if (creneauEnModification === id) {
      reinitialiserFormulaire();
    }

    setMessage("Créneau supprimé localement.");
  };

  return (
    <div className="space-y-8">

      {/* En-tête */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Mon agenda
        </h1>

        <p className="text-gray-500 mt-2">
          Organisez vos disponibilités hebdomadaires.
        </p>
      </div>

      {/* Information */}
      <div className="flex gap-3 bg-blue-50 border border-blue-100 rounded-xl p-4">
        <Info
          className="text-blue-600 shrink-0"
          size={20}
        />

        <p className="text-sm text-blue-800">
          Mode préparation : les créneaux ajoutés ou modifiés
          sont temporaires et ne sont pas encore enregistrés
          sur le serveur.
        </p>
      </div>

      {/* Formulaire */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">

        <div className="flex items-center gap-3 mb-6">
          <CalendarDays className="text-teal-600" />

          <h2 className="text-xl font-semibold text-gray-800">
            {creneauEnModification !== null
              ? "Modifier une disponibilité"
              : "Ajouter une disponibilité"}
          </h2>
        </div>

        <form
          onSubmit={ajouterCreneau}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end"
        >

          {/* Jour */}
          <div>
            <label
              htmlFor="jour"
              className="block text-sm font-medium text-gray-600 mb-2"
            >
              Jour
            </label>

            <select
              id="jour"
              value={jour}
              onChange={(e) => setJour(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-white"
            >
              {joursSemaine.map((j) => (
                <option key={j} value={j}>
                  {j}
                </option>
              ))}
            </select>
          </div>

          {/* Heure de début */}
          <div>
            <label
              htmlFor="heureDebut"
              className="block text-sm font-medium text-gray-600 mb-2"
            >
              Heure de début
            </label>

            <input
              id="heureDebut"
              type="time"
              value={heureDebut}
              onChange={(e) =>
                setHeureDebut(e.target.value)
              }
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
              required
            />
          </div>

          {/* Heure de fin */}
          <div>
            <label
              htmlFor="heureFin"
              className="block text-sm font-medium text-gray-600 mb-2"
            >
              Heure de fin
            </label>

            <input
              id="heureFin"
              type="time"
              value={heureFin}
              onChange={(e) =>
                setHeureFin(e.target.value)
              }
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
              required
            />
          </div>

          {/* Bouton principal */}
          <button
            type="submit"
            className="flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-5 py-3 rounded-xl font-medium"
          >
            {creneauEnModification !== null ? (
              <Pencil size={19} />
            ) : (
              <Plus size={19} />
            )}

            {creneauEnModification !== null
              ? "Enregistrer"
              : "Ajouter"}
          </button>
        </form>

        {/* Annuler une modification */}
        {creneauEnModification !== null && (
          <button
            type="button"
            onClick={() => {
              reinitialiserFormulaire();
              setMessage("");
            }}
            className="mt-4 flex items-center gap-2 text-gray-500 hover:text-gray-700 text-sm"
          >
            <X size={17} />
            Annuler la modification
          </button>
        )}

        {message && (
          <p
            role="status"
            className="mt-4 text-sm text-gray-600"
          >
            {message}
          </p>
        )}
      </div>

      {/* Liste des disponibilités */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800">
            Mes disponibilités
          </h2>
        </div>

        {creneaux.length === 0 ? (
          <div className="py-16 px-4 text-center flex flex-col items-center">

            <div className="bg-teal-50 p-4 rounded-full mb-4">
              <Clock3
                size={30}
                className="text-teal-600"
              />
            </div>

            <h3 className="font-semibold text-gray-700">
              Aucun créneau ajouté
            </h3>

            <p className="text-gray-400 text-sm mt-2">
              Ajoutez une disponibilité avec
              le formulaire ci-dessus.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">

            {creneaux.map((c) => (
              <div
                key={c.id}
                className="p-5 flex items-center justify-between gap-3"
              >

                <div>
                  <p className="font-semibold text-gray-800">
                    {c.jour}
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    {c.heureDebut} - {c.heureFin}
                  </p>
                </div>

                <div className="flex items-center gap-2">

                  {/* Modifier */}
                  <button
                    type="button"
                    onClick={() => modifierCreneau(c)}
                    aria-label={`Modifier le créneau du ${c.jour}`}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                  >
                    <Pencil size={19} />
                  </button>

                  {/* Supprimer */}
                  <button
                    type="button"
                    onClick={() => supprimerCreneau(c.id)}
                    aria-label={`Supprimer le créneau du ${c.jour}`}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 size={19} />
                  </button>

                </div>
              </div>
            ))}
          </div>
        )}
      </div>

     {/* Pauses horaires */}
<Pauses creneaux={creneaux} />

{/* Congés et indisponibilités */}
<Indisponibilites />
    </div>
  );
}

export default Agenda;
