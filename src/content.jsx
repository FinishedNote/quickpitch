import React from 'react'
import ReactDOM from 'react-dom/client'
import Sidebar from './components/Sidebar' // Assure-toi que ce fichier existe (voir étape 2)
import css from './index.css?inline' // <--- L'astuce est ici : on importe le CSS en texte brut

const init = () => {
  // 1. Créer le conteneur hôte sur la page
  const host = document.createElement('div')
  host.id = 'quickpitch-extension-host'
  document.body.appendChild(host)

  // 2. Créer le Shadow DOM (la bulle isolée)
  const shadow = host.attachShadow({ mode: 'open' })

  // 3. Injecter le CSS Tailwind DANS le Shadow DOM
  const styleTag = document.createElement('style')
  styleTag.textContent = css
  shadow.appendChild(styleTag)

  // 4. Créer la racine React
  const rootIntoShadow = document.createElement('div')
  rootIntoShadow.id = 'quickpitch-root'
  shadow.appendChild(rootIntoShadow)

  // 5. Lancer React
  ReactDOM.createRoot(rootIntoShadow).render(
    <React.StrictMode>
      <Sidebar />
    </React.StrictMode>
  )
}

init()