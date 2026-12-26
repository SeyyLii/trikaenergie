import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { communes } from '../data'
import Diaporama from '../components/Diaporama'

export default function Home() {
  return (
    <div>
      <section className="gradient-hero">
        <div className="max-w-6xl mx-auto px-4 py-24 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{duration:0.6}}>
            <h1 className="text-4xl md:text-5xl font-extrabold text-trika-navy leading-tight">
              TRIKA ÉNERGIE
            </h1>
            <p className="mt-4 text-lg text-brand-900/80">
              Électricien à Aspremont et Nice, spécialisé en <span className="font-semibold">installations électriques</span>,{" "}
              <span className="font-semibold">maintenance & dépannage</span> et{" "}
              <span className="font-semibold">raccordement de câbles de puissance</span>. Rénovation électrique et motorisation de portail.
            </p>
            <ul className="mt-6 space-y-2 text-brand-900/80">
              <li>• <span className="font-medium">Histoire :</span> Fort de 12 ans de pratique dans l'électricité auprès de clients variés, l'entreprise s'est développée autour de ce point central : offrir un service humain, réactif et durable.</li>
              <li>• <span className="font-medium">Objectif :</span> Trika Energie s'engage à assurer des installations électriques sûres et durables. La priorité est de répondre aux besoins de chaque client avec sérieux, clarté et transparence.</li>
              <li>• <span className="font-medium">Zone :</span> Aspremont, Nice, Cagnes-sur-Mer, Antibes, Cannes et alentours.</li>
            </ul>
            <div className="mt-8 flex gap-3">
              <a href="tel:+33764294368" className="btn">07 64 29 43 68</a>
              <Link to="/services" className="btn-outline">Découvrir nos services</Link>
            </div>
          </motion.div>
          <motion.div initial={{opacity:0, scale:0.95}} animate={{opacity:1, scale:1}} transition={{duration:0.6, delay:0.1}} className="card p-4">
            <img src="/trika-logo-gras.jpg" alt="Logo Trika Énergie" className="rounded-lg w-full object-contain" />
          </motion.div>
        </div>
      </section>

      <Diaporama />

      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-trika-navy">Pourquoi nous choisir ?</h2>
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          {[
            {title:'Expérience et savoir-faire',desc:"Fort de 12 ans d'expérience dans le domaine de l'électricité, Trika Energie met en oeuvre des solutions adaptées aussi bien pour les particuliers que pour les professionnels. Chaque projet bénéficie d'un savoir-faire acquis sur le terrain et d'une maîtrise des normes en vigueur."},
            {title:'Transparence et confiance',desc:"La relation avec les clients repose sur la clarté et l'honnêteté. Les devis sont précis, les interventions expliquées, et le travail est toujours réalisé dans le respect des engagements. Cet esprit de transparence crée une véritable relation de confiance durable."},
            {title:'Réactivité et fiabilité',desc:"Parce qu'un problème électrique ne peut pas attendre, Trika Energie s'engage à intervenir rapidement et efficacement. La réactivité est associée à un haut niveau de fiabilité, afin de garantir des installations sûres, durables et réalisées dans les délais."},
          ].map((c,i)=>(
            <motion.div key={i} initial={{opacity:0, y:15}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.05}} className="card p-6">
              <h3 className="font-semibold text-trika-navy">{c.title}</h3>
              <p className="text-brand-900/80 mt-2">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-16">
        <h2 className="text-2xl font-bold text-trika-navy">Ce que disent les clients</h2>
        <p className="text-brand-900/80 mt-2">Noté 5/5 sur Google.</p>
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          {[
            {name:'Sabrina', text:"Artisan sérieux, ponctuel et très professionnel. Les finitions sont impeccables, les délais ont été respectés"},
            {name:'Imane', text:"Nous lui avons fait appel pour la pose d’une prise en hauteur. Le travail est propre, soigné et bien fait."},
            {name:'Najwâ', text:"Un travail de qualité et l’électricien est tout autant à l’écoute que professionnel."},
          ].map((a)=>(
            <figure key={a.name} className="card p-6">
              <p className="text-trika-orange" aria-label="5 étoiles sur 5">★★★★★</p>
              <blockquote className="text-brand-900/80 mt-2">« {a.text} »</blockquote>
              <figcaption className="mt-3 text-sm font-medium text-trika-navy">{a.name}, avis Google</figcaption>
            </figure>
          ))}
        </div>
        <a href="https://share.google/ZNGALEV518kdosYGw" target="_blank" rel="noopener noreferrer" className="btn-outline mt-6">Voir tous les avis</a>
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
