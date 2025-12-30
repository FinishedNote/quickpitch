import React from 'react'
import ReactDOM from 'react-dom/client'

const root = document.createElement('div')
root.id = 'quickpitch-root'
document.body.appendChild(root)

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <div style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      zIndex: 9999,
      backgroundColor: 'white',
      padding: '15px',
      border: '1px solid #ccc',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      borderRadius: '8px'
    }}>
      <h3>🚀 QuickPitch</h3>
      <button onClick={() => alert('Prêt à coller !')}>Mes Snippets</button>
    </div>
  </React.StrictMode>
)