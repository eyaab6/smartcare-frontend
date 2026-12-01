import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HeartPulse, Eye, EyeOff } from 'lucide-react';

const fields = [
  ['nom', 'Nom', 'text'], ['prenom', 'Prénom', 'text'],
  ['email', 'Adresse e-mail', 'email'], ['telephone', 'Téléphone', 'tel'],
  ['specialite', 'Spécialité', 'text'], ['identifiantProfessionnel', 'Identifiant professionnel', 'text'],
  ['password', 'Mot de passe', 'password'], ['confirmation', 'Confirmer le mot de passe', 'password']
];

export default function Register() {
  const [values, setValues] = useState(Object.fromEntries(fields.map(([key]) => [key, ''])));
  const [visible, setVisible] = useState({});
  const [error, setError] = useState('');
  function handleSubmit(e) {
    e.preventDefault();
    if (fields.some(([key]) => !values[key].trim())) {
      setError('Veuillez remplir tous les champs.');
      return;
    }
    if (values.password !== values.confirmation) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }
    setError('Le service d’inscription n’est pas encore connecté au backend. Aucun compte n’a été créé.');
  }
  return (
    <main className="min-h-screen bg-teal-50 flex items-center justify-center p-4 md:p-8">
      <section className="w-full max-w-2xl bg-white rounded-2xl shadow-sm border border-teal-100 p-6 md:p-10">
        <header className="text-center mb-8">
          <div className="bg-teal-600 rounded-xl p-3 w-fit mx-auto mb-3"><HeartPulse size={30} className="text-white" /></div>
          <h1 className="text-2xl font-bold text-slate-800">SmartCare</h1>
          <h2 className="text-xl font-semibold mt-3 text-slate-800">Créer un compte médecin</h2>
          <p className="text-sm text-slate-500 mt-1">Rejoignez notre plateforme médicale</p>
        </header>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {fields.map(([key, label, type]) => (
              <div key={key}>
                <label htmlFor={key} className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
                <div className="relative">
                  <input id={key} name={key} required type={type === 'password' && visible[key] ? 'text' : type} autoComplete={type === 'password' ? 'new-password' : key === 'email' ? 'email' : key === 'nom' ? 'family-name' : key === 'prenom' ? 'given-name' : key === 'telephone' ? 'tel' : undefined} value={values[key]} onChange={e => { setValues(old => ({ ...old, [key]: e.target.value })); setError(''); }} className={`w-full border border-slate-200 rounded-xl px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-teal-500 ${type === 'password' ? 'pr-12' : ''}`} />
                  {type === 'password' && <button type="button" aria-label={visible[key] ? 'Masquer le mot de passe' : 'Afficher le mot de passe'} onClick={() => setVisible(old => ({ ...old, [key]: !old[key] }))} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">{visible[key] ? <EyeOff size={18} /> : <Eye size={18} />}</button>}
                </div>
              </div>
            ))}
          </div>
          {error && <p role="alert" className="text-sm text-red-700 bg-red-50 rounded-lg p-3">{error}</p>}
          <button type="submit" className="w-full bg-teal-600 hover:bg-teal-700 text-white rounded-xl py-3 font-semibold">Créer mon compte</button>
        </form>
        <p className="text-center text-sm text-slate-500 mt-6">Déjà inscrit ? <Link to="/login" className="font-semibold text-teal-700 hover:underline">Se connecter</Link></p>
      </section>
    </main>
  );
}
