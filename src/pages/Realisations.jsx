import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Placeholder images grid - user can replace files in /public/realisations
const gallery = Array.from({length: 8}).map((_,i)=> ({
  src: `/realisations/chantier-${i+1}.jpg`,
  alt: `Chantier ${i+1}`
}))

export default function Realisations() {
  const [active, setActive] = useState(null)

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-extrabold text-trika-navy">Réalisations</h1>
      <p className="text-brand-900/80 mt-2">Quelques chantiers récents.</p>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 mt-8">
        {gallery.map((g,i)=>(
          <motion.button key={i} whileHover={{scale:1.02}} onClick={()=>setActive(g)} className="card overflow-hidden">
            <img src={g.src} alt={g.alt} className="w-full h-48 object-cover" />
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div className="fixed inset-0 bg-black/70 z-50 grid place-items-center p-6"
            initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setActive(null)}>
            <motion.img
              src={active.src} alt={active.alt}
              initial={{scale:0.9, opacity:0}} animate={{scale:1, opacity:1}} exit={{scale:0.9, opacity:0}}
              className="max-h-[85vh] rounded-lg shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
