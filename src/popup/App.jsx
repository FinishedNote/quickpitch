import React, { useState, useEffect } from 'react'
import ExtPay from "../ExtPay"

const extpay = ExtPay('quickpitch');

function App() {
  const [snippets, setSnippets] = useState([]);
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  
  // Simulation de l'état "Pro" (Pour l'instant à false)
  // Plus tard, on connectera ça à Stripe/ExtensionPay
  const [isPro, setIsPro] = useState(false); 

  const MAX_FREE_SNIPPETS = 3;

  useEffect(() => {
    // 3. Vérifie le statut réel au chargement du Popup
    extpay.getUser().then(user => {
      if (user.paid) {
        setIsPro(true);
        // On synchronise avec le storage pour la Sidebar
        chrome.storage.sync.set({ isPro: true });
      } else {
        setIsPro(false);
        chrome.storage.sync.set({ isPro: false });
      }
    });

  }, []);
  useEffect(() => {
    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.sync) {
      chrome.storage.sync.get(['mySnippets', 'isPro'], (result) => {
        if (result.mySnippets) setSnippets(result.mySnippets);
        if (result.isPro) setIsPro(result.isPro);
      });
    }
  }, []);

  const handlePayment = () => {
    extpay.openPaymentPage();
  };

  const saveSnippet = () => {
    if (!title || !text) return;
    const newSnippets = [...snippets, { id: Date.now(), title, text }];
    setSnippets(newSnippets);
    chrome.storage.sync.set({ mySnippets: newSnippets });
    setTitle(''); setText('');
  };

  const deleteSnippet = (id) => {
    const newSnippets = snippets.filter(s => s.id !== id);
    setSnippets(newSnippets);
    chrome.storage.sync.set({ mySnippets: newSnippets });
  };

  const isLimitReached = snippets.length >= MAX_FREE_SNIPPETS && !isPro;

  return (
    <div className="w-[320px] bg-slate-50 min-h-[400px] flex flex-col font-sans">
      {/* Header */}
      <div className="bg-white p-4 border-b border-gray-200 flex justify-between items-center shadow-sm">
        <div>
          <h1 className="font-bold text-gray-800 text-lg">QuickPitch</h1>
          <p className="text-xs text-gray-500">
            {isPro ? '✨ Version Pro' : `Plan Gratuit (${snippets.length}/${MAX_FREE_SNIPPETS})`}
          </p>
        </div>
        {!isPro && (
          <div className="h-2 w-20 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className={`h-full ${isLimitReached ? 'bg-red-500' : 'bg-blue-500'}`} 
              style={{ width: `${(snippets.length / MAX_FREE_SNIPPETS) * 100}%` }}
            ></div>
          </div>
        )}
      </div>

      {/* Zone d'action (Input ou Paywall) */}
      <div className="p-4">
        {isLimitReached ? (
          <div className="bg-white border-2 border-blue-100 rounded-xl p-4 text-center shadow-sm">
            <div className="text-2xl mb-2">🚀</div>
            <h3 className="font-bold text-gray-800 mb-1">Débloquez l'illimité</h3>
            <p className="text-xs text-gray-500 mb-4">Gagnez du temps avec des snippets infinis et la recherche avancée.</p>
        <button 
          onClick={handlePayment} // <--- C'est ici que ça se passe
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors text-sm"
        >
          Passer Pro pour 9€
        </button>
          </div>
        ) : (
          <div className="space-y-3">
            <input 
              className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Titre (ex: Intro Portfolio)" 
              value={title} 
              onChange={e => setTitle(e.target.value)}
            />
            <textarea 
              className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none h-20 resize-none"
              placeholder="Votre texte magique..." 
              value={text} 
              onChange={e => setText(e.target.value)}
            />
            <button 
              onClick={saveSnippet} 
              disabled={!title || !text}
              className="w-full bg-gray-900 hover:bg-black text-white py-2 rounded-lg text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Ajouter le Snippet
            </button>
          </div>
        )}
      </div>

      {/* Liste des snippets */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-2">
        {snippets.map(s => (
          <div key={s.id} className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm flex justify-between items-start group hover:border-blue-300 transition-all">
            <div className="overflow-hidden">
              <div className="font-semibold text-gray-700 text-sm">{s.title}</div>
              <div className="text-xs text-gray-400 truncate w-48">{s.text}</div>
            </div>
            <button 
              onClick={() => deleteSnippet(s.id)}
              className="text-gray-300 hover:text-red-500 transition-colors p-1"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
export default App