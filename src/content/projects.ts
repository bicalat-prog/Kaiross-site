/**
 * Projets de DÉMONSTRATION. Ce sont des concepts créés par KAIROSS pour
 * illustrer son savoir-faire. Ils ne correspondent à aucun client réel et
 * doivent toujours être présentés avec le label « Concept ».
 * Les noms sont fictifs.
 */

export type ProjectVisualKind = "architecture" | "restaurant" | "automobile" | "beauty" | "craft" | "ecommerce";

export type Project = {
  slug: string;
  name: string;
  sector: string;
  kind: ProjectVisualKind;
  idea: string;
  intent: string;
  features: string[];
  palette: { bg: string; fg: string; accent: string };
};

export const projects: Project[] = [
  {
    slug: "atelier-sillon",
    name: "Atelier Sillon",
    sector: "Architecture",
    kind: "architecture",
    idea: "Un cabinet d’architecture dont le site se lit comme un plan : grille apparente, cotes, et projets révélés à la manière d’une coupe.",
    intent: "Laisser l’espace aux réalisations, exprimer la rigueur par la mise en page plutôt que par les mots.",
    features: ["Grille modulaire visible", "Galeries plein écran", "Fiches projets par programme"],
    palette: { bg: "#E9E6DF", fg: "#1A1A18", accent: "#B4472F" },
  },
  {
    slug: "maison-braise",
    name: "Maison Braise",
    sector: "Restauration",
    kind: "restaurant",
    idea: "Une table de cuisine au feu de bois. Le site fait sentir la chaleur : typographie généreuse, menu lisible en un coup d’œil, réservation en deux gestes.",
    intent: "Donner faim, puis faire réserver. Le menu et les horaires sont accessibles depuis n’importe quel écran.",
    features: ["Menu de saison éditable", "Réservation mise en avant", "Horaires et accès en un clic"],
    palette: { bg: "#1C0F0A", fg: "#F3E6D6", accent: "#E2602B" },
  },
  {
    slug: "garage-lumen",
    name: "Garage Lumen",
    sector: "Automobile",
    kind: "automobile",
    idea: "Un atelier de préparation et d’entretien haut de gamme. Lignes tendues, contrastes forts, fiches d’intervention présentées comme des fiches techniques.",
    intent: "Inspirer la précision mécanique et faciliter la prise de rendez-vous en atelier.",
    features: ["Catalogue de prestations", "Demande de rendez-vous", "Fiches techniques détaillées"],
    palette: { bg: "#0D0F12", fg: "#E7EAEE", accent: "#D6FF3F" },
  },
  {
    slug: "institut-aube",
    name: "Institut Aube",
    sector: "Beauté",
    kind: "beauty",
    idea: "Un institut de soins. Couleurs poudrées, rythme lent, rondeurs maîtrisées : chaque soin est présenté avec sa durée, ses bienfaits et son tarif.",
    intent: "Créer un sentiment d’apaisement avant même le premier rendez-vous.",
    features: ["Carte des soins claire", "Réservation en ligne", "Carte cadeau"],
    palette: { bg: "#F1E4DD", fg: "#3A2A27", accent: "#B86E5C" },
  },
  {
    slug: "menuiserie-fil",
    name: "Menuiserie Fil",
    sector: "Artisanat",
    kind: "craft",
    idea: "Un atelier de menuiserie sur mesure. Le fil du bois devient motif graphique ; les réalisations sont racontées étape par étape, de l’esquisse à la pose.",
    intent: "Valoriser le geste artisanal et rassurer sur la qualité avant une demande de devis.",
    features: ["Récits de chantier", "Demande de devis guidée", "Zone d’intervention"],
    palette: { bg: "#F4EEE3", fg: "#2B2118", accent: "#8A5A2B" },
  },
  {
    slug: "terre-et-gres",
    name: "Terre & Grès",
    sector: "E-commerce",
    kind: "ecommerce",
    idea: "Une boutique de céramique artisanale. Fiches produits sobres, photographies mises en scène, panier toujours accessible et paiement en quelques étapes.",
    intent: "Faire de chaque pièce un objet désirable tout en gardant un parcours d’achat très court.",
    features: ["Catalogue filtrable", "Panier persistant", "Paiement sécurisé"],
    palette: { bg: "#E5E1D8", fg: "#22201C", accent: "#4F6B5A" },
  },
];
