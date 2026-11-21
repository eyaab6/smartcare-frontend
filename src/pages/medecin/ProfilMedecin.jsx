import { useState } from "react";
import { UserRound, Stethoscope, Mail, Phone, MapPin, ShieldCheck, Info, Pencil, Save, X, AlertCircle } from "lucide-react";

const champs = [
  { cle: "nom", libelle: "Nom", icone: UserRound },
  { cle: "prenom", libelle: "Prénom", icone: UserRound },
  { cle: "specialite", libelle: "Spécialité", icone: Stethoscope },
  { cle: "email", libelle: "Adresse e-mail", icone: Mail },
  { cle: "telephone", libelle: "Téléphone", icone: Phone },
  { cle: "adresseCabinet", libelle: "Adresse du cabinet", icone: MapPin },
  { cle: "numeroOrdre", libelle: "Numéro d'inscription professionnelle", icone: ShieldCheck },
];

export default function ProfilMedecin() {
  // Remplacer par une récupération GET /api/medecins/me après validation du contrat API.
  const [profil, setProfil] = useState(null);
  const [etat, setEtat] = useState("non-charge"); // non-charge | chargement | pret | erreur
  const [edition, setEdition] = useState(false);
  const [formulaire, setFormulaire] = useState({});
  const [message, setMessage] = useState("");

  const commencerEdition = () => {
    if (!profil) return;
    setFormulaire({ ...profil });
    setEdition(true);
    setMessage("");
  };

  const annulerEdition = () => {
    setEdition(false);
    setFormulaire({});
    setMessage("");
  };

  const enregistrer = (e) => {
    e.preventDefault();
    // Ne pas simuler une sauvegarde de données médicales/professionnelles.
    setMessage("Enregistrement indisponible : l'API sécurisée de mise à jour du profil n'est pas encore connectée.");
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Mon profil médecin</h1>
        <p className="text-gray-500 mt-2">Consultez vos informations professionnelles et personnelles.</p>
      </div>

      <div className="flex gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
        <Info size={20} className="text-blue-600 shrink-0" />
        <p className="text-sm text-blue-800">
          Les informations de profil doivent être récupérées depuis votre compte authentifié. Aucune donnée fictive n'est affichée.
        </p>
      </div>

      <section className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-teal-50"><UserRound className="text-teal-600" size={24} /></div>
            <div>
              <h2 className="text-xl font-semibold text-gray-800">Informations du médecin</h2>
              <p className="text-sm text-gray-500">Données du compte connecté</p>
            </div>
          </div>
          {etat === "pret" && profil && !edition && (
            <button type="button" onClick={commencerEdition} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-600 text-white hover:bg-teal-700">
              <Pencil size={17} /> Modifier
            </button>
          )}
        </div>

        {etat === "chargement" ? (
          <div className="p-10 text-center text-gray-500" role="status">Chargement du profil…</div>
        ) : etat === "erreur" ? (
          <div className="p-10 flex items-center justify-center gap-2 text-red-600" role="alert">
            <AlertCircle size={20} /> Impossible de récupérer le profil. Veuillez réessayer ultérieurement.
          </div>
        ) : !profil ? (
          <div className="p-12 text-center">
            <UserRound size={38} className="mx-auto mb-4 text-gray-300" />
            <h3 className="font-semibold text-gray-700">Profil non chargé</h3>
            <p className="mt-2 text-sm text-gray-500 max-w-lg mx-auto">
              Les informations apparaîtront ici après la connexion de l'authentification et de l'API du profil médecin.
            </p>
          </div>
        ) : (
          <form onSubmit={enregistrer} className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {champs.map(({ cle, libelle, icone: Icone }) => (
                <div key={cle}>
                  <label htmlFor={`profil-${cle}`} className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-600">
                    <Icone size={16} /> {libelle}
                  </label>
                  {edition && cle !== "numeroOrdre" && cle !== "email" ? (
                    <input
                      id={`profil-${cle}`}
                      type={cle === "telephone" ? "tel" : "text"}
                      value={formulaire[cle] ?? ""}
                      onChange={(e) => setFormulaire((precedent) => ({ ...precedent, [cle]: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  ) : (
                    <div id={`profil-${cle}`} className="min-h-12 flex items-center px-4 py-3 rounded-xl bg-gray-50 text-gray-700 break-words">
                      {profil[cle] || "Non renseigné"}
                    </div>
                  )}
                </div>
              ))}
            </div>
            {edition && (
              <div className="flex flex-wrap gap-3">
                <button type="submit" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-teal-600 text-white hover:bg-teal-700">
                  <Save size={18} /> Enregistrer
                </button>
                <button type="button" onClick={annulerEdition} className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50">
                  <X size={18} /> Annuler
                </button>
              </div>
            )}
            {message && <p role="status" className="text-sm text-amber-700">{message}</p>}
          </form>
        )}
      </section>

      <section className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6">
        <div className="flex items-center gap-3 mb-3">
          <ShieldCheck className="text-teal-600" size={22} />
          <h2 className="text-lg font-semibold text-gray-800">Sécurité du compte</h2>
        </div>
        <p className="text-sm text-gray-500">
          Le changement de mot de passe, la vérification des droits et la gestion des sessions seront accessibles après l'intégration du service d'authentification sécurisé.
        </p>
      </section>
    </div>
  );
}
