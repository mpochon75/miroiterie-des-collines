export const COMPANY = {
  name: "Miroiterie des Collines",
  manager: "Frédéric Pochon",
  tagline: "Artisan vitrier-miroitier sur mesure en Drôme des Collines",
  address: {
    street: "335, rue Pierre Charignon",
    postalCode: "26750",
    city: "Génissieux",
    region: "Drôme",
    country: "France",
    full: "335, rue Pierre Charignon, 26750 Génissieux",
  },
  phone: "04 75 47 91 13",
  phoneHref: "tel:+33475479113",
  email: "contact@miroiteriedescollines.fr",
  emailHref: "mailto:contact@miroiteriedescollines.fr",
  url: "https://miroiteriedescollines.fr",
  geo: {
    lat: 45.0803,
    lng: 5.0836,
  },
  mapsUrl: "https://goo.gl/maps/C2kCnb9atRPuwuUn8",
  facebookUrl: "https://www.facebook.com/Miroiterie-des-collines-112170306933539",
  areaServed: [
    "Génissieux",
    "Romans-sur-Isère",
    "Bourg-de-Péage",
    "Peyrins",
    "Mours-Saint-Eusèbe",
    "Saint-Paul-lès-Romans",
    "Valence",
    "Tain-l'Hermitage",
    "Tournon-sur-Rhône",
    "Drôme des Collines",
  ],
};

export interface ReviewItem {
  author: string;
  date: string;
  rating: number;
  text: string;
}

export const GOOGLE_REVIEWS: ReviewItem[] = [
  {
    author: "Fabrice Rousset",
    date: "7 février 2025",
    rating: 5,
    text: "Très bon service, je recommande.",
  },
  {
    author: "Idalia Oliveira",
    date: "28 octobre 2023",
    rating: 5,
    text: "Très professionnel et réactif.",
  },
  {
    author: "Logeagency",
    date: "6 mars 2023",
    rating: 5,
    text: "Fiable, efficace et arrangeant !",
  },
  {
    author: "Jean-Michel Perdrier",
    date: "6 octobre 2022",
    rating: 5,
    text: "Entreprise très sérieuse et réactive. Nous sommes très satisfaits du résultat final, de plus, personnel très aimable. Merci à vous.",
  },
  {
    author: "Antoine Mateo",
    date: "21 juin 2022",
    rating: 5,
    text: "Bravo à Miroiterie des Collines pour ses belles réalisations. Une équipe sympa et pro !",
  },
  {
    author: "Iza Huyghe",
    date: "26 mars 2022",
    rating: 5,
    text: "Entreprise très réactive... bon travail...",
  },
  {
    author: "Anaïs Rivoal",
    date: "9 octobre 2021",
    rating: 5,
    text: "Personne ne voulait le faire, ils ont relevé le défi ! Mes parois de douche sur mesure sont magnifiques, bravo pour le boulot !",
  },
  {
    author: "Benjamin Deloche",
    date: "31 janvier 2025",
    rating: 5,
    text: "Note maximale attribuée sur Google.",
  },
];

export interface PrestationInfo {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  summary: string;
  heroImage: string;
  catalogueCategory: string;
}

export const PRESTATIONS: PrestationInfo[] = [
  {
    slug: "verrieres",
    href: "/verrieres",
    title: "Verrières style atelier sur mesure",
    shortTitle: "Verrières",
    eyebrow: "Cloisons & lumière",
    summary:
      "Verrières intérieures à châssis noir, portes verrières et portes coulissantes suspendues. Vitrages clairs, dépolis ou texturés fabriqués dans notre atelier.",
    heroImage: "/images/catalogue/verrieres/verriere-01.jpg",
    catalogueCategory: "verrieres",
  },
  {
    slug: "parois-de-douche",
    href: "/parois-de-douche",
    title: "Parois et portes de douche sur mesure",
    shortTitle: "Parois de douche",
    eyebrow: "Salle de bains",
    summary:
      "Parois de douche à l’italienne toute hauteur, modèles verrière atelier ou verre trempé transparent bord à bord, parfaitement ajustés à votre carrelage.",
    heroImage: "/images/catalogue/parois-douche/paroi-01.jpg",
    catalogueCategory: "parois-douche",
  },
  {
    slug: "garde-corps",
    href: "/garde-corps",
    title: "Garde-corps en verre feuilleté",
    shortTitle: "Garde-corps",
    eyebrow: "Sécurité & transparence",
    summary:
      "Garde-corps de terrasse, piscine ou mezzanine en verre feuilleté de sécurité : pose sans cadre sur profilé au sol, sur potelets ou avec éclairage LED intégré.",
    heroImage: "/images/catalogue/garde-corps/garde-corps-01.jpg",
    catalogueCategory: "garde-corps",
  },
  {
    slug: "credences",
    href: "/credences",
    title: "Crédences de cuisine en verre laqué",
    shortTitle: "Crédences",
    eyebrow: "Cuisine & décoration",
    summary:
      "Verre laqué sur mesure résistant à la chaleur et facile d’entretien, avec découpes millimétrées pour vos prises électriques, hottes et interrupteurs.",
    heroImage: "/images/catalogue/credences/credence-01.jpg",
    catalogueCategory: "credences",
  },
  {
    slug: "dalles-de-sol",
    href: "/dalles-de-sol",
    title: "Dalles de sol en verre marchable",
    shortTitle: "Dalles de sol",
    eyebrow: "Architecture intérieure",
    summary:
      "Dalles de plancher en verre feuilleté haute résistance pour créer des puits de lumière ou des décors rétroéclairés par LED.",
    heroImage: "/images/catalogue/dalles-sol/dalle-01.jpg",
    catalogueCategory: "dalles-sol",
  },
  {
    slug: "depannage-vitrerie",
    href: "/depannage-vitrerie",
    title: "Dépannage vitrerie & remplacement de casse",
    shortTitle: "Dépannage & Miroirs",
    eyebrow: "Intervention rapide",
    summary:
      "Remplacement rapide de vitrages cassés (simple, double vitrage, vitrines), pose de grands formats avec engin de levage, miroirs et marches d’escalier en verre.",
    heroImage: "/images/catalogue/divers/divers-01.jpg",
    catalogueCategory: "divers",
  },
];
