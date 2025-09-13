import { motion } from 'framer-motion'

const items = [
  {
    title: "Installations électriques",
    desc: "Neuf et rénovation : tableaux, prises, éclairage, domotique, mises aux normes.",
    icon: "💡",
  },
  {
    title: "Maintenance & Dépannage",
    desc: "Diagnostic, recherche de panne, remise en service rapide et sécurisée.",
    icon: "🛠️",
  },
  {
    title: "Câbles de puissance",
    desc: "Raccordements industriels, tirage et repérage, tests et conformité.",
    icon: "⚡",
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
        <p className="text-brand-900/80">PACA, Nice et alentours.</p>
      </div>
    </div>
  )
}
