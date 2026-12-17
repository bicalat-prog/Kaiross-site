/**
 * Services KAIROSS. Chaque service dispose d'une page dédiée sous /services/<slug>,
 * sauf « Design UI/UX », transversal, présenté sur la page Services.
 */

export type ServiceSlug = "sites-vitrines" | "e-commerce" | "refonte" | "referencement" | "maintenance";

export type Service = {
  slug: ServiceSlug;
  index: string;
  name: string;
  /** Titre court pour l’accueil */
  short: string;
  /** Bénéfice client, une phrase */
  benefit: string;
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroLead: string;
  forWhom: string[];
  outcomes: { title: string; text: string }[];
  deliverables: string[];
  relatedOffer?: "essential" | "business" | "premium";
  faq: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "sites-vitrines",
    index: "01",
    name: "Création de sites vitrines",
    short: "Sites vitrines",
    benefit: "Une présence en ligne qui inspire confiance dès la première seconde et donne envie de vous contacter.",
    metaTitle: "Création de site vitrine sur mesure",
    metaDescription:
      "Création de sites vitrines sur mesure pour artisans, commerçants, indépendants et PME : design personnalisé, rapide, optimisé pour mobile et pour Google.",
    heroTitle: "Un site vitrine qui travaille pour vous, même quand vous êtes sur le terrain.",
    heroLead:
      "Vos futurs clients vous cherchent en ligne avant de vous appeler. Nous concevons un site qui présente clairement votre savoir-faire, rassure et transforme la visite en prise de contact.",
    forWhom: ["Artisans et entreprises du bâtiment", "Commerçants et restaurants", "Professions indépendantes", "PME et instituts de beauté"],
    outcomes: [
      { title: "Être pris au sérieux", text: "Une image soignée, cohérente avec la qualité de votre travail, qui vous démarque des concurrents restés sur un site daté." },
      { title: "Être trouvé localement", text: "Une structure pensée pour le référencement : pages claires, contenus utiles, informations pratiques faciles à lire pour Google." },
      { title: "Être contacté plus facilement", text: "Des appels à l’action visibles à chaque étape et un formulaire simple, sur ordinateur comme sur smartphone." },
    ],
    deliverables: [
      "Design sur mesure, sans modèle générique",
      "Version mobile soignée autant que la version ordinateur",
      "Formulaire de contact relié à votre messagerie",
      "Référencement technique de base",
      "Pages légales préparées",
      "Mise en ligne et prise en main",
    ],
    relatedOffer: "business",
    faq: [
      { q: "Combien de pages faut-il pour un site vitrine ?", a: "Cela dépend de votre activité. Une page unique suffit parfois pour démarrer ; un site de quelques pages permet de détailler vos prestations et d’être mieux référencé sur chacune d’elles. Nous vous conseillons lors de l’échange de découverte." },
      { q: "Dois-je fournir les textes et les photos ?", a: "Vous connaissez votre métier mieux que personne : nous partons de vos informations et vous aidons à structurer et formuler les contenus. Les photos peuvent être les vôtres ou issues de banques d’images sous licence." },
    ],
  },
  {
    slug: "e-commerce",
    index: "02",
    name: "Création de boutiques e-commerce",
    short: "E-commerce",
    benefit: "Une boutique claire et rassurante, pensée pour que l’achat soit simple, du premier clic au paiement.",
    metaTitle: "Création de boutique e-commerce",
    metaDescription:
      "Création de boutiques en ligne sur mesure : parcours d’achat fluide, fiches produits soignées, paiement sécurisé et gestion simple de votre catalogue.",
    heroTitle: "Une boutique en ligne qui donne envie d’acheter, et de revenir.",
    heroLead:
      "Vendre en ligne demande plus qu’un catalogue. Nous construisons une expérience d’achat lisible, rapide et rassurante, adaptée à vos produits et à votre façon de travailler.",
    forWhom: ["Marques et créateurs", "Commerçants qui veulent vendre en ligne", "Producteurs et artisans", "Entreprises qui modernisent leur boutique"],
    outcomes: [
      { title: "Un parcours d’achat sans friction", text: "Navigation claire, recherche, panier et commande pensés pour réduire les abandons, en particulier sur mobile." },
      { title: "Des produits mis en valeur", text: "Fiches produits structurées, visuels soignés et informations qui répondent aux questions avant qu’elles ne bloquent l’achat." },
      { title: "Une gestion autonome", text: "Vous ajoutez vos produits, suivez vos commandes et gérez vos stocks sans dépendre de nous au quotidien." },
    ],
    deliverables: [
      "Choix de la solution adaptée à votre catalogue",
      "Design de boutique sur mesure",
      "Paiement en ligne sécurisé via un prestataire reconnu",
      "Pages produits optimisées pour le référencement",
      "Conditions générales de vente à faire valider",
      "Formation à la gestion de la boutique",
    ],
    relatedOffer: "premium",
    faq: [
      { q: "Quelle solution e-commerce utilisez-vous ?", a: "Aucune n’est imposée. Selon la taille de votre catalogue, votre budget et votre autonomie souhaitée, nous recommandons une plateforme éprouvée ou une solution sur mesure, en vous expliquant les coûts récurrents de chacune." },
      { q: "Les frais de paiement sont-ils inclus ?", a: "Les prestataires de paiement prélèvent leurs propres commissions, indépendamment de notre prestation. Nous les détaillons avant de démarrer pour que vous connaissiez le coût réel de votre boutique." },
    ],
  },
  {
    slug: "refonte",
    index: "03",
    name: "Refonte de sites internet",
    short: "Refonte digitale",
    benefit: "Votre site actuel, repensé pour être moderne, rapide et enfin à la hauteur de votre entreprise.",
    metaTitle: "Refonte de site internet",
    metaDescription:
      "Refonte de site internet : design modernisé, performances, adaptation mobile et préservation de votre référencement existant.",
    heroTitle: "Votre entreprise a évolué. Votre site doit suivre.",
    heroLead:
      "Un site lent, daté ou difficile à consulter sur mobile coûte des clients sans qu’on s’en aperçoive. Nous repartons de l’existant pour garder ce qui fonctionne et reconstruire le reste.",
    forWhom: ["Entreprises au site vieillissant", "Sites lents ou mal adaptés au mobile", "Activités qui ont changé de positionnement", "Sites difficiles à mettre à jour"],
    outcomes: [
      { title: "Une image actualisée", text: "Un design contemporain qui reflète votre niveau de qualité actuel et votre positionnement." },
      { title: "Un référencement préservé", text: "Audit de l’existant, redirections des anciennes adresses et reprise des contenus qui performent pour ne pas repartir de zéro." },
      { title: "Un site plus rapide", text: "Une base technique moderne, plus légère, qui améliore l’expérience des visiteurs et les signaux envoyés à Google." },
    ],
    deliverables: [
      "Audit de votre site actuel",
      "Plan de redirections des anciennes pages",
      "Nouveau design et nouvelle structure",
      "Reprise et amélioration des contenus",
      "Mesure des performances avant / après",
      "Mise en ligne sans interruption de service",
    ],
    relatedOffer: "business",
    faq: [
      { q: "Vais-je perdre mon référencement ?", a: "Une refonte mal préparée peut faire baisser la visibilité. C’est pourquoi nous inventorions vos pages existantes et mettons en place des redirections avant la mise en ligne. Aucun moteur de recherche ne permet de garantir un classement, mais ces précautions limitent fortement les risques." },
      { q: "Peut-on garder mon nom de domaine ?", a: "Oui. Le nom de domaine vous appartient et nous le conservons ; seule la technologie du site change." },
    ],
  },
  {
    slug: "referencement",
    index: "04",
    name: "Référencement naturel",
    short: "Référencement naturel",
    benefit: "Être visible quand vos clients vous cherchent, avec des fondations techniques solides et des contenus utiles.",
    metaTitle: "Référencement naturel (SEO)",
    metaDescription:
      "Référencement naturel : audit technique, optimisation des contenus, référencement local et suivi. Des actions concrètes, sans promesse de classement impossible à tenir.",
    heroTitle: "Être trouvé au bon moment, par les bonnes personnes.",
    heroLead:
      "Le référencement naturel n’est pas une astuce, c’est une méthode : un site techniquement irréprochable, des contenus qui répondent aux vraies questions de vos clients et une présence locale cohérente.",
    forWhom: ["Entreprises locales", "Sites existants peu visibles", "Nouveaux sites à lancer correctement", "Boutiques en ligne"],
    outcomes: [
      { title: "Des fondations techniques saines", text: "Vitesse, structure, balisage, indexation : nous corrigeons ce qui empêche Google de comprendre et de valoriser votre site." },
      { title: "Des contenus qui répondent", text: "Des pages construites autour des recherches réelles de vos clients, rédigées pour être utiles avant d’être optimisées." },
      { title: "Une visibilité locale", text: "Cohérence de vos informations, fiche d’établissement et pages locales pour apparaître près de chez vos clients." },
    ],
    deliverables: [
      "Audit technique et sémantique",
      "Plan d’actions priorisé",
      "Optimisation des pages existantes",
      "Recommandations de contenus",
      "Conseils pour votre fiche d’établissement",
      "Suivi de l’évolution de la visibilité",
    ],
    faq: [
      { q: "Pouvez-vous garantir la première position sur Google ?", a: "Non, et personne ne le peut honnêtement : le classement dépend des algorithmes de Google et de la concurrence. Nous nous engageons sur la qualité et la transparence des actions menées, et nous mesurons leurs effets." },
      { q: "En combien de temps voit-on des résultats ?", a: "Le référencement naturel est un travail de fond. Les corrections techniques peuvent produire des effets en quelques semaines, les contenus demandent généralement plusieurs mois. Nous vous montrons l’évolution de façon régulière." },
    ],
  },
  {
    slug: "maintenance",
    index: "05",
    name: "Maintenance et accompagnement",
    short: "Maintenance",
    benefit: "Un site toujours à jour, sauvegardé et surveillé, et un interlocuteur qui connaît votre projet.",
    metaTitle: "Maintenance et accompagnement de site internet",
    metaDescription:
      "Maintenance de site internet : mises à jour de sécurité, sauvegardes, surveillance, modifications de contenu et évolutions, avec un interlocuteur qui connaît votre site.",
    heroTitle: "Votre site reste rapide, sûr et à jour. Vous restez concentré sur votre métier.",
    heroLead:
      "Un site internet n’est pas figé : technologies, sécurité et besoins évoluent. Nos abonnements vous évitent les mauvaises surprises et vous permettent de faire évoluer votre site sans repartir de zéro.",
    forWhom: ["Clients KAIROSS après la mise en ligne", "Entreprises sans ressource technique", "Sites existants à fiabiliser", "Activités qui publient régulièrement"],
    outcomes: [
      { title: "Moins de risques", text: "Mises à jour de sécurité et sauvegardes régulières pour éviter les pannes et les piratages." },
      { title: "Un site qui évolue", text: "Modifications de contenus, nouvelles pages ou optimisations : votre site suit votre activité." },
      { title: "Un interlocuteur unique", text: "Vous échangez avec une équipe qui connaît votre projet, sans avoir à tout réexpliquer." },
    ],
    deliverables: [
      "Mises à jour techniques et de sécurité",
      "Sauvegardes",
      "Surveillance de disponibilité",
      "Modifications de contenu selon la formule",
      "Suivi des performances",
      "Conseil et évolutions",
    ],
    faq: [
      { q: "La maintenance est-elle obligatoire ?", a: "Non. Vous restez libre de gérer votre site vous-même ou avec le prestataire de votre choix. La maintenance est recommandée pour garantir la sécurité et la longévité du site." },
      { q: "Puis-je souscrire pour un site que vous n’avez pas créé ?", a: "C’est possible après un audit de l’existant, afin de vérifier que le site peut être maintenu dans de bonnes conditions." },
    ],
  },
];

/** Domaines d'expertise présentés sur l'accueil (inclut le design UI/UX, transversal). */
export const expertise = [
  { name: "Sites vitrines", href: "/services/sites-vitrines", benefit: services[0].benefit },
  { name: "E-commerce", href: "/services/e-commerce", benefit: services[1].benefit },
  { name: "Refonte digitale", href: "/services/refonte", benefit: services[2].benefit },
  {
    name: "Design UI/UX",
    href: "/services#design",
    benefit: "Des interfaces pensées pour vos visiteurs : on comprend tout de suite qui vous êtes, ce que vous proposez et comment vous contacter.",
  },
  { name: "Référencement naturel", href: "/services/referencement", benefit: services[3].benefit },
  { name: "Maintenance", href: "/services/maintenance", benefit: services[4].benefit },
] as const;

export function getService(slug: ServiceSlug): Service {
  const service = services.find((s) => s.slug === slug);
  if (!service) throw new Error(`Service inconnu : ${slug}`);
  return service;
}
