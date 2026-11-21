import { useMemo, useState } from 'react';
import { CalendarDays, Search, CalendarX, Info, Check, CalendarClock, X, Eye, RotateCcw } from 'lucide-react';

// À remplacer par les données de l'API Spring Boot lors de l'intégration.
// Structure attendue à valider avec l'équipe backend :
// { id, patient: { nom }, date: 'YYYY-MM-DD', heure: 'HH:mm', statut, motif }
const STATUTS = ['Demandé', 'Confirmé', 'Reporté', 'Annulé', 'Terminé', 'Absent'];
const COULEURS = {
  Demandé: 'bg-amber-50 text-amber-700',
  Confirmé: 'bg-green-50 text-green-700',
  Reporté: 'bg-blue-50 text-blue-700',
  Annulé: 'bg-red-50 text-red-700',
  Terminé: 'bg-slate-100 text-slate-700',
  Absent: 'bg-orange-50 text-orange-700',
};

export default function RendezVous() {
  const [rendezVous, setRendezVous] = useState([]);
  const [recherche, setRecherche] = useState('');
  const [filtre, setFiltre] = useState('Tous');
  const [selection, setSelection] = useState(null);
  const [action, setAction] = useState(null);
  const [nouvelleDate, setNouvelleDate] = useState('');
  const [nouvelleHeure, setNouvelleHeure] = useState('');
  const [message, setMessage] = useState('');

  const resultats = useMemo(() => rendezVous.filter(rdv => {
    const nom = rdv.patient?.nom ?? '';
    return nom.toLocaleLowerCase('fr').includes(recherche.toLocaleLowerCase('fr')) &&
      (filtre === 'Tous' || rdv.statut === filtre);
  }), [rendezVous, recherche, filtre]);

  const ouvrir = (rdv, type) => {
    setSelection(rdv);
    setAction(type);
    setNouvelleDate(rdv.date ?? '');
    setNouvelleHeure(rdv.heure ?? '');
    setMessage('');
  };

  const fermer = () => {
    setSelection(null);
    setAction(null);
    setMessage('');
  };

  const appliquerAction = (e) => {
    e.preventDefault();
    if (!selection || !['confirmer', 'reporter', 'annuler'].includes(action)) return;
    if (action === 'reporter') {
      if (!nouvelleDate || !nouvelleHeure) {
        setMessage('Veuillez renseigner la nouvelle date et la nouvelle heure.');
        return;
      }
      const debut = new Date(`${nouvelleDate}T${nouvelleHeure}:00`);
      if (Number.isNaN(debut.getTime()) || debut <= new Date()) {
        setMessage('Choisissez une date et une heure futures.');
        return;
      }
      const conflitLocal = rendezVous.some(rdv =>
        rdv.id !== selection.id && rdv.date === nouvelleDate &&
        rdv.heure === nouvelleHeure && !['Annulé', 'Absent'].includes(rdv.statut)
      );
      if (conflitLocal) {
        setMessage('Un autre rendez-vous local occupe déjà cet horaire.');
        return;
      }
    }
    const statut = action === 'confirmer' ? 'Confirmé' : action === 'annuler' ? 'Annulé' : 'Reporté';
    setRendezVous(prev => prev.map(rdv => rdv.id === selection.id ? {
      ...rdv,
      statut,
      ...(action === 'reporter' ? { date: nouvelleDate, heure: nouvelleHeure } : {}),
    } : rdv));
    setMessage('Modification locale effectuée. Aucune donnée n’a été envoyée au serveur.');
    setAction('resultat');
  };

  return (
    <div className="space-y-7">
      <header>
        <h1 className="text-3xl font-bold text-slate-800">Mes rendez-vous</h1>
        <p className="mt-2 text-slate-500">Consultez et gérez les demandes de rendez-vous de vos patients.</p>
      </header>

      <div className="flex gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-800">
        <Info className="shrink-0" size={20} />
        <p>Mode préparation : aucune API n'est connectée. Les rendez-vous ne sont pas encore chargés. Les actions seront validées et enregistrées par le backend, qui contrôlera les conflits de créneaux et déclenchera les notifications.</p>
      </div>

      <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold text-slate-800"><Search className="text-teal-600" size={21} /> Rechercher un rendez-vous</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-600">Nom du patient</span>
            <input value={recherche} onChange={e => setRecherche(e.target.value)} placeholder="Rechercher un patient..." className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-teal-500" />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-600">Statut</span>
            <select value={filtre} onChange={e => setFiltre(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-teal-500">
              <option value="Tous">Tous les statuts</option>
              {STATUTS.map(statut => <option key={statut} value={statut}>{statut}</option>)}
            </select>
          </label>
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-6">
          <h2 className="text-xl font-semibold text-slate-800">Liste des rendez-vous</h2>
          <span className="text-sm text-slate-400">{rendezVous.length === 0 ? 'Données non chargées' : `${resultats.length} résultat(s)`}</span>
        </div>
        {rendezVous.length === 0 ? (
          <div className="flex flex-col items-center px-4 py-16 text-center">
            <div className="mb-4 rounded-full bg-teal-50 p-4"><CalendarX size={30} className="text-teal-600" /></div>
            <h3 className="font-semibold text-slate-700">Rendez-vous non chargés</h3>
            <p className="mt-2 max-w-md text-sm text-slate-400">La liste sera disponible après connexion à l'API Spring Boot.</p>
          </div>
        ) : resultats.length === 0 ? (
          <div className="py-14 text-center text-sm text-slate-500">Aucun rendez-vous ne correspond aux filtres.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead className="bg-slate-50 text-slate-500"><tr><th className="px-6 py-4">Patient</th><th className="px-6 py-4">Date</th><th className="px-6 py-4">Heure</th><th className="px-6 py-4">Statut</th><th className="px-6 py-4">Actions</th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {resultats.map(rdv => <tr key={rdv.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-800">{rdv.patient?.nom ?? '—'}</td>
                  <td className="px-6 py-4 text-slate-600">{rdv.date ?? '—'}</td>
                  <td className="px-6 py-4 text-slate-600">{rdv.heure ?? '—'}</td>
                  <td className="px-6 py-4"><span className={`rounded-full px-3 py-1 text-xs font-medium ${COULEURS[rdv.statut] ?? 'bg-slate-100 text-slate-600'}`}>{rdv.statut ?? '—'}</span></td>
                  <td className="px-6 py-4"><div className="flex flex-wrap gap-2">
                    <button onClick={() => ouvrir(rdv, 'details')} className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100" title="Détails" aria-label="Voir les détails"><Eye size={17} /></button>
                    {rdv.statut === 'Demandé' && <button onClick={() => ouvrir(rdv, 'confirmer')} className="rounded-lg bg-green-50 p-2 text-green-700 hover:bg-green-100" title="Confirmer" aria-label="Confirmer"><Check size={17} /></button>}
                    {['Demandé', 'Confirmé', 'Reporté'].includes(rdv.statut) && <>
                      <button onClick={() => ouvrir(rdv, 'reporter')} className="rounded-lg bg-blue-50 p-2 text-blue-700 hover:bg-blue-100" title="Reporter" aria-label="Reporter"><CalendarClock size={17} /></button>
                      <button onClick={() => ouvrir(rdv, 'annuler')} className="rounded-lg bg-red-50 p-2 text-red-700 hover:bg-red-100" title="Annuler" aria-label="Annuler"><X size={17} /></button>
                    </>}
                  </div></td>
                </tr>)}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {selection && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) fermer(); }}>
        <div role="dialog" aria-modal="true" aria-labelledby="rdv-modal-title" className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
          <div className="mb-5 flex items-start justify-between gap-3"><h2 id="rdv-modal-title" className="text-xl font-semibold text-slate-800">{action === 'details' ? 'Détails du rendez-vous' : action === 'confirmer' ? 'Confirmer le rendez-vous' : action === 'reporter' ? 'Reporter le rendez-vous' : action === 'annuler' ? 'Annuler le rendez-vous' : 'Modification locale'}</h2><button onClick={fermer} aria-label="Fermer" className="rounded-lg p-1 hover:bg-slate-100"><X size={20} /></button></div>
          {action === 'resultat' ? <><p role="status" className="mb-5 text-sm text-teal-700">{message}</p><button onClick={fermer} className="rounded-xl bg-teal-600 px-5 py-3 text-white">Fermer</button></> : <form onSubmit={appliquerAction} className="space-y-4">
            <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600 space-y-2">
              <p><strong>Patient :</strong> {selection.patient?.nom ?? '—'}</p>
              <p><strong>Date :</strong> {selection.date ?? '—'}</p>
              <p><strong>Heure :</strong> {selection.heure ?? '—'}</p>
              <p><strong>Statut :</strong> {selection.statut ?? '—'}</p>
              {selection.motif && <p><strong>Motif :</strong> {selection.motif}</p>}
            </div>
            {action === 'reporter' && <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium text-slate-700">Nouvelle date<input type="date" required value={nouvelleDate} onChange={e => setNouvelleDate(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" /></label>
              <label className="text-sm font-medium text-slate-700">Nouvelle heure<input type="time" required value={nouvelleHeure} onChange={e => setNouvelleHeure(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" /></label>
            </div>}
            {action === 'reporter' && <p className="text-xs text-amber-700">Le contrôle local ne vérifie que les horaires identiques. Le backend devra vérifier les durées, les disponibilités, les pauses et les conflits réels avant d'accepter le report.</p>}
            {message && <p role="alert" className="text-sm text-red-600">{message}</p>}
            <div className="flex flex-wrap justify-end gap-3">
              <button type="button" onClick={fermer} className="rounded-xl border border-slate-200 px-5 py-3 text-slate-600">Fermer</button>
              {action !== 'details' && <button type="submit" className="rounded-xl bg-teal-600 px-5 py-3 font-medium text-white hover:bg-teal-700">{action === 'confirmer' ? 'Confirmer localement' : action === 'reporter' ? 'Reporter localement' : 'Annuler localement'}</button>}
            </div>
          </form>}
        </div>
      </div>}
    </div>
  );
}
