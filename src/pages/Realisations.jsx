import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { photos } from '../photos'

export default function Realisations() {
  const [active, setActive] = useState(null)

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-extrabold text-trika-navy">Réalisations</h1>
      <p className="text-brand-900/80 mt-2">Quelques chantiers récents.</p>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 mt-8">
        {photos.map((g,i)=>(
          <motion.button key={i} whileHover={{scale:1.02}} onClick={()=>setActive(g)} className="card overflow-hidden">
            <img src={g.src} alt={g.titre} className="w-full h-72 object-contain bg-slate-100" />
            <p className="p-3 text-sm font-medium text-trika-navy">{g.titre}</p>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div className="fixed inset-0 bg-black/70 z-50 grid place-items-center p-6"
            initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setActive(null)}>
            <motion.img
              src={active.src} alt={active.titre}
              initial={{scale:0.9, opacity:0}} animate={{scale:1, opacity:1}} exit={{scale:0.9, opacity:0}}
              className="max-h-[85vh] rounded-lg shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
