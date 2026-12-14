/**
 * Single source of truth for every brand fact, price and proof on the site.
 * Nothing here may be invented: fields that are not yet confirmed are `null`
 * and the UI degrades gracefully rather than displaying a placeholder.
 */

export const brand = {
  name: 'POLIVIA',
  legalName: 'POLIVIA — Geoffrey Nozza EI',
  domain: 'polivia.fr',
  url: 'https://polivia.fr',
  /**
   * The address already printed on every Polivia quote. Switch to
   * contact@polivia.fr only once that mailbox actually receives mail —
   * a lead sent to a dead address is a lead lost.
   */
  email: 'polivia.france@gmail.com',
  phone: '+33698184768' as string | null,
  founder: 'Geoffrey Nozza',
  siret: '883 243 115 00036',
  address: { street: '6 rue de la Brosse', postcode: '89300', city: 'Looze' },
  promise:
    'Des sites sur mesure qui vous rendent visible et vous rapportent des clients. Vous payez une fois, le site est à vous.',
  areas: [
    { code: '89', name: 'Yonne', seat: 'Auxerre' },
    { code: '06', name: 'Alpes-Maritimes', seat: 'Nice' },
  ],
  responseTime: '24 h',
  /** Micro-entreprise under the VAT franchise: every price is final. */
  vatNote: 'TVA non applicable, art. 293 B du CGI',
} as const;

/** Pretty national display for a stored E.164 number. */
export function phoneDisplay(e164: string | null): string | null {
  if (!e164) return null;
  const national = e164.replace(/^\+33/, '0').replace(/\D/g, '');
  return national.match(/.{1,2}/g)?.join(' ') ?? null;
}

export type Offer = {
  slug: string;
  name: string;
  kicker: string;
  price: { from?: boolean; amount: number; suffix?: string; then?: string };
  commitment?: string;
  body: string;
  includes: string[];
  featured?: boolean;
  audience: 'artisan' | 'pme' | 'both';
  /** One line on who owns what, shown under the price. */
  ownership: string;
};

export const offers: Offer[] = [
  {
    slug: 'site-vitrine',
    name: 'Site vitrine',
    kicker: 'Pour exister proprement, vite',
    price: { from: true, amount: 1000 },
    audience: 'artisan',
    ownership: 'Payé une fois. Le site est à vous.',
    body: 'Le site qui vous sort du bricolage : rapide, clair, trouvable, et conçu pour faire sonner le téléphone.',
    includes: [
      'Jusqu’à 5 pages conçues pour votre métier',
      'Rédaction des textes à partir de votre activité',
      'Référencement local de départ (89 ou 06)',
      'Formulaire de devis et appel en un geste',
      'Relié à votre boîte mail, mis en ligne sur votre nom de domaine',
    ],
  },
  {
    slug: 'site-sur-mesure',
    name: 'Site sur mesure',
    kicker: 'Pour prendre un cran d’avance',
    price: { from: true, amount: 2000 },
    audience: 'both',
    featured: true,
    ownership: 'Payé une fois. Le site est à vous.',
    body: 'Conception complète, sans gabarit. Pour les entreprises dont le site est le premier commercial.',
    includes: [
      'Pages illimitées : métiers, services, communes',
      'Direction artistique et charte graphique propres',
      'Référencement complet sur votre département',
      'Pages d’atterrissage prêtes pour Google Ads',
      'Prise de rendez-vous, demande de devis avec photos',
    ],
  },
  {
    slug: 'abonnement',
    name: 'Abonnement',
    kicker: 'Pour ne rien avancer',
    price: { amount: 69, suffix: '/mois' },
    commitment: 'Engagement 12 mois',
    audience: 'artisan',
    ownership: 'Le site reste la propriété de POLIVIA pendant l’abonnement.',
    body: 'Un site professionnel et un CRM simple, payés au rythme de votre trésorerie. Hébergement et maintenance compris.',
    includes: [
      'Site vitrine professionnel',
      'CRM simple : demandes, devis, relances',
      'Hébergement et nom de domaine inclus',
      'Maintenance et mises à jour incluses',
      'Vos textes et photos restent les vôtres',
    ],
  },
];

/** How a one-off purchase is paid. Matches the quotes Polivia issues. */
export const paymentTerms = [
  { k: '50 %', v: 'à la signature du devis' },
  { k: '50 %', v: 'à la livraison du site' },
] as const;

export const ownershipPoints = [
  {
    head: 'Le site vous appartient',
    body: 'Achat en une fois : le code, les textes, les images et le nom de domaine sont à votre nom. Vous pouvez partir avec, quand vous voulez.',
  },
  {
    head: 'Pas d’abonnement obligatoire',
    body: 'Le seul coût récurrent est votre nom de domaine, environ 8 € par an, payé directement chez l’hébergeur. Aucun loyer caché.',
  },
  {
    head: 'Des interventions à la demande',
    body: 'Une page à ajouter, un tarif à changer : on intervient quand vous en avez besoin, sans contrat de maintenance imposé.',
  },
] as const;

export const interventionPrice = 70;

export const maintenance = [
  {
    slug: 'serenite',
    name: 'Sérénité',
    price: 49,
    body: 'Le site reste en ligne, à jour et sauvegardé. On surveille, vous n’y pensez plus.',
    includes: ['Hébergement et sauvegardes', 'Mises à jour de sécurité', 'Surveillance de disponibilité', 'Assistance par e-mail'],
  },
  {
    slug: 'evolution',
    name: 'Évolution',
    price: 99,
    body: 'Tout Sérénité, plus du temps de travail chaque mois pour faire vivre le site.',
    includes: ['Tout l’abonnement Sérénité', 'Modifications de contenu mensuelles', 'Nouvelles pages au fil de l’activité', 'Point de performance trimestriel'],
  },
] as const;

export const audit = {
  slug: 'audit-ia',
  name: 'Audit IA Express',
  price: 390,
  body:
    'Une demi-journée sur votre activité : où partent vos demandes, ce que vos concurrents captent, et quelles tâches peuvent être confiées à l’IA utilement. Vous repartez avec un plan chiffré, que vous travailliez avec nous ou pas.',
  includes: [
    'Analyse de votre visibilité sur votre zone',
    'Relevé des demandes perdues et de leurs causes',
    'Cartographie des tâches automatisables',
    'Plan d’action chiffré et priorisé',
    'Restitution d’une heure, en direct',
  ],
} as const;

/**
 * What "installing AI in the business" concretely means. Each line carries a
 * real status and a real price basis — nothing is sold as delivered unless it is.
 */
export const aiServices = [
  {
    slug: 'assistant',
    name: 'Assistant IA administratif',
    price: 'dès 70 €/mois',
    status: 'audit' as const,
    body: 'Un assistant qui prépare vos devis, relance les clients qui n’ont pas répondu et trie vos e-mails. Vous validez, il exécute.',
    examples: ['Brouillons de devis à partir d’une note vocale', 'Relances automatiques des devis en attente', 'Tri et résumé des e-mails entrants'],
  },
  {
    slug: 'chatbot',
    name: 'Assistant sur votre site',
    price: 'sur devis',
    status: 'audit' as const,
    body: 'Il répond aux questions des visiteurs à toute heure, qualifie la demande et vous la transmet prête à traiter.',
    examples: ['Réponses à partir de vos vrais tarifs et services', 'Qualification : besoin, délai, budget, photos', 'Transmission par e-mail ou dans votre CRM'],
  },
  {
    slug: 'automatisations',
    name: 'Automatisations métier',
    price: 'sur devis',
    status: 'audit' as const,
    body: 'Les tâches répétitives entre vos outils : formulaires, agenda, facturation, tableaux. Branchées une fois, elles tournent seules.',
    examples: ['Demande du site → fiche client → rappel agenda', 'Facture générée à la fin du chantier', 'Avis Google demandé après la prestation'],
  },
  {
    slug: 'appels-manques',
    name: 'Relance des appels manqués',
    price: 'bientôt',
    status: 'pilot' as const,
    body: 'Un SMS part quand vous ne pouvez pas décrocher, et la demande est qualifiée avant votre rappel.',
    examples: ['SMS automatique après un appel manqué', 'Questions de qualification par SMS', 'Résumé envoyé avant votre rappel'],
  },
];

export const ads = {
  name: 'Campagnes Google Ads',
  price: 'sur devis',
  body: 'Pour aller chercher les chantiers et les clients qui comptent, là où ils cherchent : sur Google, dans votre zone. Ciblage, annonces, pages d’atterrissage et suivi des demandes.',
} as const;

/**
 * Projects POLIVIA has actually delivered, each live on the client's own
 * domain. `shot` is a capture of the delivered site.
 */
export type Project = {
  slug: string;
  name: string;
  sector: string;
  place: string;
  objective: string;
  body: string;
  shot: string | null;
  liveUrl: string | null;
};

export const projects: Project[] = [
  {
    slug: 'editions-du-mecene',
    name: 'Éditions du Mécène',
    sector: 'Édition, luxe B2B',
    place: 'Paris',
    objective: 'Image de marque d’exception',
    body: 'Un écrin numérique à la hauteur d’un éditeur haut de gamme : catalogue, offres entreprises et campagnes.',
    shot: '/realisations/editions-du-mecene.webp',
    liveUrl: 'https://www.les-editions-du-mecene.com',
  },
  {
    slug: 'la-belle-intendance',
    name: 'La Belle Intendance',
    sector: 'Ménage et intendance de maison',
    place: 'Joigny (89)',
    objective: 'Présence premium et prise de contact',
    body: 'Un site à l’image du service : haut de gamme, rassurant, orienté demande de prestation.',
    shot: '/realisations/la-belle-intendance.webp',
    liveUrl: 'https://la-belle-intendance.fr',
  },
  {
    slug: 'lds-renov',
    name: 'LDS Rénov',
    sector: 'Rénovation et bâtiment',
    place: 'Antibes, Cannes (06)',
    objective: 'Vitrine et captation de chantiers',
    body: 'Mise en avant des réalisations, parcours pensé pour les demandes de devis, campagnes Google Ads.',
    shot: '/realisations/lds-renov.webp',
    liveUrl: 'https://www.lds-renov.fr',
  },
  {
    slug: 'du-sol-au-toit',
    name: 'Du Sol au Toit',
    sector: 'Maçonnerie, couverture, rénovation',
    place: 'Cannes et Côte d’Azur (06)',
    objective: 'Référencement local tous corps d’état',
    body: 'Un site pensé pour le référencement local : chaque métier et chaque commune de la Côte d’Azur a sa page.',
    shot: '/realisations/du-sol-au-toit.webp',
    liveUrl: 'https://www.du-sol-au-toit.fr',
  },
  {
    slug: 'benelec',
    name: 'BenElec',
    sector: 'Électricité générale',
    place: 'Saint-Aubin-sur-Yonne (89)',
    objective: 'Être trouvé pour chaque type d’intervention',
    body: 'Une page par métier — installation, rénovation, mise aux normes, dépannage, bornes de recharge — pour capter chaque recherche.',
    shot: '/realisations/benelec.webp',
    liveUrl: 'https://www.benelec89.fr',
  },
  {
    slug: 'auto-charge-89',
    name: 'Auto Charge 89',
    sector: 'Bornes de recharge IRVE',
    place: 'Brienon-sur-Armançon (89)',
    objective: 'Devis de bornes en ligne',
    body: 'Un site rapide et précis sur un métier technique, optimisé pour Google et pour les moteurs de réponse IA.',
    shot: '/realisations/auto-charge-89.webp',
    liveUrl: 'https://www.auto-charge-89.fr',
  },
  {
    slug: 'vs-agri',
    name: 'SAS Vouette Services Agricoles',
    sector: 'Services agricoles',
    place: 'Saint-Loup-d’Ordon (89)',
    objective: 'Crédibilité et clarté de l’offre',
    body: 'Un site clair qui structure l’activité et met en confiance agriculteurs et partenaires.',
    shot: '/realisations/vs-agri.webp',
    liveUrl: 'https://www.sas-vouette-services-agricoles.fr',
  },
  {
    slug: 'institut-de-charlene',
    name: 'L’Institut de Charlène',
    sector: 'Institut de beauté',
    place: 'Saint-Julien-du-Sault (89)',
    objective: 'Réservation et mise en valeur des soins',
    body: 'Une vitrine élégante qui valorise les soins et facilite la prise de rendez-vous.',
    shot: '/realisations/institut-de-charlene.webp',
    liveUrl: 'https://www.xn--l-institut-de-charlne-64b.fr',
  },
  {
    slug: 'saint-julien-taxi',
    name: 'Saint-Julien Taxi',
    sector: 'Taxi conventionné',
    place: 'Saint-Julien-du-Sault (89)',
    objective: 'Réservation locale simplifiée',
    body: 'Un site direct, mobile d’abord, pensé pour l’appel et la réservation immédiate.',
    shot: '/realisations/saint-julien-taxi.webp',
    liveUrl: 'https://www.saint-julien-taxi.fr',
  },
  {
    slug: 'renaissance-formation',
    name: 'Renaissance Formation',
    sector: 'Organisme de formation',
    place: 'Piffonds (89)',
    objective: 'Plateforme complète : site, CRM, formation en ligne',
    body: 'Au-delà du site : une plateforme qui gère les inscriptions, le suivi des stagiaires et les parcours en ligne.',
    shot: null,
    liveUrl: 'https://www.renaissance-formation.fr',
  },
];

export const method = [
  {
    name: 'On se rencontre',
    body: 'Sur place ou en visio. On regarde votre métier, votre zone, vos concurrents — et ce que vous cherchez vraiment à obtenir.',
    note: 'Sans engagement',
  },
  {
    name: 'On conçoit',
    body: 'Vous voyez la maquette avant la première ligne de code. On ajuste jusqu’à ce que ce soit juste.',
    note: null,
  },
  {
    name: 'On met en ligne',
    body: 'Site livré, référencement local en place, formulaires testés. Vous êtes trouvable et joignable.',
    note: null,
  },
  {
    name: 'On suit',
    body: 'On mesure les demandes entrantes et on corrige ce qui freine. Mois après mois.',
    note: 'Interventions à la demande ou maintenance mensuelle',
  },
] as const;

/** AI capabilities. `status` is enforced in the UI — nothing ships as 'live' without proof. */
export const ai = [
  {
    name: 'Audit d’automatisation',
    status: 'live' as const,
    body: 'Le relevé de ce qui vous coûte du temps et de ce qui peut être automatisé sans casser votre façon de travailler.',
  },
  {
    name: 'Relance des appels manqués',
    status: 'pilot' as const,
    body: 'Un SMS part quand vous ne pouvez pas décrocher, et la demande est qualifiée avant votre rappel. En test chez nous, pas encore livré en clientèle.',
  },
  {
    name: 'Assistant IA et automatisations',
    status: 'audit' as const,
    body: 'Devis, relances, tri des e-mails, prise de rendez-vous. Chiffrés après l’audit, installés dans vos outils.',
  },
];

export const commitments = [
  { k: 'Réponse', v: '24 h', body: 'À chaque demande, ouvrée ou non.' },
  { k: 'Sur-mesure', v: '100 %', body: 'Aucun thème acheté puis revendu.' },
  { k: 'Terrain', v: '89 · 06', body: 'On se déplace. Vous avez un interlocuteur, pas un ticket.' },
  { k: 'Propriété', v: 'Vous', body: 'Acheté une fois, le site et le domaine sont à votre nom.' },
];

/**
 * The relationship stance. POLIVIA is one person, and the site says so rather
 * than implying an agency floor that does not exist.
 *
 * `portrait` and `story` stay null until Geoffrey supplies a real photograph
 * and his own words: a fabricated founder biography is the one thing on this
 * page that would undo everything the section is trying to establish.
 */
export const founder = {
  name: 'Geoffrey Nozza',
  role: 'Fondateur de POLIVIA',
  /** Awaiting a real photograph. Until then the card is typographic. */
  portrait: null as string | null,
  story: [
    'J’ai commencé frigoriste. Un métier où l’on est jugé sur une chose : est-ce que ça marche quand le client rouvre la porte.',
    'Je suis ensuite passé à la vente, puis j’ai vendu des sites internet pour de grands groupes. J’ai vu de près ce qui s’y passe : un commercial qui promet, un client qui signe, et une production lointaine qui livre autre chose. Le client devient un numéro de dossier le jour de la signature.',
    'POLIVIA est née de ce refus. La personne qui vous écoute est celle qui construit, et celle qui répond encore six mois plus tard. L’exigence commerciale et l’exigence technique ne devraient jamais être deux services différents.',
  ] as string[],
} as const;

export const pact = {
  headline: 'Vous donnez tout pour votre entreprise. Nous en faisons autant pour votre projet.',
  closing:
    'Nous ne vous demandons pas d’être expert du digital — c’est notre métier. Nous vous demandons d’être engagé dans le vôtre.',
  stances: [
    {
      head: 'Vous ne devenez pas un numéro de dossier',
      body: 'Pas de commercial qui signe puis disparaît, pas de service de production lointain. La personne qui comprend votre métier au premier rendez-vous est celle qui construit votre site et qui décroche quand vous appelez six mois plus tard.',
    },
    {
      head: 'La qualité avant le volume',
      body: 'Nous limitons volontairement le nombre de projets menés en parallèle. Accumuler les contrats se paie toujours sur le travail livré, et ce n’est pas le métier que nous voulons faire.',
    },
    {
      head: 'Rien de piégeux',
      body: 'Quand vous achetez votre site, le code, le nom de domaine et le contenu sont à vous. Pas de thème acheté puis revendu, pas de reconduction cachée, pas de loyer obligatoire.',
    },
    {
      head: 'Une exigence réciproque',
      body: 'Nous ne promettons pas le même résultat à toutes les entreprises : cela dépend de votre marché, de vos moyens et de vos ambitions. Nous nous engageons à chercher sérieusement, à mesurer, et à corriger. Une acquisition qui marche se construit à deux.',
    },
  ],
} as const;
