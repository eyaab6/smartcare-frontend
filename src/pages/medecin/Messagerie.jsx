import { useMemo, useState } from "react";
import {
  MessageSquare, Search, Send, ShieldCheck, Inbox,
  AlertCircle, RefreshCw, UserRound, LoaderCircle
} from "lucide-react";

// US12 : messagerie médecin-patient.
// À connecter aux API Spring Boot : conversations autorisées,
// messages, envoi, statut de lecture et gestion des erreurs.
// Aucun message médical n'est conservé ou envoyé dans ce prototype.
export default function Messagerie() {
  const [conversations] = useState([]);
  const [messages] = useState([]);
  const [recherche, setRecherche] = useState("");
  const [conversationId, setConversationId] = useState(null);
  const [brouillon, setBrouillon] = useState("");
  const [chargement] = useState(false);
  const [erreur] = useState("");
  const [notification, setNotification] = useState("");

  const conversationsFiltrees = useMemo(() => {
    const texte = recherche.trim().toLocaleLowerCase("fr");
    return conversations.filter((conversation) => {
      const nom = [conversation.patient?.prenom, conversation.patient?.nom]
        .filter(Boolean).join(" ").toLocaleLowerCase("fr");
      return nom.includes(texte);
    });
  }, [conversations, recherche]);

  const conversationActive = conversations.find((c) => c.id === conversationId);
  const messagesActifs = messages.filter((m) => m.conversationId === conversationId);

  function envoyerMessage(event) {
    event.preventDefault();
    if (!conversationActive || !brouillon.trim()) return;
    // Ne jamais simuler un envoi réussi : l'API sécurisée n'est pas branchée.
    setNotification("Envoi indisponible : la messagerie doit être connectée au serveur sécurisé.");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Messagerie</h1>
        <p className="mt-2 text-gray-500">Échangez avec vos patients dans un espace sécurisé.</p>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-800">
        <ShieldCheck size={20} className="mt-0.5 shrink-0" />
        <p>Mode préparation : aucune conversation n'est encore chargée. Les messages ne peuvent pas être envoyés avant la connexion aux API sécurisées et la vérification des autorisations.</p>
      </div>

      {erreur && (
        <div role="alert" className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={18} />
          <span>{erreur}</span>
          <button type="button" disabled className="ml-auto flex items-center gap-1 opacity-50" title="Disponible après intégration API">
            <RefreshCw size={16} /> Réessayer
          </button>
        </div>
      )}

      <div className="grid min-h-[560px] grid-cols-1 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm lg:grid-cols-[320px_minmax(0,1fr)]">
        <aside className="border-b border-gray-100 lg:border-b-0 lg:border-r">
          <div className="border-b border-gray-100 p-5">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">
              <Inbox size={20} className="text-teal-600" /> Conversations
            </h2>
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="search"
                aria-label="Rechercher un patient"
                placeholder="Rechercher un patient..."
                value={recherche}
                onChange={(event) => setRecherche(event.target.value)}
                className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-teal-500"
              />
            </div>
          </div>

          {chargement ? (
            <div role="status" className="flex items-center justify-center gap-2 p-10 text-sm text-gray-500">
              <LoaderCircle size={18} className="animate-spin" /> Chargement...
            </div>
          ) : conversationsFiltrees.length === 0 ? (
            <div className="px-5 py-14 text-center">
              <MessageSquare size={32} className="mx-auto mb-3 text-gray-300" />
              <p className="font-medium text-gray-700">
                {recherche ? "Aucun résultat" : "Aucune conversation chargée"}
              </p>
              <p className="mt-2 text-sm text-gray-400">
                {recherche ? "Essayez une autre recherche." : "Les conversations autorisées apparaîtront après connexion au serveur."}
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-gray-100">
              {conversationsFiltrees.map((conversation) => (
                <li key={conversation.id}>
                  <button
                    type="button"
                    onClick={() => { setConversationId(conversation.id); setNotification(""); }}
                    className={`flex w-full items-center gap-3 p-4 text-left hover:bg-gray-50 ${conversationId === conversation.id ? "bg-teal-50" : ""}`}
                  >
                    <span className="rounded-full bg-gray-100 p-3 text-gray-500"><UserRound size={20} /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium text-gray-800">
                        {[conversation.patient?.prenom, conversation.patient?.nom].filter(Boolean).join(" ") || "Patient"}
                      </span>
                      <span className="block truncate text-xs text-gray-500">
                        {conversation.dernierMessage?.contenu || "Aucun aperçu disponible"}
                      </span>
                    </span>
                    {conversation.nonLus > 0 && (
                      <span className="rounded-full bg-teal-600 px-2 py-0.5 text-xs text-white" aria-label={`${conversation.nonLus} messages non lus`}>
                        {conversation.nonLus}
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </aside>

        <section aria-label="Messages de la conversation" className="flex min-h-[420px] flex-col">
          {!conversationActive ? (
            <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
              <div className="mb-4 rounded-full bg-teal-50 p-5"><MessageSquare size={36} className="text-teal-600" /></div>
              <h2 className="font-semibold text-gray-800">Aucune conversation sélectionnée</h2>
              <p className="mt-2 max-w-sm text-sm text-gray-500">
                Sélectionnez une conversation autorisée pour consulter les échanges avec votre patient.
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 border-b border-gray-100 p-5">
                <span className="rounded-full bg-teal-50 p-2 text-teal-600"><UserRound size={22} /></span>
                <div>
                  <h2 className="font-semibold text-gray-800">
                    {[conversationActive.patient?.prenom, conversationActive.patient?.nom].filter(Boolean).join(" ") || "Patient"}
                  </h2>
                  <p className="text-xs text-gray-500">Conversation privée</p>
                </div>
              </div>
              <div className="flex-1 space-y-3 overflow-y-auto bg-gray-50/50 p-5" aria-live="polite">
                {messagesActifs.length === 0 ? (
                  <p className="py-12 text-center text-sm text-gray-400">Aucun message à afficher.</p>
                ) : (
                  messagesActifs.map((message) => (
                    <div key={message.id} className={`flex ${message.expediteurRole === "MEDECIN" ? "justify-end" : "justify-start"}`}>
                      <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${message.expediteurRole === "MEDECIN" ? "bg-teal-600 text-white" : "border border-gray-200 bg-white text-gray-800"}`}>
                        <p className="whitespace-pre-wrap break-words">{message.contenu}</p>
                        {message.dateEnvoi && <p className="mt-2 text-right text-xs opacity-70">{new Date(message.dateEnvoi).toLocaleString("fr-FR")}</p>}
                      </div>
                    </div>
                  ))
                )}
              </div>
              <form onSubmit={envoyerMessage} className="border-t border-gray-100 p-4">
                <label htmlFor="message-medecin" className="sr-only">Votre message</label>
                <div className="flex items-end gap-3">
                  <textarea
                    id="message-medecin"
                    rows={2}
                    value={brouillon}
                    onChange={(event) => setBrouillon(event.target.value)}
                    placeholder="Écrire un message..."
                    maxLength={4000}
                    className="min-w-0 flex-1 resize-none rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-teal-500"
                  />
                  <button
                    type="submit"
                    disabled
                    title="Envoi disponible après intégration de l'API"
                    className="rounded-xl bg-teal-600 p-3 text-white opacity-50"
                    aria-label="Envoyer le message (indisponible)"
                  ><Send size={20} /></button>
                </div>
                {notification && <p role="status" className="mt-2 text-sm text-amber-700">{notification}</p>}
                <p className="mt-2 text-xs text-gray-400">Envoi désactivé jusqu'à l'intégration du backend sécurisé.</p>
              </form>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
