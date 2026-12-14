import { Link } from 'wouter';
import { offers, maintenance, audit, brand, interventionPrice } from '../content/site';

const euros = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
});

/**
 * Anchor prices, visible. The brief is explicit: an artisan will not move
 * without a price marker, and hiding it behind "contact us" costs the lead.
 */
export default function Offers() {
  return (
    <section className="world-stone band" id="offres" aria-labelledby="offers-h">
      <div className="wrap">
        <div className="section-head wide" data-reveal>
          <h2 id="offers-h" className="t-h2">
            Achetez votre site une fois, il est à vous. Les prix sont écrits.
          </h2>
          <p className="lede">
            Pas de loyer imposé : vous payez votre site, vous en devenez propriétaire. Si vous
            préférez ne rien avancer, l’abonnement existe aussi.
          </p>
        </div>

        <ul className="offer-grid">
          {offers.map((o, i) => (
            <li
              key={o.slug}
              className={`offer card${o.featured ? ' offer-featured' : ''}`}
              data-reveal
              data-reveal-delay={i * 100}
            >
              {o.featured && <span className="offer-flag small">Le plus demandé</span>}

              <div className="offer-top">
                <h3 className="t-h3">{o.name}</h3>
                <p className="offer-kicker small">{o.kicker}</p>
              </div>

              <p className="offer-price data">
                {o.price.from && <span className="offer-from">dès&nbsp;</span>}
                {euros.format(o.price.amount)}
                {o.price.suffix && <span className="offer-then">{o.price.suffix}</span>}
                {o.price.then && <span className="offer-then"> puis {o.price.then}</span>}
              </p>
              <p className="offer-own small">{o.ownership}</p>
              {o.commitment && <p className="offer-commit small">{o.commitment}</p>}

              <p className="body-muted">{o.body}</p>

              <ul className="ticks small">
                {o.includes.map((inc) => (
                  <li key={inc}>{inc}</li>
                ))}
              </ul>

              <Link
                href="/contact"
                className={`btn btn-block ${o.featured ? 'btn-primary' : 'btn-quiet'}`}
              >
                Demander un devis
              </Link>
            </li>
          ))}
        </ul>

        {/* Secondary offers: real, priced, but not competing for attention. */}
        <div className="offer-aside">
          <div className="aside-block" data-reveal>
            <h3 className="t-h3">Une fois le site en ligne</h3>
            <p className="body-muted small">
              Rien d’obligatoire : le site vous appartient. Besoin d’une modification ? On
              intervient à la demande, ou vous choisissez un suivi mensuel.
            </p>
            <ul className="price-rows">
              <li>
                <span className="pr-name">
                  Intervention à la demande
                  <span className="pr-body small">Une page, un tarif, une photo à changer.</span>
                </span>
                <span className="pr-price data">
                  {euros.format(interventionPrice)}
                  <span className="pr-per">/intervention</span>
                </span>
              </li>
              {maintenance.map((m) => (
                <li key={m.slug}>
                  <span className="pr-name">
                    {m.name}
                    <span className="pr-body small">{m.body}</span>
                  </span>
                  <span className="pr-price data">
                    {euros.format(m.price)}
                    <span className="pr-per">/mois</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="aside-block aside-audit" data-reveal data-reveal-delay={120}>
            <p className="marker">Pour les TPE et PME</p>
            <h3 className="t-h3">{audit.name}</h3>
            <p className="aside-price data">{euros.format(audit.price)}</p>
            <p className="body-muted small">{audit.body}</p>
            <ul className="ticks small">
              {audit.includes.map((inc) => (
                <li key={inc}>{inc}</li>
              ))}
            </ul>
            <Link href="/contact?intent=audit" className="btn btn-primary btn-block">
              Réserver un audit
            </Link>
            <Link href="/ia" className="btn btn-quiet btn-block">
              Ce que l’IA peut faire chez vous
            </Link>
          </div>
        </div>

        <p className="offer-foot small" data-reveal>
          Prix nets, {brand.vatNote}. Paiement 50 % à la signature, 50 % à la livraison.{' '}
          <Link href="/tarifs">Tous les tarifs en détail</Link>
        </p>
      </div>
    </section>
  );
}
