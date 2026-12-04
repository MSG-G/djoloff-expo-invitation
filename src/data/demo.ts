import ceramics from "@/assets/ceramics.jpg.asset.json";
import interior from "@/assets/interior.jpg.asset.json";
import candle from "@/assets/candle.jpg.asset.json";
import type { Exhibitor, Product } from "./event";

// Échantillons d’aperçu uniquement : jamais inclus dans les listes officielles.
export const demoProducts: Array<Product> = [
  {
    id: "demo-ceramique",
    name: "Céramiques artisanales",
    category: "Art de vivre",
    images: [ceramics.url],
    description: "Des formes singulières, des matières naturelles et le plaisir du fait main.",
    details:
      "Une sélection de pièces en céramique pour apporter une présence délicate à votre intérieur. Produit et photographie de démonstration, non représentatifs du catalogue officiel.",
    featured: true,
  },
  {
    id: "demo-interieur",
    name: "L’art d’un intérieur",
    category: "Décoration",
    images: [interior.url],
    description: "Une sélection d’objets qui invite à prendre le temps de se sentir chez soi.",
    details:
      "Un univers de décoration aux textures douces et aux lignes contemporaines. Cette ambiance illustre uniquement la prévisualisation ; la sélection officielle sera communiquée par Djoloff Relax.",
    featured: true,
  },
  {
    id: "demo-bougie",
    name: "Bougie d’ambiance",
    category: "Bien-être",
    images: [candle.url],
    description: "Un rituel tout simple pour transformer les petits moments du quotidien.",
    details:
      "Une touche de lumière pour les instants de détente. Photographie et produit de démonstration, à remplacer par les informations officielles.",
    featured: false,
  },
  {
    id: "demo-expo-ceramique",
    name: "Collection Terre",
    category: "Céramique",
    images: [ceramics.url],
    description: "Des pièces façonnées autour de la matière et du geste.",
    exhibitorId: "demo-teranga",
  },
  {
    id: "demo-expo-maison",
    name: "Sélection Maison",
    category: "Décoration",
    images: [interior.url],
    description: "Des objets choisis pour un quotidien plus doux.",
    exhibitorId: "demo-maison",
  },
  {
    id: "demo-expo-bougie",
    name: "Lumière douce",
    category: "Bien-être",
    images: [candle.url],
    description: "Une collection dédiée aux moments de calme.",
    exhibitorId: "demo-essence",
  },
];
export const demoExhibitors: Array<Exhibitor> = [
  {
    id: "demo-teranga",
    name: "Atelier Teranga",
    category: "Céramique",
    image: ceramics.url,
    description:
      "Un atelier de démonstration qui célèbre les matières brutes et les pièces façonnées à la main.",
  },
  {
    id: "demo-maison",
    name: "Maison Nio",
    category: "Décoration",
    image: interior.url,
    description:
      "Une maison de démonstration imaginée autour des objets et des espaces qui nous ressemblent.",
  },
  {
    id: "demo-essence",
    name: "Essence & Sens",
    category: "Bien-être",
    image: candle.url,
    description: "Une marque de démonstration dédiée à la douceur et aux rituels du quotidien.",
  },
];
