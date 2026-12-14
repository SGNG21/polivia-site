import Seo from '../components/Seo';
import { brand, phoneDisplay } from '../content/site';

function Shell({ title, path, description, children }: { title: string; path: string; description: string; children: React.ReactNode }) {
  return (
    <>
      <Seo title={title} description={description} path={path} />
      <section className="world-stone band page-head legal">
        <div className="wrap-tight">
          <h1 className="t-h2">{title}</h1>
          {children}
        </div>
      </section>
    </>
  );
}

const a = brand.address;

export function MentionsLegales() {
  return (
    <Shell title="Mentions légales" path="/mentions-legales" description="Mentions légales du site POLIVIA.">
      <h2 className="t-h3">Éditeur du site</h2>
      <p>
        {brand.name} — Geoffrey Nozza, entrepreneur individuel (EI)
        <br />
        {a.street}, {a.postcode} {a.city}
        <br />
        SIRET : {brand.siret}
        <br />
        {brand.vatNote}
        <br />
        E-mail : <a href={`mailto:${brand.email}`}>{brand.email}</a>
        {brand.phone && (
          <>
            <br />
            Téléphone : <a href={`tel:${brand.phone}`}>{phoneDisplay(brand.phone)}</a>
          </>
        )}
      </p>
      <p>Directeur de la publication : Geoffrey Nozza.</p>

      <h2 className="t-h3">Hébergement</h2>
      <p>
        Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis — vercel.com
      </p>

      <h2 className="t-h3">Propriété intellectuelle</h2>
      <p>
        Les textes, la mise en page et le code de ce site appartiennent à {brand.name}. Les
        captures des sites présentés dans les réalisations restent la propriété de leurs
        clients respectifs et sont reproduites avec leur accord, à titre de référence.
      </p>

      <h2 className="t-h3">Données personnelles</h2>
      <p>
        Voir la page <a href="/confidentialite">Confidentialité</a>.
      </p>
    </Shell>
  );
}

export function Confidentialite() {
  return (
    <Shell title="Confidentialité" path="/confidentialite" description="Comment POLIVIA traite vos données personnelles.">
      <p className="lede">Ce site collecte le strict nécessaire pour vous répondre, et rien d’autre.</p>

      <h2 className="t-h3">Responsable du traitement</h2>
      <p>
        Geoffrey Nozza, {brand.name} (EI), {a.street}, {a.postcode} {a.city} —{' '}
        <a href={`mailto:${brand.email}`}>{brand.email}</a>.
      </p>

      <h2 className="t-h3">Ce que nous collectons</h2>
      <p>
        Quand vous remplissez le formulaire de devis : votre nom, votre e-mail, éventuellement
        votre téléphone, votre secteur d’activité et votre message. Rien n’est collecté si vous
        vous contentez de lire le site.
      </p>

      <h2 className="t-h3">Pourquoi</h2>
      <p>
        Uniquement pour répondre à votre demande et, si vous devenez client, pour établir le
        devis et la facture. Base légale : mesures précontractuelles prises à votre demande
        (article 6.1.b du RGPD). Vos données ne sont ni vendues, ni cédées, ni utilisées pour de
        la prospection sans votre accord.
      </p>

      <h2 className="t-h3">Combien de temps</h2>
      <p>
        Trois ans après notre dernier échange si vous ne devenez pas client. Pour les clients, les
        pièces comptables sont conservées dix ans, comme la loi l’exige.
      </p>

      <h2 className="t-h3">Qui y a accès</h2>
      <p>
        Geoffrey Nozza uniquement, ainsi que les prestataires techniques strictement nécessaires
        : l’hébergeur du site (Vercel) et la messagerie qui reçoit votre demande.
      </p>

      <h2 className="t-h3">Cookies</h2>
      <p>
        Ce site ne dépose aucun cookie publicitaire ni de traceur tiers. Aucun bandeau ne vous
        est donc imposé.
      </p>

      <h2 className="t-h3">Vos droits</h2>
      <p>
        Vous pouvez accéder à vos données, les faire rectifier ou effacer, vous opposer à leur
        traitement ou demander leur portabilité en écrivant à{' '}
        <a href={`mailto:${brand.email}`}>{brand.email}</a>. Vous pouvez aussi saisir la CNIL
        (cnil.fr).
      </p>
    </Shell>
  );
}
