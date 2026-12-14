import { Link } from 'wouter';
import Seo from '../components/Seo';
import Pact from '../sections/Pact';
import FinalCta from '../sections/FinalCta';
import { projects, brand } from '../content/site';
import { useReveal } from '../lib/useReveal';

export default function About() {
  useReveal();
  return (
    <>
      <Seo
        title="À propos"
        description={`POLIVIA, agence web et IA fondée par ${brand.founder}. Un seul interlocuteur, de l’écoute à la mise en ligne, dans l’Yonne et sur la Côte d’Azur.`}
        path="/a-propos"
      />
      <section className="world-ink band page-head">
        <div className="wrap"><div className="section-head wide">
          <p className="marker">À propos</p>
          <h1 className="t-h2">Une agence, un interlocuteur, deux territoires.</h1>
          <p className="lede">
            POLIVIA conçoit des sites sur mesure et installe l’IA dans les petites entreprises.
            {` ${projects.length}`} sites livrés, de l’électricien de l’Yonne à l’éditeur
            parisien — et toujours la même personne au bout du fil.
          </p>
          <div className="stub-cta">
            <Link href="/realisations" className="btn btn-quiet">
              Voir les réalisations
            </Link>
          </div>
        </div></div>
      </section>
      <div className="seam-to-stone" aria-hidden="true" />
      <Pact />
      <div className="seam-to-ink" aria-hidden="true" />
      <FinalCta />
    </>
  );
}
