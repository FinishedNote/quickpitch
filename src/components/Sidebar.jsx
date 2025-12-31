import React, { useState, useEffect } from 'react'
import ExtPay from '../ExtPay'; // Vérifie ton chemin d'import

// Initialisation du paiement
const extpay = ExtPay('ton-id-extensionpay'); 

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [snippets, setSnippets] = useState([]);
  const [isPro, setIsPro] = useState(false); // État pour savoir si on est Pro
  const [search, setSearch] = useState("");

  useEffect(() => {
    // 1. Charger les données au démarrage
    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.sync) {
      chrome.storage.sync.get(['mySnippets', 'isPro'], (result) => {
        if (result.mySnippets) setSnippets(result.mySnippets);
        if (result.isPro) setIsPro(result.isPro);
      });

      // 2. ÉCOUTEUR MAGIQUE : Met à jour en temps réel
      const listener = (changes) => {
        // Si les snippets changent
        if (changes.mySnippets) {
          setSnippets(changes.mySnippets.newValue || []);
        }
        // Si le statut Pro change (après paiement)
        if (changes.isPro) {
          setIsPro(changes.isPro.newValue);
        }
      };
      
      chrome.storage.onChanged.addListener(listener);
      return () => chrome.storage.onChanged.removeListener(listener);
    }
  }, []);

  // Fonction pour injecter le texte
  const injectSnippet = (text) => {
    const el = document.activeElement;
    if (el) {
      el.focus();
      document.execCommand('insertText', false, text);
      setIsOpen(false);
    }
  };

  // Fonction pour déclencher le paiement
  const handlePayment = () => {
    extpay.openPaymentPage();
  };

  // Filtrage pour la recherche
  const filteredSnippets = snippets.filter(s => 
    s.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={`fixed top-24 right-0 h-[500px] w-80 bg-white shadow-2xl rounded-l-2xl border border-gray-200 transform transition-transform duration-300 z-[999999] font-sans ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
      
      {/* Bouton pour ouvrir/fermer */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="absolute -left-12 top-6 w-12 h-12 bg-blue-600 text-white rounded-l-xl flex items-center justify-center shadow-lg hover:bg-blue-700 transition-colors cursor-pointer border-none"
      >
        {isOpen ? '✕' : '🚀'}
      </button>
      
      <div className="p-5 flex flex-col h-full text-left">
        <div className="mb-4 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-gray-800 m-0">QuickPitch</h2>
            <p className="text-xs text-gray-500 m-0">
              {isPro ? 'Compte Pro ✨' : 'Version Gratuite'}
            </p>
          </div>
        </div>

        {/* Barre de recherche */}
        <input 
          type="text"
          placeholder="Rechercher..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none mb-4"
        />

        {/* Liste des snippets */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
          {filteredSnippets.length === 0 ? (
            <div className="text-center text-gray-400 text-sm mt-10">
              Aucun snippet trouvé.
            </div>
          ) : (
            filteredSnippets.map(s => (
              <div 
                key={s.id}
                onMouseDown={(e) => { e.preventDefault(); injectSnippet(s.text); }}
                className="group p-3 bg-gray-50 hover:bg-blue-50 border border-gray-100 rounded-lg cursor-pointer transition-all"
              >
                <div className="font-semibold text-gray-700 group-hover:text-blue-700 text-sm">{s.title}</div>
                <div className="text-xs text-gray-500 mt-1 truncate">{s.text}</div>
              </div>
            ))
          )}
        </div>
        
        {/* BOUTON PRO (Visible seulement si pas PRO) */}
        {!isPro && (
          <div className="mt-4 pt-4 border-t border-gray-100 text-center">
             <button 
               onClick={handlePayment}
               className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2 rounded-lg text-sm font-medium hover:shadow-lg transition-all"
             >
               Passer à la version Pro 🚀
             </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Sidebar