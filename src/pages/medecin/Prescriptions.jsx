import { useEffect, useMemo, useState } from "react";
import {
  ClipboardList, Search, FilePlus2, X, Info, AlertCircle,
  LoaderCircle, FileText, Eye
} from "lucide-react";

const STATUTS = ["Tous", "Brouillon", "Validée", "Annulée"];

const etatInitial = {
  consultationId: "",
  patientId: "",
  patientNom: "",
  instructions: "",
};

export default function Prescriptions() {
  // À remplacer par les réponses des API authentifiées.
  const [prescriptions, setPrescriptions] = useState([]);
  const [consultations, setConsultations] = useState([]);
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState("");
  const [recherche, setRecherche] = useState("");
  const [statut, setStatut] = useState("Tous");
  const [formulaireOuvert, setFormulaireOuvert] = useState(false);
  const [selection, setSelection] = useState(null);
  const [formulaire, setFormulaire] = useState(etatInitial);
  const [lignes, setLignes] = useState([{ id: crypto.randomUUID(), medicament: "", posologie: "", duree: "" }]);
  const [message, setMessage] = useState("");

  // À connecter plus tard : GET /.../prescriptions et GET /.../consultations
  // Ne pas utiliser de données patients fictives dans cet écran.
  useEffect(() => {
    setChargement(false);
  }, []);

  const resultat = useMemo(() => prescriptions.filter((p) => {
    const texte = `${p.patientNom ?? ""} ${p.reference ?? ""}`.toLowerCase();
    return texte.includes(recherche.trim().toLowerCase()) &&
      (statut === "Tous" || p.statut === statut);
  }), [prescriptions, recherche, statut]);

  const consultationSelectionnee = consultations.find((c) => String(c.id) === formulaire.consultationId);

  const choisirConsultation = (id) => {
    const consultation = consultations.find((c) => String(c.id) === id);
    setFormulaire({
      consultationId: id,
      patientId: consultation?.patient?.id ?? "",
      patientNom: consultation?.patient?.nomComplet ?? "",
      instructions: "",
    });
  };

  const ajouterLigne = () => setLignes((prev) => [
    ...prev, { id: crypto.randomUUID(), medicament: "", posologie: "", duree: "" }
  ]);

  const modifierLigne = (id, champ, valeur) => setLignes((prev) =>
    prev.map((ligne) => ligne.id === id ? { ...ligne, [champ]: valeur } : ligne)
  );

  const retirerLigne = (id) => setLignes((prev) => prev.filter((ligne) => ligne.id !== id));

  const fermerFormulaire = () => {
    setFormulaireOuvert(false);
    setFormulaire(etatInitial);
    setLignes([{ id: crypto.randomUUID(), medicament: "", posologie: "", duree: "" }]);
    setMessage("");
  };

  const soumettre = (e) => {
    e.preventDefault();
    if (!consultationSelectionnee) {
      setMessage("Sélectionnez une consultation autorisée avant de rédiger une prescription.");
      return;
    }
    if (!lignes.length || lignes.some((l) => !l.medicament.trim() || !l.posologie.trim() || !l.duree.trim())) {
      setMessage("Renseignez le médicament, la posologie et la durée de chaque ligne.");
      return;
    }
    // Intentionnellement : pas d'enregistrement local qui simulerait une ordonnance validée.
    // À intégrer : POST API, contrôle des droits, validation médicale et audit côté serveur.
    setMessage("Formulaire vérifié. L'enregistrement sécurisé sera disponible après connexion au backend.");
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Prescriptions</h1>
          <p className="text-gray-500 mt-2">Consultez les ordonnances et préparez leur rédaction après une consultation.</p>
        </div>
        <button type="button" onClick={() => { setFormulaireOuvert(true); setMessage(""); }}
          className="inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl px-5 py-3 font-medium">
          <FilePlus2 size={19} /> Nouvelle prescription
        </button>
      </div>

      <div className="flex items-start gap-3 bg-blue-50 border border-blue-100 rounded-xl p-4 text-blue-800 text-sm">
        <Info size={20} className="shrink-0" />
        <p>Mode préparation : aucune ordonnance n'est enregistrée ni émise. Les données et les consultations autorisées seront chargées depuis Spring Boot.</p>
      </div>

      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h2 className="font-semibold text-lg text-gray-800 mb-4">Rechercher une prescription</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={recherche} onChange={(e) => setRecherche(e.target.value)}
              placeholder="Patient ou référence..." aria-label="Rechercher une prescription"
              className="w-full border border-gray-200 rounded-xl py-3 pl-12 pr-4" />
          </div>
          <select value={statut} onChange={(e) => setStatut(e.target.value)} aria-label="Filtrer par statut"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-white">
            {STATUTS.map((s) => <option key={s} value={s}>{s === "Tous" ? "Tous les statuts" : s}</option>)}
          </select>
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <h2 className="p-6 border-b border-gray-100 text-xl font-semibold text-gray-800">Liste des prescriptions</h2>
        {chargement ? (
          <div className="flex justify-center items-center gap-2 p-12 text-gray-500" role="status"><LoaderCircle className="animate-spin" /> Chargement...</div>
        ) : erreur ? (
          <div className="flex justify-center items-center gap-2 p-12 text-red-600" role="alert"><AlertCircle /> {erreur}</div>
        ) : resultat.length === 0 ? (
          <div className="flex flex-col items-center text-center p-14">
            <ClipboardList size={34} className="text-teal-600 mb-3" />
            <h3 className="font-semibold text-gray-700">Aucune prescription à afficher</h3>
            <p className="text-sm text-gray-500 mt-2">{recherche || statut !== "Tous" ? "Aucun résultat pour ces filtres." : "Les prescriptions apparaîtront après le chargement depuis le serveur."}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-500"><tr><th className="p-4">Référence</th><th className="p-4">Patient</th><th className="p-4">Date</th><th className="p-4">Statut</th><th className="p-4">Détails</th></tr></thead>
              <tbody>{resultat.map((p) => (
                <tr key={p.id} className="border-t border-gray-100">
                  <td className="p-4">{p.reference ?? "—"}</td>
                  <td className="p-4">{p.patientNom ?? "—"}</td>
                  <td className="p-4">{p.date ?? "—"}</td>
                  <td className="p-4">{p.statut ?? "—"}</td>
                  <td className="p-4"><button type="button" onClick={() => setSelection(p)} className="text-teal-700 flex items-center gap-1 hover:underline"><Eye size={16} /> Voir</button></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </section>

      {formulaireOuvert && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" role="presentation">
          <div role="dialog" aria-modal="true" aria-labelledby="titre-prescription" className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-xl p-6">
            <div className="flex justify-between items-start gap-3 mb-5">
              <div><h2 id="titre-prescription" className="text-xl font-bold text-gray-800">Nouvelle prescription</h2><p className="text-sm text-gray-500 mt-1">Préparation uniquement — aucun enregistrement médical</p></div>
              <button type="button" onClick={fermerFormulaire} aria-label="Fermer" className="p-2 rounded-lg hover:bg-gray-100"><X /></button>
            </div>
            <form onSubmit={soumettre} className="space-y-5">
              <div>
                <label htmlFor="consultation-prescription" className="block text-sm font-medium text-gray-700 mb-2">Consultation associée</label>
                <select id="consultation-prescription" value={formulaire.consultationId} onChange={(e) => choisirConsultation(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-white" required>
                  <option value="">Sélectionner une consultation</option>
                  {consultations.map((c) => <option key={c.id} value={String(c.id)}>{c.date ?? "Date non renseignée"} — {c.patient?.nomComplet ?? "Patient"}</option>)}
                </select>
                {consultations.length === 0 && <p className="text-sm text-amber-700 mt-2">Aucune consultation chargée. La rédaction sera disponible après connexion de l'API.</p>}
              </div>
              {formulaire.patientNom && <p className="text-sm text-gray-600">Patient : <strong>{formulaire.patientNom}</strong></p>}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-800">Lignes de prescription</h3>
                {lignes.map((ligne, index) => (
                  <div key={ligne.id} className="border border-gray-200 rounded-xl p-4 space-y-3">
                    <div className="flex justify-between items-center"><span className="text-sm font-medium">Ligne {index + 1}</span><button type="button" onClick={() => retirerLigne(ligne.id)} disabled={lignes.length === 1} className="text-red-600 text-sm disabled:opacity-40">Retirer</button></div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <label className="text-sm">Médicament<input value={ligne.medicament} onChange={(e) => modifierLigne(ligne.id, "medicament", e.target.value)} className="block w-full mt-1 border border-gray-200 rounded-lg p-3" required /></label>
                      <label className="text-sm">Posologie<input value={ligne.posologie} onChange={(e) => modifierLigne(ligne.id, "posologie", e.target.value)} className="block w-full mt-1 border border-gray-200 rounded-lg p-3" required /></label>
                      <label className="text-sm">Durée<input value={ligne.duree} onChange={(e) => modifierLigne(ligne.id, "duree", e.target.value)} className="block w-full mt-1 border border-gray-200 rounded-lg p-3" required /></label>
                    </div>
                  </div>
                ))}
                <button type="button" onClick={ajouterLigne} className="text-teal-700 font-medium text-sm">+ Ajouter une ligne</button>
              </div>
              <label className="block text-sm font-medium text-gray-700">Instructions complémentaires
                <textarea rows={3} value={formulaire.instructions} onChange={(e) => setFormulaire((p) => ({ ...p, instructions: e.target.value }))} className="block w-full mt-2 border border-gray-200 rounded-xl p-3" />
              </label>
              {message && <p role="status" className="text-sm text-amber-800 bg-amber-50 p-3 rounded-lg">{message}</p>}
              <div className="flex justify-end gap-3"><button type="button" onClick={fermerFormulaire} className="border border-gray-200 px-5 py-3 rounded-xl">Fermer</button><button type="submit" className="bg-teal-600 text-white px-5 py-3 rounded-xl">Vérifier le formulaire</button></div>
            </form>
          </div>
        </div>
      )}

      {selection && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" role="presentation">
          <div role="dialog" aria-modal="true" aria-labelledby="titre-detail-prescription" className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-xl">
            <div className="flex justify-between items-center mb-4"><h2 id="titre-detail-prescription" className="text-xl font-bold">Détail de la prescription</h2><button type="button" onClick={() => setSelection(null)} aria-label="Fermer"><X /></button></div>
            <div className="space-y-3 text-sm"><p><strong>Référence :</strong> {selection.reference ?? "—"}</p><p><strong>Patient :</strong> {selection.patientNom ?? "—"}</p><p><strong>Date :</strong> {selection.date ?? "—"}</p><p><strong>Statut :</strong> {selection.statut ?? "—"}</p></div>
            <div className="mt-5 bg-gray-50 p-4 rounded-xl text-gray-600 text-sm flex gap-2"><FileText className="shrink-0" size={18} /> Le détail médical sera affiché après intégration d'une API sécurisée.</div>
          </div>
        </div>
      )}
    </div>
  );
}
