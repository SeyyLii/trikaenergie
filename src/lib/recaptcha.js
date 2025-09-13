export function loadRecaptcha(siteKey) {
  return new Promise((resolve, reject) => {
    if (window.grecaptcha) return resolve(window.grecaptcha)
    const s = document.createElement('script')
    s.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`
    s.async = true
    s.onload = () => resolve(window.grecaptcha)
    s.onerror = () => reject(new Error('Échec chargement reCAPTCHA'))
    document.head.appendChild(s)
  })
}