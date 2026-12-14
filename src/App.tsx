import { useEffect } from 'react';
import { Route, Switch, useLocation } from 'wouter';
import Nav, { Dock } from './components/Nav';
import Footer from './components/Footer';
import Home from './pages/Home';
import Contact from './pages/Contact';
import Terrain from './pages/Terrain';
import Tarifs from './pages/Tarifs';
import Realisations from './pages/Realisations';
import Ia from './pages/Ia';
import OfferPage from './pages/OfferPage';
import About from './pages/About';
import { MentionsLegales, Confidentialite } from './pages/Legal';
import Sent from './pages/Sent';
import NotFound from './pages/NotFound';

/**
 * Restores the top of the page between routes, and honours a #hash coming
 * from another page — a plain anchor cannot scroll to a target that the
 * router has not mounted yet.
 */
function useRouteScroll() {
  const [path] = useLocation();
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [path]);
}

export default function App() {
  const [path] = useLocation();
  useRouteScroll();

  // The field landing page is intentionally chrome-free: one offer, one
  // action, nowhere to wander off to.
  if (path === '/terrain') return <Terrain />;

  return (
    <>
      <a className="skip" href="#main">
        Aller au contenu
      </a>
      <Nav />
      <main id="main">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/contact" component={Contact} />
          <Route path="/tarifs" component={Tarifs} />
          <Route path="/realisations" component={Realisations} />
          <Route path="/ia">
            <Ia />
          </Route>
          <Route path="/audit-ia">
            <Ia path="/audit-ia" />
          </Route>
          {offerSlugs.map((slug) => (
            <Route key={slug} path={`/${slug}`}>
              <OfferPage slug={slug} />
            </Route>
          ))}
          <Route path="/demande-envoyee" component={Sent} />
          <Route path="/a-propos" component={About} />
          <Route path="/mentions-legales" component={MentionsLegales} />
          <Route path="/confidentialite" component={Confidentialite} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
      <Dock />
    </>
  );
}

const offerSlugs = ['site-vitrine', 'site-sur-mesure', 'abonnement'];

export const routes = [
  '/',
  '/tarifs',
  '/realisations',
  '/ia',
  ...offerSlugs.map((s) => `/${s}`),
  '/a-propos',
  '/contact',
  '/mentions-legales',
  '/confidentialite',
  '/demande-envoyee',
  '/terrain',
];
