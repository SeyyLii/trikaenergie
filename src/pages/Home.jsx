import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { communes } from '../data'
import Diaporama from '../components/Diaporama'

const avis = [
  { name: 'Sofiane', text: 'Personne très professionnelle, à l’écoute de mes besoins. Il a su comprendre mes attentes et surtout le travail a été fait dans la propreté.' },
  { name: 'Frédéric', text: 'Artisan très professionnel, ponctuel et efficace. Le travail a été réalisé avec soin, dans les délais annoncés et avec de bons conseils à la clé.' },
  { name: 'Delphine', text: 'Il est venu après sa journée de travail et a vite résolu mon problème électrique. Je le remercie pour sa rapidité et son efficacité.' },
  { name: 'Sabrina', text: 'Artisan sérieux, ponctuel et très professionnel. Les finitions sont impeccables, les délais ont été respectés' },
  { name: 'Imane', text: 'Nous lui avons fait appel pour la pose d’une prise en hauteur. Le travail est propre, soigné et bien fait.' },
  { name: 'Najwâ', text: 'Un travail de qualité et l’électricien est tout autant à l’écoute que professionnel.' },
]

const offres = [
  { titre: '🏠 Particuliers', texte: 'Dépannage, rénovation, tableau électrique, éclairage LED, motorisation de portail, domotique.' },
  { titre: '🏢 Entreprises et commerces', texte: 'Tableaux et armoires électriques, raccordement d’automates, câbles de puissance, contrôle d’accès, éclairage de magasin, maintenance.' },
  { titre: '🏘️ Résidences', texte: 'Parties communes, éclairage extérieur, dépannage et maintenance électrique.' },
]

export default function Home() {
  return (
    <div>
      <section className="gradient-hero">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{duration:0.6}}>
            <h1 className="text-4xl md:text-5xl font-extrabold text-trika-navy leading-tight">
              Votre électricien à Aspremont et Nice
            </h1>
            <p className="mt-4 text-xl font-semibold text-trika-orange">Un travail propre, fait pour durer.</p>
            <p className="mt-3 text-lg text-brand-900/80">Particuliers, entreprises et résidences.</p>
            <p className="mt-3 text-brand-900/80"><span className="text-trika-orange">★★★★★</span> 5/5 sur Google (17 avis) · 12 ans d’expérience</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="tel:+33764294368" className="btn">Appeler</a>
              <Link to="/contact" className="btn-outline">Demander un devis</Link>
            </div>
          </motion.div>
          <motion.div initial={{opacity:0, scale:0.95}} animate={{opacity:1, scale:1}} transition={{duration:0.6, delay:0.1}} className="card p-4">
            <img src="/trika-logo-gras.jpg" alt="Logo Trika Énergie" className="rounded-lg w-full object-contain" />
          </motion.div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pt-16">
        <h2 className="text-2xl font-bold text-trika-navy">Ils nous ont fait confiance</h2>
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          {avis.map((a) => (
            <figure key={a.name} className="card p-6">
              <p className="text-trika-orange" aria-label="5 étoiles sur 5">★★★★★</p>
              <blockquote className="text-brand-900/80 mt-2">« {a.text} »</blockquote>
              <figcaption className="mt-3 text-sm font-medium text-trika-navy">{a.name}, avis Google</figcaption>
            </figure>
          ))}
        </div>
        <a href="https://share.google/ZNGALEV518kdosYGw" target="_blank" rel="noopener noreferrer" className="btn-outline mt-6">Voir tous les avis</a>
      </section>

      <Diaporama />

      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-trika-navy">Ce que nous faisons</h2>
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          {offres.map((o) => (
            <div key={o.titre} className="card p-6">
              <h3 className="font-semibold text-trika-navy">{o.titre}</h3>
              <p className="text-brand-900/80 mt-2">{o.texte}</p>
            </div>
          ))}
        </div>
        <Link to="/services" className="btn-outline mt-6">Voir tous les services</Link>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-16">
        <h2 className="text-2xl font-bold text-trika-navy">Communes desservies</h2>
        <ul className="flex flex-wrap gap-3 mt-6">
          {communes.map((c)=>(<li key={c} className="card px-4 py-2">{c}</li>))}
        </ul>
      </section>
    </div>
  )
}
