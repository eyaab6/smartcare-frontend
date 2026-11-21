
import { useState } from "react";
import { Coffee, Plus, Trash2 } from "lucide-react";

const joursSemaine = [
  "Lundi",
  "Mardi",
  "Mercredi",
  "Jeudi",
  "Vendredi",
  "Samedi",
  "Dimanche"
];

function Pauses({ creneaux }) {
  const [pauses, setPauses] = useState([]);
  const [jour, setJour] = useState("Lundi");
  const [heureDebut, setHeureDebut] = useState("");
  const [heureFin, setHeureFin] = useState("");
  const [message, setMessage] = useState("");

  const ajouterPause = (e) => {
    e.preventDefault();
    setMessage("");

    if (!heureDebut || !heureFin) {
      setMessage("Veuillez renseigner les horaires.");
      return;
    }

    if (heureDebut >= heureFin) {
      setMessage(
        "L'heure de fin doit être après l'heure de début."
      );
      return;
    }

    // Vérifier que la pause est entièrement comprise
    // dans une plage de disponibilité.
    const disponibiliteValide = creneaux.some(
      (c) =>
        c.jour === jour &&
        heureDebut >= c.heureDebut &&
        heureFin <= c.heureFin
    );

    if (!disponibiliteValide) {
      setMessage(
        "La pause doit être comprise dans une plage de disponibilité."
      );
      return;
    }

    // Empêcher deux pauses de se chevaucher.
    const conflit = pauses.some(
      (p) =>
        p.jour === jour &&
        heureDebut < p.heureFin &&
        heureFin > p.heureDebut
    );

    if (conflit) {
      setMessage(
        "Cette pause chevauche une pause existante."
      );
      return;
    }

    const nouvellePause = {
      id: crypto.randomUUID(),
      jour,
      heureDebut,
      heureFin
    };

    setPauses((prev) => [...prev, nouvellePause]);
    setHeureDebut("");
    setHeureFin("");
    setMessage("Pause ajoutée localement.");
  };

  const supprimerPause = (id) => {
    setPauses((prev) =>
      prev.filter((pause) => pause.id !== id)
    );

    setMessage("Pause supprimée localement.");
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-gray-100 flex items-center gap-3">
        <Coffee className="text-teal-600" size={24} />

        <h2 className="text-xl font-semibold text-gray-800">
          Mes pauses horaires
        </h2>
      </div>

      <div className="p-6">
        <form
          onSubmit={ajouterPause}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end"
        >
          <div>
            <label
              htmlFor="jourPause"
              className="block text-sm font-medium text-gray-600 mb-2"
            >
              Jour
            </label>

            <select
              id="jourPause"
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

          <div>
            <label
              htmlFor="debutPause"
              className="block text-sm font-medium text-gray-600 mb-2"
            >
              Début de pause
            </label>

            <input
              id="debutPause"
              type="time"
              value={heureDebut}
              onChange={(e) =>
                setHeureDebut(e.target.value)
              }
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
              required
            />
          </div>

          <div>
            <label
              htmlFor="finPause"
              className="block text-sm font-medium text-gray-600 mb-2"
            >
              Fin de pause
            </label>

            <input
              id="finPause"
              type="time"
              value={heureFin}
              onChange={(e) =>
                setHeureFin(e.target.value)
              }
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
              required
            />
          </div>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-5 py-3 rounded-xl font-medium"
          >
            <Plus size={19} />
            Ajouter
          </button>
        </form>

        {message && (
          <p
            role="status"
            className="mt-4 text-sm text-gray-600"
          >
            {message}
          </p>
        )}

        <div className="mt-8">
          <h3 className="font-semibold text-gray-800 mb-4">
            Pauses ajoutées
          </h3>

          {pauses.length === 0 ? (
            <div className="border border-dashed border-gray-200 rounded-xl p-8 text-center">
              <Coffee
                size={30}
                className="mx-auto text-gray-400 mb-3"
              />

              <p className="text-gray-500 text-sm">
                Aucune pause ajoutée.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {pauses.map((pause) => (
                <div
                  key={pause.id}
                  className="flex items-center justify-between gap-3 p-4 bg-gray-50 rounded-xl"
                >
                  <div>
                    <p className="font-medium text-gray-800">
                      {pause.jour}
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                      {pause.heureDebut} - {pause.heureFin}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => supprimerPause(pause.id)}
                    aria-label={`Supprimer la pause du ${pause.jour}`}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 size={19} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Pauses;
