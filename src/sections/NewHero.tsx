import { Link } from 'wouter';
import { projects } from '../content/site';

/** Splits a line into words that rise one after the other (pure CSS, works before hydration). */
function words(text: string, from: number) {
  return text.split(' ').map((w, i) => (
    <span key={i}>
      <span className="w-mask">
        <span className="w" style={{ ['--d' as string]: `${(from + i * 0.08).toFixed(2)}s` }}>
          {w}
        </span>
      </span>{' '}
    </span>
  ));
}

/**
 * Apple-style stage: one real delivered site in front, two behind it. Every
 * screen is a capture of a client site that is live today — no mockups.
 */
export default function NewHero() {
  const shots = projects.filter((p) => p.shot);
  const [front, left, right] = [
    shots.find((p) => p.slug === 'la-belle-intendance') ?? shots[0],
    shots.find((p) => p.slug === 'editions-du-mecene') ?? shots[1],
    shots.find((p) => p.slug === 'benelec') ?? shots[2],
  ];

  return (
    <section className="nh" aria-labelledby="nh-title">
      <div className="nh-glow" aria-hidden="true" />
      <div className="nh-dots" aria-hidden="true" />
      <svg className="nh-orbits" viewBox="0 0 100 100" aria-hidden="true">
        <g className="spin">
          <circle cx="50" cy="50" r="22" strokeDasharray=".6 1.4" />
          <circle cx="50" cy="50" r="34" />
        </g>
        <g className="spin rev">
          <circle cx="50" cy="50" r="42" strokeDasharray="2 3" />
          <circle cx="50" cy="50" r="49.5" />
        </g>
      </svg>

      <div className="wrap nh-in">
        <p className="nh-eyebrow">Agence web &amp; IA · Yonne · Côte d’Azur</p>
        <h1 id="nh-title" className="nh-title">
          <span className="nh-l1">{words('Votre site.', 0.1)}</span>
          <span className="nh-l2">{words('Votre propriété.', 0.32)}</span>
        </h1>
        <p className="nh-sub">
          Des sites sur mesure qui font venir des clients, et l’IA installée là où elle vous fait
          gagner du temps. Vous payez une fois, le site est à vous.
        </p>
        <div className="nh-cta">
          <Link href="/contact" className="btn btn-primary btn-lg">
            Demander un devis
          </Link>
          <Link href="/realisations" className="btn btn-glass btn-lg">
            Voir les réalisations
          </Link>
        </div>
        <p className="nh-note">
          Dès 1 000 € · payé une fois · réponse sous 24 h
        </p>

        <div className="nh-stage" aria-hidden="true">
          {[left, front, right].map((p, i) =>
            p ? (
              <figure key={p.slug} className={`nh-screen nh-screen-${i}`}>
                <span className="nh-bar">
                  <i />
                  <i />
                  <i />
                </span>
                <img src={p.shot!} alt="" width={1440} height={900} loading={i === 1 ? 'eager' : 'lazy'} decoding="async" />
              </figure>
            ) : null,
          )}
          <div className="nh-fade" />
        </div>
      </div>
    </section>
  );
}
