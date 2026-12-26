import { Outlet } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <div className="h-20 md:hidden" />
      <a href="tel:+33764294368" className="btn md:hidden fixed bottom-3 left-3 right-24 z-40 justify-center py-3 shadow-lg">
        📞 Appeler
      </a>
    </div>
  )
}
