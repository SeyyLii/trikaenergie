import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { loadRecaptcha } from '../lib/recaptcha'
import MapPACA from '../components/MapPACA'
import { communes, horaires } from '../data'

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i

export default function Contact() {
  const formRef = useRef(null)
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState(null) // 'ok' | 'err' | 'spam' | null
  const [errors, setErrors] = useState({})

  const validate = (form) => {
    const data = new FormData(form)
    const name = (data.get('user_name') || '').toString().trim()
    const email = (data.get('user_email') || '').toString().trim()
    const phone = (data.get('user_phone') || '').toString().trim()
    const message = (data.get('message') || '').toString().trim()

    const newErrors = {}
    if (name.length < 2) newErrors.user_name = 'Nom trop court.'
    if (!emailRegex.test(email)) newErrors.user_email = 'Email invalide.'
    if (message.length < 5) newErrors.message = 'Message trop court.'
    if (phone && !/^\+?\d[\d\s.-]{6,}$/.test(phone)) newErrors.user_phone = 'Téléphone invalide.'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus(null)

    // Honeypot anti-bot
    const honey = e.currentTarget.company?.value || ''
    if (honey.trim() !== '') {
      setStatus('spam')
      return
    }

    if (!validate(e.currentTarget)) return

    try {
      setLoading(true)

      // 1) Charger reCAPTCHA + récupérer un token v3
      const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY
      const grecaptcha = await loadRecaptcha(siteKey)
      const token = await grecaptcha.execute(siteKey, { action: 'contact' })

      // 2) Joindre le token comme champ hidden attendu par le template
      let tokenInput = formRef.current.querySelector('input[name="g-recaptcha-response"]')
      if (!tokenInput) {
        tokenInput = document.createElement('input')
        tokenInput.type = 'hidden'
        tokenInput.name = 'g-recaptcha-response'
        formRef.current.appendChild(tokenInput)
      }
      tokenInput.value = token

      // 3) Envoyer via EmailJS
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )

      setStatus('ok')
      formRef.current?.reset()
    } catch (err) {
      console.error(err)
      setStatus('err')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-extrabold text-trika-navy">Contact</h1>

      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <form ref={formRef} onSubmit={onSubmit} noValidate className="card p-6 space-y-4">
          {/* Honeypot anti-bot */}
          <input type="text" name="company" className="hidden" tabIndex="-1" autoComplete="off" />

          <div>
            <label className="block text-sm font-medium">Nom & prénom</label>
            <input
              name="user_name"
              className={`mt-1 w-full border rounded-md px-3 py-2 ${errors.user_name ? 'border-red-500' : ''}`}
              placeholder="Votre nom"
              required
            />
            {errors.user_name && <p className="text-sm text-red-600 mt-1">{errors.user_name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              type="email"
              name="user_email"
              className={`mt-1 w-full border rounded-md px-3 py-2 ${errors.user_email ? 'border-red-500' : ''}`}
              placeholder="vous@exemple.com"
              required
            />
            {errors.user_email && <p className="text-sm text-red-600 mt-1">{errors.user_email}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium">Téléphone</label>
            <input
              name="user_phone"
              className={`mt-1 w-full border rounded-md px-3 py-2 ${errors.user_phone ? 'border-red-500' : ''}`}
              placeholder="0x xx xx xx xx"
            />
            {errors.user_phone && <p className="text-sm text-red-600 mt-1">{errors.user_phone}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium">Message</label>
            <textarea
              name="message"
              className={`mt-1 w-full border rounded-md px-3 py-2 h-28 ${errors.message ? 'border-red-500' : ''}`}
              placeholder="Décrivez votre besoin…"
              required
            />
            {errors.message && <p className="text-sm text-red-600 mt-1">{errors.message}</p>}
          </div>

          <button className="btn disabled:opacity-60" disabled={loading}>
            {loading ? 'Envoi en cours…' : 'Envoyer'}
          </button>

          {status === 'ok'   && <p role="status" className="text-sm text-green-700">Message envoyé. Nous revenons vers vous rapidement.</p>}
          {status === 'err'  && <p role="status" className="text-sm text-red-700">Une erreur est survenue. Réessayez plus tard.</p>}
          {status === 'spam' && <p role="status" className="text-sm text-brand-900/70">Merci, votre demande a été prise en compte.</p>}

          <p className="text-xs text-brand-900/70 mt-2">
            En envoyant ce formulaire, vous acceptez notre <a href="/politique-confidentialite" className="underline">politique de confidentialité</a>.
          </p>
        </form>
        {/* --- COORDONNÉES + MAP --- */}
        <div className="card p-6">
          <p className="font-semibold text-trika-navy">Coordonnées</p>
          <ul className="mt-3 space-y-2 text-brand-900/80">
            <li>Tél : <a href="tel:+33764294368" className="underline">07 64 29 43 68</a></li>
            <li>Email : <a href="mailto:contact@trikaenergie.fr" className="underline">contact@trikaenergie.fr</a></li>
            <li>Zone d’intervention : {communes.join(', ')}</li>
            <li>{horaires}</li>
          </ul>

          <div className="isolate">
            <MapPACA />
          </div>
        </div>
      </div>
    </div>
  )
}
