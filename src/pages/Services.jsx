import { motion } from 'framer-motion'
import { communes, horaires } from '../data'

const items = [
  {
    title: "Dépannage électrique urgent",
    desc: "Panne de courant, disjoncteur qui saute, court-circuit : diagnostic et remise en service sécurisée.",
    icon: "🚨",
  },
  {
    title: "Remplacement de tableau électrique",
    desc: "Remplacement d’un tableau vétuste ou non conforme et mise en sécurité de l’installation.",
    icon: "🔌",
  },
  {
    title: "Rénovation électrique d’appartement",
    desc: "Remise à neuf de l’installation : tableau, circuits, prises et éclairage, dans le respect des normes.",
    icon: "🏠",
  },
  {
    title: "Mise aux normes électriques",
    desc: "Contrôle et mise en conformité de votre installation, pour particuliers et professionnels.",
    icon: "✅",
  },
  {
    title: "Prises et éclairage",
    desc: "Création ou remplacement de prises, interrupteurs et luminaires, en neuf comme en rénovation.",
    icon: "💡",
  },
  {
    title: "Motorisation de portail",
    desc: "Pose et raccordement électrique de motorisation pour portail battant ou coulissant.",
    icon: "🚪",
  },
  {
    title: "Éclairage LED intérieur et extérieur",
    desc: "LED en extérieur, LED sous profilé et dans faux plafond ou corniche en intérieur.",
    icon: "✨",
  },
  {
    title: "Raccordement de câbles",
    desc: "Cossage, sertissage et manchonnage de câbles cuivre et aluminium.",
    icon: "⚡",
  },
  {
    title: "Domotique",
    desc: "Volets, lumières et chauffage pilotables depuis votre téléphone.",
    icon: "📱",
  },
  {
    title: "Maintenance",
    desc: "Diagnostic, recherche de panne et entretien de vos installations électriques.",
    icon: "🛠️",
  },
]

export default function Services() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-extrabold text-trika-navy">Nos services</h1>
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        {items.map((s, i) => (
          <motion.div key={s.title} initial={{opacity:0, y:10}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{delay:i*0.05}} className="card p-6">
            <div className="text-4xl">{s.icon}</div>
            <h3 className="mt-3 font-semibold text-lg">{s.title}</h3>
            <p className="text-brand-900/80 mt-2">{s.desc}</p>
          </motion.div>
        ))}
      </div>
      <div className="mt-10 card p-6">
        <p className="font-medium text-trika-navy">Zone d’intervention</p>
        <p className="text-brand-900/80">{communes.join(', ')}.</p>
        <p className="text-brand-900/80 mt-2">{horaires}</p>
      </div>
    </div>
  )
}
