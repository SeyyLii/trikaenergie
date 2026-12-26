import { communes, horaires } from '../data'

export default function Footer() {
  return (
    <footer className="mt-16 border-t bg-white/70 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 py-10 grid sm:grid-cols-3 gap-8 text-sm">
        <div>
          <img src="/trika-logo-gras.jpg" alt="logo" className="h-20 w-25 rounded-full object-cover mb-3" />
          <p className="font-semibold text-trika-navy">TRIKA ÉNERGIE</p>
          <p className="text-brand-900/70">Installations électriques • Maintenance & Dépannage • Câbles de puissance</p>
        </div>
        <div>
          <p className="font-semibold mb-2">Contacts</p>
          <ul className="space-y-1">
            <li>Tél : <a className="underline" href="tel:+33764294368">07 64 29 43 68</a></li>
            <li>Email : <a className="underline" href="mailto:contact@trikaenergie.fr">contact@trikaenergie.fr</a></li>
            <li>Zone d’intervention : {communes.join(', ')}</li>
            <li>{horaires}</li>
          </ul>
        </div>
        <div>
          <p className="font-semibold mb-2">Liens</p>
          <ul className="space-y-1">
            <li><a className="underline" href="/">Accueil</a></li>
            <li><a className="underline" href="/services">Services</a></li>
            <li><a className="underline" href="/realisations">Réalisations</a></li>
            <li><a className="underline" href="/contact">Contact</a></li>
            <li><a className="underline" href="/politique-confidentialite">Politique de confidentialité</a></li>
            <li><a className="underline" href="#">SIRET : 935 067 645 00025</a></li>
            <li><a className="underline" href="https://g.page/r/CUQZEQO41D_eEBM/review"> Google Business </a></li>
          </ul>
        </div>
      </div>
      <div className="text-center text-xs py-4 text-brand-900/60">© {new Date().getFullYear()} TRIKA ÉNERGIE • Tous droits réservés</div>
    </footer>
  )
}
