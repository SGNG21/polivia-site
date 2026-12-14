import NewHero from '../sections/NewHero';
import { Marquee, WorkBento, OffersBento, AiBento, Facts } from '../sections/Bento';
import Pact from '../sections/Pact';
import FinalCta from '../sections/FinalCta';
import Seo, { OrgSchema } from '../components/Seo';
import { useReveal } from '../lib/useReveal';

/**
 * Rhythm borrowed from Apple product pages: black stage, white proof, black
 * prices, white AI, black facts — hard cuts, no gradients between worlds.
 */
export default function Home() {
  useReveal();
  return (
    <>
      <Seo
        title="POLIVIA — Création de site internet dans l’Yonne et sur la Côte d’Azur"
        description="Agence web et IA pour artisans, commerçants et TPE/PME. Sites sur mesure dès 1 000 €, payés une fois et à vous. Référencement local, IA en entreprise, audit IA à 390 €. Yonne (89) et Alpes-Maritimes (06)."
        path="/"
      />
      <OrgSchema />
      <NewHero />
      <Marquee />
      <WorkBento />
      <OffersBento />
      <AiBento />
      <Facts />
      <Pact />
      <FinalCta />
    </>
  );
}
