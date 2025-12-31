import ExtPay from "./ExtPay";

// Remplace par ton ID exact
const extpay = ExtPay('quickpitch'); 

extpay.startBackground();

// On écoute les changements de statut (quand l'utilisateur vient de payer)
extpay.onPaid.addListener(user => {
  console.log('Utilisateur a payé !');
  // On met à jour le stockage pour que le Popup et la Sidebar le sachent
  chrome.storage.sync.set({ isPro: true });
});