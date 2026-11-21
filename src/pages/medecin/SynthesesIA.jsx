import { useMemo, useState } from "react";
import {
  BrainCircuit, Search, FileText, CheckCircle2, XCircle,
  Pencil, Info, X, AlertCircle, LoaderCircle
} from "lucide-react";

const STATUTS = ["Tous", "En attente", "Approuvée", "Rejetée"];
const BADGES = {
  "En attente": "bg-amber-50 text-amber-700",
  "Approuvée": "bg-green-50 text-green-700",
  "Rejetée": "bg-red-50 text-red-700"
};

export default function SynthesesIA() {
  // À remplacer par un chargement depuis une API authentifiée.
  const [syntheses, setSyntheses] = useState([]);
  const [chargement] = useState(false);
  const [erreur] = useState("");
  const [recherche, setRecherche] = useState("");
  const [statut, setStatut] = useState("Tous");
  const [selection, setSelection] = useState(null);
  const [texteCorrige, setTexteCorrige] = useState("");
  const [motifRejet, setMotifRejet] = useState("");
  const [edition, setEdition] = useState(false);
  const [message, setMessage] = useState("");

  const resultats = useMemo(() => syntheses.filter((s) => {
    const nom = `${s.patient?.prenom ?? ""} ${s.patient?.nom ?? ""}`.toLowerCase();
    const rechercheOK = nom.includes(recherche.trim().toLowerCase());
    return rechercheOK && (statut === "Tous" || s.statut === statut);
  }), [syntheses, recherche, statut]);

  const ouvrir = (s) => {
    setSelection(s);
    setTexteCorrige(s.texteCorrige ?? s.texteGenere ?? "");
    setMotifRejet("");
    setEdition(false);
    setMessage("");
  };

  const fermer = () => {
    setSelection(null);
    setEdition(false);
    setMessage("");
  };

  const modifierLocalement = (changements, confirmation) => {
    if (!selection) return;
    const nouvelle = { ...selection, ...changements };
    setSyntheses((prev) => prev.map((s) => s.id === selection.id ? nouvelle : s));
    setSelection(nouvelle);
    setMessage(confirmation + " (modification locale non enregistrée sur le serveur)");
  };

  const enregistrerCorrection = () => {
    if (!texteCorrige.trim()) {
      setMessage("Le texte corrigé ne peut pas être vide.");
      return;
    }
    modifierLocalement({ texteCorrige: texteCorrige.trim() }, "Correction préparée");
    setEdition(false);
  };

  const approuver = () => {
    if (!selection || selection.statut !== "En attente") return;
    const contenu = (selection.texteCorrige ?? selection.texteGenere ?? "").trim();
    if (!contenu) {
      setMessage("Impossible d'approuver une synthèse vide.");
      return;
    }
    if (!window.confirm("Approuver cette synthèse localement ? Cette action n'est pas transmise au serveur.")) return;
    modifierLocalement({ statut: "Approuvée" }, "Synthèse approuvée");
  };

  const rejeter = () => {
    if (!selection || selection.statut !== "En attente") return;
    if (!motifRejet.trim()) {
      setMessage("Indiquez un motif de rejet.");
      return;
    }
    modifierLocalement({ statut: "Rejetée", motifRejet: motifRejet.trim() }, "Synthèse rejetée");
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-gray-800">Synthèses IA</h1>
        <p className="text-gray-500 mt-2">Relisez, corrigez et validez les synthèses médicales générées par l'IA.</p>
      </header>

      <div className="flex gap-3 bg-blue-50 border border-blue-100 rounded-xl p-4" role="note">
        <Info className="text-blue-600 shrink-0" size={20} />
        <p className="text-sm text-blue-800">Mode préparation : aucune synthèse n'est chargée et les modifications ne sont pas sauvegardées. La validation définitive et la traçabilité devront être gérées par le backend.</p>
      </div>

      <section className="bg-white border border-gray-100 shadow-sm rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-5">
          <BrainCircuit className="text-teal-600" />
          <h2 className="text-lg font-semibold text-gray-800">Rechercher une synthèse</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input aria-label="Rechercher un patient" value={recherche} onChange={(e) => setRecherche(e.target.value)} placeholder="Rechercher un patient..." className="w-full border border-gray-200 rounded-xl py-3 pl-12 pr-4" />
          </div>
          <select aria-label="Filtrer par statut" value={statut} onChange={(e) => setStatut(e.target.value)} className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-white">
            {STATUTS.map((s) => <option key={s} value={s}>{s === "Tous" ? "Tous les statuts" : s}</option>)}
          </select>
        </div>
      </section>

      <section className="bg-white border border-gray-100 shadow-sm rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800">Liste des synthèses</h2>
        </div>
        {chargement ? (
          <div className="p-12 text-center text-gray-500 flex justify-center items-center gap-2" role="status"><LoaderCircle className="animate-spin" /> Chargement des synthèses...</div>
        ) : erreur ? (
          <div className="p-12 text-center text-red-600 flex justify-center items-center gap-2" role="alert"><AlertCircle /> {erreur}</div>
        ) : resultats.length === 0 ? (
          <div className="py-16 px-4 text-center flex flex-col items-center">
            <div className="bg-teal-50 p-4 rounded-full mb-4"><FileText size={30} className="text-teal-600" /></div>
            <h3 className="font-semibold text-gray-700">Aucune synthèse à afficher</h3>
            <p className="text-gray-400 text-sm mt-2">Les synthèses autorisées apparaîtront ici après connexion au serveur.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-500"><tr><th className="px-6 py-4">Patient</th><th className="px-6 py-4">Consultation</th><th className="px-6 py-4">Statut</th><th className="px-6 py-4">Action</th></tr></thead>
              <tbody>
                {resultats.map((s) => (
                  <tr key={s.id} className="border-t border-gray-100">
                    <td className="px-6 py-4">{[s.patient?.prenom, s.patient?.nom].filter(Boolean).join(" ") || "—"}</td>
                    <td className="px-6 py-4">{s.dateConsultation ?? "—"}</td>
                    <td className="px-6 py-4"><span className={`px-3 py-1 rounded-full text-xs ${BADGES[s.statut] ?? "bg-gray-100 text-gray-700"}`}>{s.statut ?? "—"}</span></td>
                    <td className="px-6 py-4"><button onClick={() => ouvrir(s)} className="text-teal-700 hover:underline font-medium">Examiner</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {selection && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) fermer(); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="titre-synthese" className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-xl p-6 space-y-5">
            <div className="flex justify-between items-start gap-4">
              <div>
                <h2 id="titre-synthese" className="text-xl font-bold text-gray-800">Examen de la synthèse</h2>
                <p className="text-sm text-gray-500 mt-1">{[selection.patient?.prenom, selection.patient?.nom].filter(Boolean).join(" ") || "Patient non renseigné"}</p>
              </div>
              <button type="button" aria-label="Fermer" onClick={fermer} className="p-2 rounded-lg hover:bg-gray-100"><X size={20} /></button>
            </div>
            <div className="rounded-xl bg-amber-50 border border-amber-100 p-4 text-sm text-amber-900">Le contenu généré par l'IA doit être vérifié par le médecin. Il ne constitue pas un diagnostic autonome.</div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Synthèse générée</h3>
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 whitespace-pre-wrap text-sm text-gray-700">{selection.texteGenere || "Aucun texte disponible."}</div>
            </div>
            <div>
              <div className="flex items-center justify-between gap-3 mb-2">
                <h3 className="font-semibold text-gray-800">Version corrigée par le médecin</h3>
                {selection.statut === "En attente" && !edition && <button type="button" onClick={() => setEdition(true)} className="text-sm text-teal-700 flex items-center gap-1"><Pencil size={16} /> Corriger</button>}
              </div>
              {edition ? (
                <div className="space-y-3">
                  <textarea aria-label="Texte corrigé" value={texteCorrige} onChange={(e) => setTexteCorrige(e.target.value)} rows={8} className="w-full border border-gray-200 rounded-xl p-3" />
                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={enregistrerCorrection} className="bg-teal-600 hover:bg-teal-700 text-white rounded-xl px-4 py-2">Enregistrer localement</button>
                    <button type="button" onClick={() => { setEdition(false); setTexteCorrige(selection.texteCorrige ?? selection.texteGenere ?? ""); }} className="border border-gray-200 rounded-xl px-4 py-2">Annuler</button>
                  </div>
                </div>
              ) : (
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 whitespace-pre-wrap text-sm text-gray-700">{selection.texteCorrige || "Aucune correction enregistrée."}</div>
              )}
            </div>
            {selection.statut === "En attente" && !edition && (
              <div className="space-y-3 border-t border-gray-100 pt-4">
                <label htmlFor="motif-rejet" className="block text-sm font-medium text-gray-700">Motif de rejet (obligatoire pour rejeter)</label>
                <textarea id="motif-rejet" value={motifRejet} onChange={(e) => setMotifRejet(e.target.value)} rows={2} className="w-full border border-gray-200 rounded-xl p-3" placeholder="Motif du rejet..." />
                <div className="flex flex-wrap gap-3">
                  <button type="button" onClick={approuver} className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-xl"><CheckCircle2 size={18} /> Approuver localement</button>
                  <button type="button" onClick={rejeter} className="flex items-center gap-2 border border-red-200 text-red-700 hover:bg-red-50 px-4 py-2 rounded-xl"><XCircle size={18} /> Rejeter localement</button>
                </div>
              </div>
            )}
            {selection.motifRejet && <p className="text-sm text-red-700">Motif du rejet : {selection.motifRejet}</p>}
            {message && <p role="status" className="text-sm text-gray-600">{message}</p>}
          </section>
        </div>
      )}
    </div>
  );
}
