import { Link } from 'wouter';
import Seo from '../components/Seo';
import FinalCta from '../sections/FinalCta';
import { offers, projects, ownershipPoints, brand, method } from '../content/site';
import { useReveal } from '../lib/useReveal';

const euros = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });

const descriptions: Record<string, string> = {
  'site-vitrine':
    'Site vitrine professionnel dès 1 000 €, payé une fois et à vous : jusqu’à 5 pages, textes rédigés, référencement local, formulaire de devis. Yonne (89) et Alpes-Maritimes (06).',
  'site-sur-mesure':
    'Site sur mesure dès 2 000 €, payé une fois et à vous : pages illimitées, charte graphique, référencement complet, pages Google Ads, prise de rendez-vous.',
  abonnement:
    'Site professionnel et CRM pour 69 €/mois, hébergement et maintenance compris, engagement 12 mois. Rien à avancer.',
};

export default function OfferPage({ slug }: { slug: string }) {
  useReveal();
  const o = offers.find((x) => x.slug === slug)!;
  const isPurchase = slug !== 'abonnement';
  const showcase = projects.filter((p) => p.shot).slice(0, 3);

  return (
    <>
      <Seo title={`${o.name} — ${o.price.from ? 'dès ' : ''}${euros.format(o.price.amount)}${o.price.suffix ?? ''}`} description={descriptions[slug] ?? o.body} path={`/${slug}`} />
      <section className="world-ink band page-head">
        <div className="wrap offer-page">
          <div className="section-head">
            <p className="marker">{o.kicker}</p>
            <h1 className="t-h2">{o.name}</h1>
            <p className="offer-page-price data">
              {o.price.from && <span className="offer-from">dès&nbsp;</span>}
              {euros.format(o.price.amount)}
              {o.price.suffix && <span className="offer-from">{o.price.suffix}</span>}
            </p>
            <p className="lede">{o.body}</p>
            <p className="small offer-page-own">{o.ownership}{o.commitment ? ` ${o.commitment}.` : ''}</p>
            <div className="stub-cta">
              <Link href="/contact" className="btn btn-primary">
                Demander un devis
              </Link>
              <Link href="/tarifs" className="btn btn-quiet">
                Comparer les offres
              </Link>
            </div>
          </div>
          <div className="card offer-page-card">
            <h2 className="t-h3">Ce qui est compris</h2>
            <ul className="ticks">
              {o.includes.map((inc) => (
                <li key={inc}>{inc}</li>
              ))}
            </ul>
            <p className="small body-muted">
              Prix nets, {brand.vatNote}.{isPurchase ? ' 50 % à la signature, 50 % à la livraison.' : ''}
            </p>
          </div>
        </div>
      </section>

      <div className="seam-to-stone" aria-hidden="true" />
      <section className="world-stone band">
        <div className="wrap">
          {isPurchase && (
            <div className="own-grid own-grid-stone">
              {ownershipPoints.map((p) => (
                <div key={p.head} className="aside-block">
                  <h2 className="t-h3">{p.head}</h2>
                  <p className="body-muted small">{p.body}</p>
                </div>
              ))}
            </div>
          )}

          <h2 className="t-h3 offer-steps-h">Comment ça se passe</h2>
          <ol className="offer-steps">
            {method.map((m, i) => (
              <li key={m.name}>
                <span className="data ia-n">0{i + 1}</span>
                <h3 className="t-h3">{m.name}</h3>
                <p className="body-muted small">{m.body}</p>
              </li>
            ))}
          </ol>

          <h2 className="t-h3 offer-steps-h">Déjà livrés</h2>
          <ul className="mini-real">
            {showcase.map((p) => (
              <li key={p.slug}>
                <a href={p.liveUrl ?? undefined} target="_blank" rel="noreferrer">
                  <img src={p.shot!} alt={`Site de ${p.name}`} loading="lazy" decoding="async" width={1440} height={900} />
                  <span className="small">
                    <strong>{p.name}</strong> — {p.sector}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="small">
            <Link href="/realisations" className="text-link">
              Toutes les réalisations
            </Link>
          </p>
        </div>
      </section>
      <div className="seam-to-ink" aria-hidden="true" />
      <FinalCta />
    </>
  );
}
