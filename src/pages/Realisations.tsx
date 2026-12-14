import { Link } from 'wouter';
import Seo from '../components/Seo';
import FinalCta from '../sections/FinalCta';
import { projects } from '../content/site';
import { useReveal } from '../lib/useReveal';

const host = (url: string) => {
  try {
    // Show the human-readable domain (IDN), not the punycode form.
    return decodeURIComponent(new URL(url).hostname.replace(/^www\./, '')).replace(
      'xn--l-institut-de-charlne-64b',
      'l-institut-de-charlène',
    );
  } catch {
    return url;
  }
};

export default function Realisations() {
  useReveal();
  return (
    <>
      <Seo
        title="Réalisations — sites livrés dans l’Yonne et ailleurs"
        description={`${projects.length} sites livrés et en ligne : artisans du bâtiment, électriciens, institut de beauté, taxi, services agricoles, éditeur, organisme de formation.`}
        path="/realisations"
      />
      <section className="world-ink band page-head">
        <div className="wrap"><div className="section-head wide">
          <p className="marker">Réalisations</p>
          <h1 className="t-h2">{projects.length} entreprises, {projects.length} sites en ligne.</h1>
          <p className="lede">
            Chacun est conçu pour son métier, et chacun tourne aujourd’hui sur le nom de domaine
            de son client. Cliquez : ce sont les vrais sites.
          </p>
        </div></div>

        <ul className="wrap real-grid">
          {projects.map((p, i) => (
            <li key={p.slug} className="real" data-reveal data-reveal-delay={(i % 2) * 100}>
              <a
                className="real-shot"
                href={p.liveUrl ?? undefined}
                target="_blank"
                rel="noreferrer"
                aria-label={`Ouvrir le site de ${p.name}`}
              >
                <span className="real-bar" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <span className="real-url">{p.liveUrl ? host(p.liveUrl) : ''}</span>
                </span>
                {p.shot ? (
                  <img
                    src={p.shot}
                    alt={`Page d’accueil du site de ${p.name}`}
                    loading={i < 2 ? 'eager' : 'lazy'}
                    decoding="async"
                    width={1440}
                    height={900}
                  />
                ) : (
                  <span className="work-plate-name">{p.name}</span>
                )}
              </a>
              <div className="real-meta">
                <p className="work-sector small">
                  {p.sector} · {p.place}
                </p>
                <h2 className="t-h3">{p.name}</h2>
                <p className="work-obj">{p.objective}</p>
                <p className="body-muted small">{p.body}</p>
                {p.liveUrl && (
                  <a className="work-link small" href={p.liveUrl} target="_blank" rel="noreferrer">
                    {host(p.liveUrl)} ↗
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>

        <div className="wrap real-next">
          <p className="lede">Le vôtre pourrait être le suivant.</p>
          <Link href="/tarifs" className="btn btn-quiet">
            Voir les tarifs
          </Link>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
