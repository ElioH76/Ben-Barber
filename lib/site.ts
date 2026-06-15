/* ------------------------------------------------------------------
   Configuration du site — Ben Barber
   👉 Modifiez ces valeurs pour personnaliser le contenu (coordonnées,
   prestations, avis, lien de réservation...). Aucun autre fichier à
   toucher pour le contenu courant.
------------------------------------------------------------------ */

export const site = {
  name: "Ben Barber",
  tagline: "Des coupes propres. Une expérience simple. Un style qui dure.",
  description:
    "Ben Barber — barbier indépendant. Coupes nettes, dégradés précis et barbe sculptée dans un cadre moderne et minimaliste. Réservez votre rendez-vous en quelques secondes.",
  url: "https://benbarber.fr",

  // Coordonnées
  phone: "+33 6 12 34 56 78",
  phoneHref: "tel:+33612345678",
  email: "contact@benbarber.fr",
  instagram: "https://instagram.com/benbarber",
  instagramHandle: "@benbarber",

  address: {
    town: "Mannevillette",
    postalCode: "76290",
    full: "76290 Mannevillette",
  },

  // Lien de réservation — remplacez par votre URL Calendly ou Planity
  bookingUrl: "https://calendly.com/benbarber/rendez-vous",

  // Carte Google Maps (aucune clé API nécessaire)
  mapEmbed:
    "https://www.google.com/maps?q=Ben+Barber+76290+Mannevillette&output=embed",
  // Lien "Itinéraire" (ouvre Google Maps)
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Ben+Barber+76290+Mannevillette",
} as const;

export type NavLink = { href: string; label: string };

export const navLinks: NavLink[] = [
  { href: "#apropos", label: "À propos" },
  { href: "#prestations", label: "Prestations" },
  { href: "#galerie", label: "Galerie" },
  { href: "#avis", label: "Avis" },
  { href: "#contact", label: "Contact" },
];

export type Service = {
  name: string;
  description: string;
  duration: string;
  price: string;
  featured?: boolean;
};

export const services: Service[] = [
  {
    name: "Coupe classique",
    description: "Une coupe nette et intemporelle, adaptée à la forme de votre visage.",
    duration: "30 min",
    price: "20 €",
  },
  {
    name: "Dégradé",
    description: "Un fondu précis, du plus court au plus net, travaillé à la tondeuse et au ciseau.",
    duration: "40 min",
    price: "25 €",
  },
  {
    name: "Barbe",
    description: "Taille, contours et soin de la barbe pour un rendu structuré et soigné.",
    duration: "20 min",
    price: "15 €",
  },
  {
    name: "Coupe + barbe",
    description: "L'expérience complète : coupe sur-mesure et barbe parfaitement dessinée.",
    duration: "50 min",
    price: "35 €",
    featured: true,
  },
  {
    name: "Transformation complète",
    description: "Diagnostic, nouvelle coupe, barbe et finitions. Un changement de style maîtrisé.",
    duration: "1 h 15",
    price: "50 €",
  },
];

export type GalleryItem = { src: string; label: string; tag: string };

export const gallery: GalleryItem[] = [
  { src: "/images/gallery-1.jpg", label: "Dégradé net", tag: "Fade" },
  { src: "/images/gallery-2.jpg", label: "Contours précis", tag: "Détail" },
  { src: "/images/gallery-3.jpg", label: "Coupe ciseaux", tag: "Coupe" },
  { src: "/images/gallery-4.jpg", label: "Fondu bas", tag: "Fade" },
  { src: "/images/gallery-5.jpg", label: "Barbe sculptée", tag: "Barbe" },
  { src: "/images/gallery-6.jpg", label: "Finitions", tag: "Détail" },
];

export type Testimonial = { name: string; text: string };

export const testimonials: Testimonial[] = [
  {
    name: "Lucas M.",
    text: "Le meilleur dégradé que j'ai eu. Ben prend le temps de comprendre ce que tu veux et le rendu est impeccable à chaque fois.",
  },
  {
    name: "Yanis B.",
    text: "Accueil simple, ambiance posée et un vrai souci du détail. Je ne vais plus ailleurs.",
  },
  {
    name: "Théo R.",
    text: "Précision chirurgicale sur la barbe et les contours. On sent la passion du métier, je recommande à 100 %.",
  },
];

export type OpeningHour = { day: string; hours: string };

export const openingHours: OpeningHour[] = [
  { day: "Lundi", hours: "Fermé" },
  { day: "Mardi — Vendredi", hours: "10 h — 19 h" },
  { day: "Samedi", hours: "9 h — 18 h" },
  { day: "Dimanche", hours: "Sur rendez-vous" },
];
