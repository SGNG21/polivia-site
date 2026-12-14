import { Link } from 'wouter';
import { projects, offers, aiServices, audit, brand } from '../content/site';

const euros = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });

/** Client names scrolling — the proof, before anything else. */
export function Marquee() {
  const names = projects.map((p) => p.name);
  return (
    <div className="mq" aria-label="Ils nous ont fait confiance">
      <div className="mq-track">
        {[...names, ...names].map((n, i) => (
          <span key={i} aria-hidden={i >= names.length}>
            {n}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Real delivered sites in a bento grid: one hero tile, the rest around it. */
export function WorkBento() {
  const shown = projects.filter((p) => p.shot).slice(0, 7);
  return (
    <section className="bx bx-light" id="realisations" aria-labelledby="wb-h">
      <div className="wrap">
        <div className="bx-head" data-reveal>
          <p className="bx-eyebrow">Réalisations</p>
          <h2 id="wb-h" className="bx-title">
            {projects.length} sites livrés.
            <br />
            <span className="bx-dim">Tous en ligne aujourd’hui.</span>
          </h2>
        </div>

        <ul className="wb-grid">
          {shown.map((p, i) => (
            <li key={p.slug} className={`wb-tile wb-${i}`} data-reveal data-reveal-delay={(i % 3) * 80}>
              <a href={p.liveUrl ?? undefined} target="_blank" rel="noreferrer">
                <img src={p.shot!} alt={`Site de ${p.name}`} loading="lazy" decoding="async" width={1440} height={900} />
                <span className="wb-cap">
                  <span className="wb-sector">{p.sector}</span>
                  <strong>{p.name}</strong>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="bx-more">
          <Link href="/realisations" className="bx-link">
            Voir les {projects.length} réalisations ›
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Prices, written big — the way Apple prints a product's starting price. */
export function OffersBento() {
  return (
    <section className="bx bx-dark" id="offres" aria-labelledby="ob-h">
      <div className="wrap">
        <div className="bx-head" data-reveal>
          <p className="bx-eyebrow">Tarifs</p>
          <h2 id="ob-h" className="bx-title">
            Payé une fois.
            <br />
            <span className="bx-gold">À vous pour toujours.</span>
          </h2>
          <p className="bx-lede">
            Pas de loyer imposé. Le code, les textes et le nom de domaine sont à votre nom. Et si
            vous préférez ne rien avancer, l’abonnement existe aussi.
          </p>
        </div>

        <ul className="ob-grid">
          {offers.map((o, i) => (
            <li key={o.slug} className={`ob-tile${o.featured ? ' ob-featured' : ''}`} data-reveal data-reveal-delay={i * 90}>
              {o.featured && <span className="ob-flag">Le plus demandé</span>}
              <p className="ob-name">{o.name}</p>
              <p className="ob-price">
                <span className="ob-from">{o.price.from ? 'dès' : ''}</span>
                {euros.format(o.price.amount)}
                <span className="ob-suffix">{o.price.suffix ?? ''}</span>
              </p>
              <p className="ob-own">{o.ownership}</p>
              <ul className="ob-list">
                {o.includes.slice(0, 4).map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <div className="ob-actions">
                <Link href={`/${o.slug}`} className="bx-link">
                  En savoir plus ›
                </Link>
                <Link href="/contact" className={`btn ${o.featured ? 'btn-primary' : 'btn-glass'}`}>
                  Devis
                </Link>
              </div>
            </li>
          ))}
        </ul>
        <p className="ob-foot">
          Prix nets, {brand.vatNote}. 50 % à la signature, 50 % à la livraison.{' '}
          <Link href="/tarifs" className="bx-link">
            Tous les tarifs ›
          </Link>
        </p>
      </div>
    </section>
  );
}

const icons: Record<string, React.ReactElement> = {
  assistant: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h4" />
    </svg>
  ),
  chatbot: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M4 5h16v11H9l-5 4z" />
      <path d="M8 10h.01M12 10h.01M16 10h.01" strokeLinecap="round" strokeWidth="2.4" />
    </svg>
  ),
  automatisations: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="18" cy="18" r="2.5" />
      <path d="M8.5 6H15a3 3 0 0 1 3 3v6.5M15.5 18H9a3 3 0 0 1-3-3V8.5" />
    </svg>
  ),
  'appels-manques': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z" />
    </svg>
  ),
};

export function AiBento() {
  return (
    <section className="bx bx-light" id="ia" aria-labelledby="ab-h">
      <div className="wrap">
        <div className="bx-head" data-reveal>
          <p className="bx-eyebrow">Intelligence artificielle</p>
          <h2 id="ab-h" className="bx-title">
            L’IA qui travaille
            <br />
            <span className="bx-dim">pendant que vous êtes sur le chantier.</span>
          </h2>
        </div>

        <div className="ab-grid">
          <Link href="/ia" className="ab-hero" data-reveal>
            <span className="ab-k">Le point de départ</span>
            <strong className="ab-big">{audit.name}</strong>
            <span className="ab-price">{euros.format(audit.price)}</span>
            <span className="ab-body">
              Une demi-journée pour trouver ce qui vous coûte des heures. Vous repartez avec un plan
              chiffré.
            </span>
            <span className="bx-link">Découvrir ›</span>
          </Link>
          {aiServices.map((s, i) => (
            <div key={s.slug} className="ab-tile" data-reveal data-reveal-delay={(i % 2) * 90}>
              <span className="ab-icon" aria-hidden="true">
                {icons[s.slug]}
              </span>
              <strong>{s.name}</strong>
              <span className="ab-body">{s.body}</span>
              <span className={`ab-status ab-${s.status}`}>
                {s.status === 'pilot' ? 'En test' : s.price}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const facts = [
  { v: '24 h', k: 'pour vous répondre' },
  { v: '100 %', k: 'sur mesure, aucun thème revendu' },
  { v: '1', k: 'seul interlocuteur, du devis au suivi' },
  { v: '0 €', k: 'de loyer obligatoire après l’achat' },
];

export function Facts() {
  return (
    <section className="bx bx-dark fx" aria-label="Nos engagements">
      <div className="wrap fx-grid">
        {facts.map((f, i) => (
          <div key={f.k} className="fx-item" data-reveal data-reveal-delay={i * 80}>
            <strong>{f.v}</strong>
            <span>{f.k}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
