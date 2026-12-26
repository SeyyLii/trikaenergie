import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { photos } from '../photos'

const slides = photos.slice(0, 8)

export default function Diaporama() {
  const [i, setI] = useState(0)
  const [pause, setPause] = useState(false)
  const go = (n) => setI((n + slides.length) % slides.length)

  useEffect(() => {
    if (pause) return
    const t = setTimeout(() => go(i + 1), 4500)
    return () => clearTimeout(t)
  }, [i, pause])

  return (
    <section className="max-w-6xl mx-auto px-4 pt-16">
      <h2 className="text-2xl font-bold text-trika-navy">Nos réalisations</h2>
      <div className="relative mt-6 h-[420px] md:h-[560px] rounded-2xl overflow-hidden bg-trika-navy">
        {slides.map((s, k) => (
          <div key={s.src} className={"absolute inset-0 transition-opacity duration-1000 " + (k === i ? 'opacity-100' : 'opacity-0')} aria-hidden={k !== i}>
            <div className="absolute -inset-10 bg-cover bg-center blur-2xl brightness-50" style={{ backgroundImage: "url(" + s.src + ")" }} />
            <img src={s.src} alt={s.titre} className="absolute inset-0 w-full h-full object-contain" />
          </div>
        ))}
        <p className="absolute left-3 top-3 rounded-lg bg-black/60 px-4 py-2 font-semibold text-white">{slides[i].titre}</p>
        <button onClick={() => go(i - 1)} aria-label="Photo précédente" className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-2xl text-trika-navy">‹</button>
        <button onClick={() => go(i + 1)} aria-label="Photo suivante" className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-2xl text-trika-navy">›</button>
        <button onClick={() => setPause(!pause)} className="absolute right-3 bottom-3 rounded-lg bg-white/90 px-3 py-1 text-sm text-trika-navy">{pause ? 'Lecture' : 'Pause'}</button>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/contact" className="btn">Demander un devis</Link>
        <Link to="/realisations" className="btn-outline">Voir toutes les réalisations</Link>
      </div>
    </section>
  )
}
