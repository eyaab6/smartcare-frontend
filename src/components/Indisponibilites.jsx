
import { useState } from "react";
import { CalendarOff, Plus, Trash2 } from "lucide-react";

function Indisponibilites() {
  const [indisponibilites, setIndisponibilites] = useState([]);
  const [type, setType] = useState("conge");
  const [dateDebut, setDateDebut] = useState("");
  const [dateFin, setDateFin] = useState("");
  const [message, setMessage] = useState("");

  const ajouter = (e) => {
    e.preventDefault();
    setMessage("");

    if (!dateDebut || !dateFin) {
      setMessage("Veuillez renseigner les deux dates.");
      return;
    }

    if (dateFin < dateDebut) {
      setMessage("La date de fin doit être après la date de début.");
      return;
    }

    const conflit = indisponibilites.some(
      (item) =>
        dateDebut <= item.dateFin &&
        dateFin >= item.dateDebut
    );

    if (conflit) {
      setMessage("Cette période chevauche une indisponibilité existante.");
      return;
    }

    const nouvelleIndisponibilite = {
      id: crypto.randomUUID(),
      type,
      dateDebut,
      dateFin
    };

    setIndisponibilites((prev) => [
      ...prev,
      nouvelleIndisponibilite
    ]);

    setDateDebut("");
    setDateFin("");
    setMessage("Indisponibilité ajoutée localement (non enregistrée).");
  };

  const supprimer = (id) => {
    setIndisponibilites((prev) =>
      prev.filter((item) => item.id !== id)
    );
    setMessage("Indisponibilité supprimée localement.");
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-gray-100 flex items-center gap-3">
        <CalendarOff className="text-teal-600" size={24} />
        <h2 className="text-xl font-semibold text-gray-800">
          Congés et indisponibilités
        </h2>
      </div>

      <div className="p-6">
        <form
          onSubmit={ajouter}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end"
        >
          <div>
            <label
              htmlFor="typeAbsence"
              className="block text-sm font-medium text-gray-600 mb-2"
            >
              Type
            </label>
            <select
              id="typeAbsence"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-white"
            >
              <option value="conge">Congé</option>
              <option value="indisponibilite">Indisponibilité</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="dateDebut"
              className="block text-sm font-medium text-gray-600 mb-2"
            >
              Date de début
            </label>
            <input
              id="dateDebut"
              type="date"
              value={dateDebut}
              onChange={(e) => setDateDebut(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
              required
            />
          </div>

          <div>
            <label
              htmlFor="dateFin"
              className="block text-sm font-medium text-gray-600 mb-2"
            >
              Date de fin
            </label>
            <input
              id="dateFin"
              type="date"
              value={dateFin}
              min={dateDebut || undefined}
              onChange={(e) => setDateFin(e.target.value)}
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
          <p role="status" className="mt-4 text-sm text-gray-600">
            {message}
          </p>
        )}

        <div className="mt-8">
          <h3 className="font-semibold text-gray-800 mb-4">
            Périodes enregistrées localement
          </h3>

          {indisponibilites.length === 0 ? (
            <div className="border border-dashed border-gray-200 rounded-xl p-8 text-center">
              <CalendarOff
                size={30}
                className="mx-auto text-gray-400 mb-3"
              />
              <p className="text-gray-500 text-sm">
                Aucune indisponibilité ajoutée.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {indisponibilites.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 p-4 bg-gray-50 rounded-xl"
                >
                  <div>
                    <p className="font-medium text-gray-800">
                      {item.type === "conge"
                        ? "Congé"
                        : "Indisponibilité"}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      Du {item.dateDebut} au {item.dateFin}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => supprimer(item.id)}
                    aria-label="Supprimer cette indisponibilité"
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

export default Indisponibilites;
