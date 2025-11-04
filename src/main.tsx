import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx' // This is your portfolio file
import './index.css' // You'll also have this file

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)