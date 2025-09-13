import 'leaflet/dist/leaflet.css'
import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App'
import Home from './pages/Home'
import Services from './pages/Services'
import Realisations from './pages/Realisations'
import Contact from './pages/Contact'
import Privacy from './pages/Privacy'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'services', element: <Services /> },
      { path: 'realisations', element: <Realisations /> },
      { path: 'contact', element: <Contact /> },
      { path: 'politique-confidentialite', element: <Privacy /> },

    ]
  }
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
