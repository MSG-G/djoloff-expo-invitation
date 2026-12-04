export interface Product {
  id: string;
  name: string;
  category: string;
  images: Array<string>;
  description: string;
  details?: string;
  price?: number;
  featured?: boolean;
  contact?: string;
  exhibitorId?: string;
}

export interface Exhibitor {
  id: string;
  name: string;
  category: string;
  description: string;
  image?: string;
  contact?: string;
}

interface Activity {
  title: string;
  day: string;
  time: string;
  description: string;
}
interface EventConfig {
  name: string;
  organizer: string;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  timezone: string;
  venue: string;
  address: string;
  city: string;
  access: string;
  mapsUrl: string;
  googleFormEmbedUrl: string;
  googleFormPublicUrl: string;
  publicUrl: string;
  contact: string;
  emergencyPhone: string;
  logo: string;
  shareImage: string;
  program: Array<Activity>;
  faq: Array<{ question: string; answer: string }>;
  socialLinks: Array<{ label: "TikTok" | "Instagram" | "Facebook"; url: string }>;
}

// Renseignez uniquement les informations officielles. Dates : AAAA-MM-JJ ; heures : HH:mm.
// Les champs vides masquent les liens et affichent les états « À annoncer ».
const publicSiteUrl = (import.meta.env["VITE_PUBLIC_SITE_URL"] ?? "").replace(/\/+$/u, "");

export const eventConfig: EventConfig = {
  name: "Djoloff Expo",
  organizer: "Djoloff Relax",
  startDate: "2026-12-16",
  endDate: "2026-12-19",
  startTime: "",
  endTime: "",
  timezone: "Africa/Dakar",
  venue: "Chambre de Commerce, d’Industrie et d’Agriculture de Dakar",
  address: "1, place de l’Indépendance",
  city: "Dakar",
  access: "",
  mapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Chambre+de+Commerce%2C+1+place+de+l%27Ind%C3%A9pendance%2C+Dakar",
  // Google Forms → Envoyer → icône <> : copier l’URL src du code d’intégration.
  googleFormEmbedUrl: "",
  // Google Forms → Envoyer → icône lien : copier le lien accessible aux invités.
  googleFormPublicUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSdwnuYHzswqgbvEDdznMdCDEnRu2Moo-o8c2u0GxF3vbUNcTg/viewform?usp=publish-editor",
  publicUrl: publicSiteUrl === "" ? "" : publicSiteUrl + "/",
  contact: "tel:+221775797911",
  emergencyPhone: "77 672 91 82",
  logo: "/brand/djoloff-expo.webp",
  shareImage: publicSiteUrl === "" ? "" : publicSiteUrl + "/brand/djoloff-expo-partage.jpg",
  program: [
    {
      title: "Cérémonie d’ouverture et cocktail",
      day: "Mercredi 16 décembre",
      time: "16 h",
      description: "La cérémonie lance la deuxième édition de Djoloff Expo. Un cocktail suivra.",
    },
    {
      title: "Exposition et rencontres",
      day: "Du jeudi 17 au samedi 19 décembre",
      time: "9 h – 20 h",
      description:
        "Découvrez le mobilier et les créations Djoloff Relax, puis rencontrez les exposants et explorez leurs sélections.",
    },
  ],
  faq: [],
  socialLinks: [
    {
      label: "TikTok",
      url: "https://www.tiktok.com/@djoloffrelaxameublement?_r=1&_t=ZS-9Bx5iBWI7Dl",
    },
    {
      label: "Instagram",
      url: "https://www.instagram.com/dioloffrelaxameublement?lqvp=emlzZ2owajc5NGJq&utm_source=qr",
    },
    { label: "Facebook", url: "https://www.facebook.com/share/1B76HGoshD/?mibextid=wwXIfr" },
  ],
};

// Les listes officielles sont volontairement vides, en attente de l’organisation.
export const officialProducts: Array<Product> = [
  {
    id: "salons",
    name: "Salons",
    category: "Mobilier de salon",
    images: [
      "/brand/salons-1.webp",
      "/brand/salons-2.webp",
      "/brand/salons-3.webp",
      "/brand/salons-4.webp",
      "/brand/salons-5.webp",
      "/brand/salons-6.webp",
      "/brand/salons-7.webp",
      "/brand/salons-8.webp",
    ],
    description: "Ensembles de salon aux lignes classiques, contemporaines ou arrondies.",
  },
  {
    id: "canapes",
    name: "Canapés",
    category: "Mobilier de salon",
    images: ["/brand/canapes-1.webp", "/brand/canapes-2.webp"],
    description: "Canapé incurvé anthracite et canapé classique capitonné.",
  },
  {
    id: "fauteuils",
    name: "Fauteuils et chaises",
    category: "Assises",
    images: ["/brand/fauteuils-1.webp", "/brand/fauteuils-2.webp"],
    description: "Fauteuils patchwork et chaise en bois à assise claire.",
  },
  {
    id: "tables-basses",
    name: "Tables basses",
    category: "Tables",
    images: [
      "/brand/tables-basses-1.webp",
      "/brand/tables-basses-2.webp",
      "/brand/tables-basses-3.webp",
    ],
    description:
      "Trois styles de tables basses, entre verre, surfaces en bois et rangement intégré.",
  },
  {
    id: "tables-repas",
    name: "Tables et ensembles repas",
    category: "Tables",
    images: [
      "/brand/tables-repas-1.webp",
      "/brand/tables-repas-2.webp",
      "/brand/tables-repas-3.webp",
    ],
    description: "Tables en bois ou blanches, présentées avec leurs chaises assorties.",
  },
  {
    id: "consoles",
    name: "Consoles et rangements",
    category: "Mobilier",
    images: ["/brand/consoles-1.webp", "/brand/consoles-2.webp"],
    description: "Console et miroir carré, buffet bicolore et miroir rond.",
  },
  {
    id: "bancs",
    name: "Bancs et banquettes",
    category: "Assises",
    images: ["/brand/bancs-1.webp", "/brand/bancs-2.webp", "/brand/bancs-3.webp"],
    description: "Trois banquettes aux formes et aux finitions différentes.",
  },
  {
    id: "chambres",
    name: "Ensembles de chambre",
    category: "Chambre",
    images: ["/brand/chambres-1.webp", "/brand/chambres-2.webp", "/brand/chambres-3.webp"],
    description: "Compositions de chambre avec lit, rangements et meubles assortis.",
  },
  {
    id: "coussins",
    name: "Coussins décoratifs",
    category: "Textile",
    images: ["/brand/coussins-1.webp", "/brand/coussins-2.webp", "/brand/coussins-3.webp"],
    description: "Coussins aux motifs géométriques, unis ou fleuris.",
  },
  {
    id: "oreillers",
    name: "Oreillers",
    category: "Literie",
    images: [
      "/brand/oreillers-1.webp",
      "/brand/oreillers-2.webp",
      "/brand/oreillers-3.webp",
      "/brand/oreillers-4.webp",
    ],
    description: "Une sélection d’oreillers, dont le modèle Noyflex.",
  },
  {
    id: "bureaux",
    name: "Bureaux",
    category: "Mobilier de bureau",
    images: [
      "/brand/bureaux-1.webp",
      "/brand/bureaux-2.webp",
      "/brand/bureaux-3.webp",
      "/brand/bureaux-4.webp",
    ],
    description: "Bureaux avec rangements et postes de travail partagés.",
  },
  {
    id: "portes",
    name: "Portes intérieures",
    category: "Menuiserie",
    images: ["/brand/portes-1.webp", "/brand/portes-2.webp"],
    description: "Deux portes aux finitions et aux motifs distincts.",
  },
  {
    id: "tioumiz-colonnes",
    exhibitorId: "tioumiz",
    name: "Colonnes lumineuses",
    category: "Luminaires",
    description: "Des luminaires sur pied habillés de textiles aux motifs variés.",
    images: ["/exposants/tioumiz-colonnes-1.webp"],
  },
  {
    id: "tioumiz-lampadaires",
    exhibitorId: "tioumiz",
    name: "Lampadaires",
    category: "Luminaires",
    description: "Des lampadaires avec abat-jour textiles et ornements en bois.",
    images: [
      "/exposants/tioumiz-lampadaires-1.webp",
      "/exposants/tioumiz-lampadaires-2.webp",
      "/exposants/tioumiz-lampadaires-3.webp",
      "/exposants/tioumiz-lampadaires-4.webp",
    ],
  },
  {
    id: "tioumiz-lampe",
    exhibitorId: "tioumiz",
    name: "Lampe à poser",
    category: "Luminaires",
    description: "Un abat-jour à motifs et un pied composé de pièces de bois superposées.",
    images: ["/exposants/tioumiz-lampe-1.webp"],
  },
  {
    id: "bouchra-unique-safar",
    exhibitorId: "bouchra-unique",
    name: "Encensoir Safar",
    category: "Encensoirs",
    description: "Un encensoir présenté en jaune et en bleu, avec couvercle doré.",
    images: ["/exposants/bouchra-unique-safar-1.webp", "/exposants/bouchra-unique-safar-2.webp"],
  },
  {
    id: "bouchra-unique-noura",
    exhibitorId: "bouchra-unique",
    name: "Encensoir Noura",
    category: "Encensoirs",
    description: "Un encensoir brun ajouré, posé sur une coupelle dorée.",
    images: ["/exposants/bouchra-unique-noura-1.webp"],
  },
  {
    id: "bouchra-unique-duo-coupe",
    exhibitorId: "bouchra-unique",
    name: "Encensoir Duo Coupe",
    category: "Encensoirs",
    description: "Deux coupes brunes de tailles différentes avec intérieur doré.",
    images: ["/exposants/bouchra-unique-duo-coupe-1.webp"],
  },
  {
    id: "bouchra-unique-sakina",
    exhibitorId: "bouchra-unique",
    name: "Encensoir Sakina",
    category: "Encensoirs",
    description: "Un encensoir rond aux tons boisés, posé sur un support doré.",
    images: ["/exposants/bouchra-unique-sakina-1.webp"],
  },
  {
    id: "bouchra-unique-kenza",
    exhibitorId: "bouchra-unique",
    name: "Encensoir Kenza Coupe",
    category: "Encensoirs",
    description: "Une coupe noire aux lignes angulaires, sur un support ajouré.",
    images: ["/exposants/bouchra-unique-kenza-1.webp"],
  },
  {
    id: "bouchra-unique-rondelle",
    exhibitorId: "bouchra-unique",
    name: "Encensoir Rondelle XXL",
    category: "Encensoirs",
    description: "Une pièce noire arrondie, rehaussée de détails dorés.",
    images: ["/exposants/bouchra-unique-rondelle-1.webp"],
  },
  {
    id: "bouchra-unique-duo-abeilles",
    exhibitorId: "bouchra-unique",
    name: "Encensoir Duo Abeilles",
    category: "Encensoirs",
    description: "Deux encensoirs assortis, présentés en finition bois et en noir.",
    images: [
      "/exposants/bouchra-unique-duo-abeilles-1.webp",
      "/exposants/bouchra-unique-duo-abeilles-2.webp",
    ],
  },
];
export const officialExhibitors: Array<Exhibitor> = [
  {
    id: "tioumiz",
    name: "Tioumiz",
    category: "Luminaires",
    description:
      "Claude d’Almeida présente ses meubles lumière : lampes à poser, lampadaires et créations aux abat-jour textiles.",
    image: "/exposants/tioumiz-logo.webp",
  },
  {
    id: "bouchra-unique",
    name: "Bouchra Unique Interior",
    category: "Décoration et poterie",
    description:
      "Une sélection d’encensoirs aux formes variées, entre coupes, duos et pièces aux finitions dorées.",
    image: "/exposants/bouchra-logo.webp",
  },
];
