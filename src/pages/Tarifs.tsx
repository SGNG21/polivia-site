import { Link } from 'wouter';
import Seo from '../components/Seo';
import Offers from '../sections/Offers';
import FinalCta from '../sections/FinalCta';
import { ownershipPoints, paymentTerms, brand, aiServices, audit, ads } from '../content/site';
import { useReveal } from '../lib/useReveal';

const faq = [
  {
    q: 'Achat ou abonnement : quelle différence ?',
    a: 'En achat, vous payez le site une fois et il vous appartient : code, textes, images, nom de domaine. En abonnement, vous ne payez rien d’avance, mais le site reste la propriété de POLIVIA pendant la durée du contrat ; hébergement et maintenance sont compris.',
  },
  {
    q: 'Qu’est-ce qui reste à payer après l’achat ?',
    a: 'Votre nom de domaine, environ 8 € par an, réglé directement chez l’hébergeur et à votre nom. Le reste est optionnel : une intervention ponctuelle quand vous en avez besoin, ou un suivi mensuel si vous préférez déléguer.',
  },
  {
    q: 'Comment se passe le paiement ?',
    a: '50 % à la signature du devis, 50 % à la livraison du site. Pas de paiement tant que vous n’avez pas validé la maquette et le devis.',
  },
  {
    q: 'Pourquoi « dès » ?',
    a: 'Parce qu’un site d’électricien avec cinq pages et un site d’éditeur avec catalogue ne demandent pas le même travail. Le prix exact est fixé dans le devis, avant le début du travail, et il ne bouge plus.',
  },
  {
    q: 'Les prix incluent-ils la TVA ?',
    a: `Les prix affichés sont des prix nets : ${brand.vatNote}. Vous payez exactement le montant écrit.`,
  },
];

export default function Tarifs() {
  useReveal();
  return (
    <>
      <Seo
        title="Tarifs — sites sur mesure, IA et suivi"
        description="Site vitrine dès 1 000 €, site sur mesure dès 2 000 €, payés une fois et à vous. Abonnement 69 €/mois, interventions 70 €, audit IA 390 €. Yonne (89) et Alpes-Maritimes (06)."
        path="/tarifs"
      />
      <section className="world-ink band page-head">
        <div className="wrap"><div className="section-head wide">
          <p className="marker">Tarifs</p>
          <h1 className="t-h2">Vous payez votre site une fois. Il est à vous.</h1>
          <p className="lede">
            Pas de loyer obligatoire, pas de contrat qui vous retient. Les prix sont écrits, le
            devis les précise, et le montant signé ne bouge plus.
          </p>
        </div></div>
        <div className="wrap own-grid">
          {ownershipPoints.map((o, i) => (
            <div key={o.head} className="card" data-reveal data-reveal-delay={i * 90}>
              <h2 className="t-h3">{o.head}</h2>
              <p className="body-muted small">{o.body}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="seam-to-stone" aria-hidden="true" />
      <Offers />

      <section className="world-stone band-tight" aria-labelledby="extra-h">
        <div className="wrap">
          <h2 id="extra-h" className="t-h3">Au-delà du site</h2>
          <ul className="price-rows extra-rows">
            <li>
              <span className="pr-name">
                {audit.name}
                <span className="pr-body small">Le diagnostic qui ouvre les projets IA.</span>
              </span>
              <span className="pr-price data">{audit.price} €</span>
            </li>
            {aiServices
              .filter((s) => s.status !== 'pilot')
              .map((s) => (
                <li key={s.slug}>
                  <span className="pr-name">
                    {s.name}
                    <span className="pr-body small">{s.body}</span>
                  </span>
                  <span className="pr-price pr-text">{s.price}</span>
                </li>
              ))}
            <li>
              <span className="pr-name">
                {ads.name}
                <span className="pr-body small">Ciblage, annonces, pages d’atterrissage, suivi.</span>
              </span>
              <span className="pr-price pr-text">{ads.price}</span>
            </li>
          </ul>

          <div className="pay-terms" data-reveal>
            <h2 className="t-h3">Paiement</h2>
            <ul>
              {paymentTerms.map((p) => (
                <li key={p.v}>
                  <span className="data pay-k">{p.k}</span> {p.v}
                </li>
              ))}
            </ul>
            <p className="small body-muted">Prix nets, {brand.vatNote}.</p>
          </div>

          <div className="faq">
            <h2 className="t-h3">Questions fréquentes</h2>
            {faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p className="body-muted">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="small">
            <Link href="/realisations" className="text-link">
              Voir les sites déjà livrés
            </Link>
          </p>
        </div>
      </section>

      <div className="seam-to-ink" aria-hidden="true" />
      <FinalCta />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faq.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }),
        }}
      />
    </>
  );
}
