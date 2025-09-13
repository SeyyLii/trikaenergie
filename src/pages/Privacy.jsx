export default function Privacy() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-extrabold text-trika-navy mb-6">Politique de confidentialité</h1>

      <p className="text-brand-900/80 mb-4">
        Dernière mise à jour : 10/09/2025
      </p>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-trika-navy">1. Identité du responsable</h2>
        <p className="text-brand-900/80">
          <strong>TRIKA ÉNERGIE</strong> – PACA (Nice et alentours).<br />
          Contact : <a href="mailto:contact@trikaenergie.fr" className="underline">contact@trikaenergie.fr</a>
        </p>
      </section>

      <section className="space-y-4 mt-8">
        <h2 className="text-xl font-semibold text-trika-navy">2. Données collectées</h2>
        <p className="text-brand-900/80">
          Via le formulaire de contact : <em>nom et prénom</em>, <em>email</em>, <em>téléphone (optionnel)</em>, <em>message</em>.
          Un jeton <em>reCAPTCHA</em> peut être collecté pour lutter contre le spam.
        </p>
      </section>

      <section className="space-y-4 mt-8">
        <h2 className="text-xl font-semibold text-trika-navy">3. Finalités et base légale</h2>
        <ul className="list-disc pl-6 text-brand-900/80 space-y-2">
          <li><strong>Finalités :</strong> prise de contact, réponse aux demandes, suivi commercial.</li>
          <li><strong>Base légale :</strong> intérêt légitime et/ou consentement.</li>
        </ul>
      </section>

      <section className="space-y-4 mt-8">
        <h2 className="text-xl font-semibold text-trika-navy">4. Destinataires</h2>
        <p className="text-brand-900/80">
          Les données sont destinées à TRIKA ÉNERGIE. Aucune revente à des tiers. Des sous-traitants peuvent
          intervenir pour l’hébergement ou l’envoi d’emails (par ex. EmailJS), avec des garanties appropriées.
        </p>
      </section>

      <section className="space-y-4 mt-8">
        <h2 className="text-xl font-semibold text-trika-navy">5. Durées de conservation</h2>
        <p className="text-brand-900/80">
          Les messages de contact sont conservés le temps de traiter la demande et jusqu’à <strong>24 mois</strong> pour le suivi commercial,
          puis supprimés ou anonymisés.
        </p>
      </section>

      <section className="space-y-4 mt-8">
        <h2 className="text-xl font-semibold text-trika-navy">6. Droits des personnes</h2>
        <p className="text-brand-900/80">
          Vous disposez de droits d’accès, de rectification, d’effacement, de limitation et d’opposition. Pour les exercer :
          <a href="mailto:contact@trikaenergie.fr" className="underline"> contact@trikaenergie.fr</a>.
        </p>
      </section>

      <section className="space-y-4 mt-8">
        <h2 className="text-xl font-semibold text-trika-navy">7. Sécurité</h2>
        <p className="text-brand-900/80">
          Nous mettons en œuvre des mesures techniques et organisationnelles raisonnables pour protéger vos données (chiffrement en transit, contrôle d’accès).
        </p>
      </section>

      <section className="space-y-4 mt-8">
        <h2 className="text-xl font-semibold text-trika-navy">8. Transferts hors UE</h2>
        <p className="text-brand-900/80">
          Certains prestataires (p. ex. EmailJS, Google reCAPTCHA) peuvent impliquer des transferts hors UE. Nous veillons à l’existence de garanties adéquates (clauses contractuelles types, etc.).
        </p>
      </section>

      <section className="space-y-4 mt-8">
        <h2 className="text-xl font-semibold text-trika-navy">9. Cookies et reCAPTCHA</h2>
        <p className="text-brand-900/80">
          Le site peut utiliser Google reCAPTCHA v3 pour lutter contre le spam. L’utilisation est soumise à la
          <a href="https://policies.google.com/privacy" className="underline" target="_blank" rel="noreferrer"> Politique de confidentialité</a>
          &nbsp;et aux&nbsp;
          <a href="https://policies.google.com/terms" className="underline" target="_blank" rel="noreferrer">Conditions d’utilisation</a> de Google.
        </p>
      </section>

      <section className="space-y-4 mt-8">
        <h2 className="text-xl font-semibold text-trika-navy">10. Contact</h2>
        <p className="text-brand-900/80">
          Pour toute question relative à cette politique ou à vos données : <a href="mailto:contact@trikaenergie.fr" className="underline">contact@trikaenergie.fr</a>.
        </p>
      </section>
    </div>
  )
}
