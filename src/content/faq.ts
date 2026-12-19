/**
 * Réponses aux principales objections commerciales.
 * Certaines réponses engagent l'entreprise (propriété, paiement, délais) :
 * elles sont à valider par le fondateur — voir docs/HANDOFF.md.
 * Les montants sont lus dans src/config/offers.ts : jamais de prix en dur ici.
 */
import { formatPrice, maintenancePlans, offers } from "@/config/offers";

const offerPrice = (id: (typeof offers)[number]["id"]) => formatPrice(offers.find((o) => o.id === id)!.priceFrom);

export const faq = [
  {
    id: "cost",
    q: "Combien coûte un site internet ?",
    a: `Nos offres démarrent à ${offerPrice("essential")} pour un site monopage, ${offerPrice("business")} pour un site jusqu’à sept pages et ${offerPrice("premium")} pour un projet sur mesure ou une boutique e-commerce. Le prix final dépend de vos besoins réels : vous recevez un devis détaillé et gratuit avant tout engagement.`,
  },
  {
    id: "timeline",
    q: "Quels sont les délais de réalisation ?",
    a: "Ils dépendent de l’ampleur du projet et de la disponibilité des contenus. Un site monopage se réalise plus rapidement qu’une boutique en ligne complète. Un calendrier précis vous est communiqué avec le devis, puis tenu à jour à chaque étape.",
  },
  {
    id: "ownership",
    q: "Est-ce que je serai propriétaire de mon site ?",
    a: "Votre nom de domaine et vos contenus vous appartiennent. Les conditions précises de cession des droits sur le site livré sont indiquées noir sur blanc dans le devis.",
  },
  {
    id: "editing",
    q: "Pourrai-je modifier mon contenu ?",
    a: "Oui, si vous le souhaitez. Selon le projet, nous mettons en place une solution qui vous permet de modifier vos textes et images en autonomie, et nous vous formons à son utilisation. Vous pouvez aussi nous confier ces modifications dans le cadre de la maintenance.",
  },
  {
    id: "maintenance",
    q: "Proposez-vous la maintenance ?",
    a: `Oui, avec trois formules mensuelles à partir de ${maintenancePlans.map((p) => formatPrice(p.monthlyFrom)).join(", ").replace(/, ([^,]*)$/, " et $1")} : mises à jour, sauvegardes, surveillance, modifications et évolutions selon la formule choisie. La maintenance reste facultative.`,
  },
  {
    id: "payment",
    q: "Comment fonctionne le paiement ?",
    a: "Les modalités de paiement (acompte, échéances, moyens acceptés) sont précisées dans chaque devis. Rien n’est facturé avant votre accord écrit.",
  },
  {
    id: "seo",
    q: "Mon site sera-t-il optimisé pour Google ?",
    a: "Chaque site est livré avec des fondations de référencement solides : structure, balisage, vitesse, adaptation mobile et métadonnées. Pour aller plus loin, nous proposons un accompagnement en référencement naturel. Aucun prestataire sérieux ne peut garantir une position, en revanche nous pouvons garantir la rigueur du travail.",
  },
  {
    id: "redesign",
    q: "Pouvez-vous refaire mon site actuel ?",
    a: "Oui. Nous partons de l’existant pour conserver ce qui fonctionne, en particulier votre référencement, et reconstruisons le reste avec un design et une technique modernes.",
  },
] as const;
