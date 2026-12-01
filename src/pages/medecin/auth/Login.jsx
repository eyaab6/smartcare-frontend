import { useState } from "react";
import { HeartPulse, Mail, Lock, Eye, EyeOff } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setMessage("Le service d’authentification n’est pas encore connecté. Aucune donnée n’a été envoyée.");
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-teal-50 p-6">
      <section className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl border border-teal-100">
        <header className="text-center mb-8">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-600 text-white">
            <HeartPulse size={30} />
          </div>
          <h1 className="text-3xl font-bold text-slate-800">SmartCare</h1>
          <h2 className="mt-5 text-xl font-semibold text-slate-800">Bienvenue</h2>
          <p className="mt-2 text-sm text-slate-500">Connectez-vous à votre espace médecin</p>
        </header>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="block mb-2 text-sm font-medium text-slate-700">Adresse e-mail</label>
            <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-3 focus-within:ring-2 focus-within:ring-teal-500">
              <Mail size={19} className="text-slate-400 shrink-0" />
              <input id="email" type="email" autoComplete="username" required value={email} onChange={e => {setEmail(e.target.value); setMessage("");}} placeholder="Votre adresse e-mail" className="w-full min-w-0 py-3 outline-none bg-transparent" />
            </div>
          </div>
          <div>
            <label htmlFor="password" className="block mb-2 text-sm font-medium text-slate-700">Mot de passe</label>
            <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-3 focus-within:ring-2 focus-within:ring-teal-500">
              <Lock size={19} className="text-slate-400 shrink-0" />
              <input id="password" type={visible ? "text" : "password"} autoComplete="current-password" required value={password} onChange={e => {setPassword(e.target.value); setMessage("");}} placeholder="Votre mot de passe" className="w-full min-w-0 py-3 outline-none bg-transparent" />
              <button type="button" aria-label={visible ? "Masquer le mot de passe" : "Afficher le mot de passe"} onClick={() => setVisible(!visible)} className="text-slate-500">{visible ? <EyeOff size={19} /> : <Eye size={19} />}</button>
            </div>
          </div>
          {message && <p role="status" className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800">{message}</p>}
          <button type="submit" className="w-full rounded-xl bg-teal-600 py-3 font-semibold text-white hover:bg-teal-700 transition-colors">Se connecter</button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">Inscription médecin : interface à venir.</p>
        <p className="mt-4 text-center text-xs text-slate-500">Interface en développement — ne saisissez pas de véritables identifiants.</p>
      </section>
    </main>
  );
}
