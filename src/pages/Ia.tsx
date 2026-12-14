import { Link } from 'wouter';
import Seo from '../components/Seo';
import FinalCta from '../sections/FinalCta';
import { aiServices, audit, brand } from '../content/site';
import { useReveal } from '../lib/useReveal';

const label = {
  live: 'Disponible',
  pilot: 'En test — bientôt disponible',
  audit: 'Chiffré après audit',
} as const;

const steps = [
  {
    name: 'Audit',
    body: 'Une demi-journée avec vous : ce qui vous coûte des heures, ce qui fait perdre des clients, ce que l’IA peut prendre en charge sans casser votre façon de travailler.',
  },
  {
    name: 'Plan chiffré',
    body: 'Une liste priorisée : chaque automatisation avec son coût, le temps gagné estimé, et ce qu’il faut pour la brancher. Vous choisissez.',
  },
  {
    name: 'Installation',
    body: 'On branche l’IA dans vos outils existants — e-mail, agenda, tableur, site, logiciel de devis — et on la règle sur vos vrais cas.',
  },
  {
    name: 'Suivi',
    body: 'On vérifie que ça tourne, on corrige ce qui coince, on mesure le temps réellement gagné. Vous gardez la main sur chaque envoi.',
  },
];

export default function Ia({ path = '/ia' }: { path?: string }) {
  useReveal();
  return (
    <>
      <Seo
        title="Intelligence artificielle pour TPE et artisans — audit et installation"
        description={`Audit IA à ${audit.price} €, puis installation dans votre entreprise : assistant pour les devis et relances, assistant sur votre site, automatisations entre vos outils. Yonne (89) et Alpes-Maritimes (06).`}
        path={path}
      />
      <section className="world-ink band page-head ai">
        <div className="wrap"><div className="section-head wide">
          <p className="marker">Intelligence artificielle</p>
          <h1 className="t-h2">L’IA dans votre entreprise, là où elle vous fait gagner du temps.</h1>
          <p className="lede">
            Pas de gadget ni de démonstration. On regarde ce qui vous coûte des heures — les
            devis, les relances, les e-mails, les appels manqués — et on l’automatise. Ou rien.
          </p>
          <div className="stub-cta">
            <Link href="/contact?intent=audit" className="btn btn-primary">
              Réserver un audit — {audit.price} €
            </Link>
          </div>
        </div></div>

        <ol className="wrap ia-steps">
          {steps.map((s, i) => (
            <li key={s.name} data-reveal data-reveal-delay={i * 90}>
              <span className="data ia-n">0{i + 1}</span>
              <h2 className="t-h3">{s.name}</h2>
              <p className="body-muted small">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="seam-to-stone" aria-hidden="true" />
      <section className="world-stone band" aria-labelledby="ia-what">
        <div className="wrap">
          <div className="section-head wide">
            <h2 id="ia-what" className="t-h2">
              Ce qu’on installe concrètement.
            </h2>
            <p className="lede">Chaque outil affiche son vrai statut : rien n’est vendu comme livré s’il ne l’est pas.</p>
          </div>

          <ul className="ia-grid">
            {aiServices.map((s, i) => (
              <li key={s.slug} className="card" data-reveal data-reveal-delay={(i % 2) * 100}>
                <span className={`status status-${s.status}`}>{label[s.status]}</span>
                <h3 className="t-h3">{s.name}</h3>
                <p className="ia-price data">{s.price}</p>
                <p className="body-muted small">{s.body}</p>
                <ul className="ticks small">
                  {s.examples.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>

          <div className="aside-block aside-audit ia-audit" data-reveal>
            <p className="marker">Le point de départ</p>
            <h3 className="t-h3">{audit.name}</h3>
            <p className="aside-price data">{audit.price} €</p>
            <p className="small">{audit.body}</p>
            <ul className="ticks small">
              {audit.includes.map((inc) => (
                <li key={inc}>{inc}</li>
              ))}
            </ul>
            <Link href="/contact?intent=audit" className="btn btn-primary">
              Réserver un audit
            </Link>
          </div>

          <div className="ia-guard">
            <h3 className="t-h3">Vos données restent sous contrôle</h3>
            <p className="body-muted">
              Aucune action irréversible sans votre validation : un devis, une relance ou une
              facture préparés par l’IA attendent votre accord avant de partir. Les données de
              vos clients ne servent qu’à votre entreprise, dans le respect du RGPD, et on vous
              dit précisément quels services les traitent.
            </p>
            <p className="small body-muted">Prix nets, {brand.vatNote}.</p>
          </div>
        </div>
      </section>

      <div className="seam-to-ink" aria-hidden="true" />
      <FinalCta />
    </>
  );
}
