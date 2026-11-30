import { banners, categoryTiles } from "@/lib/catalog";

export type Collection = {
  slug: string;
  title: string;
  shortTitle?: string;
  eyebrow: string;
  description: string;
  image?: string;
  accent?: "light" | "dark";
};

export const collections: Record<string, Collection> = {
  "new-arrivals": {
    slug: "new-arrivals",
    title: "New Arrivals",
    eyebrow: "Just dropped",
    description:
      "The first cut of the season — quiet embroideries, winter weights and co-ords made to be worn on repeat.",
    image: categoryTiles["festive-wear"] ?? banners[0],
  },
  "luxe-pret-3pc": {
    slug: "luxe-pret-3pc",
    title: "Luxe Pret 3PC",
    shortTitle: "3-Piece",
    eyebrow: "Ready to wear",
    description:
      "Three-piece sets finished by hand. Everything you need for a complete look, in one considered silhouette.",
    image: categoryTiles["luxe-pret-3pc"],
  },
  "co-ord-sets": {
    slug: "co-ord-sets",
    title: "Co-ord Sets",
    shortTitle: "Co-ord Sets",
    eyebrow: "The everyday edit",
    description:
      "Easy two-piece co-ords in warm khaddar and embroidered lawn. Built for long days and late evenings.",
    image: categoryTiles["co-ord-sets"],
  },
  winters: {
    slug: "winters",
    title: "Winters",
    eyebrow: "Winter '26",
    description:
      "Khaddar, herringbone and softly brushed fabrics — winter dressing with the ease of a co-ord and the finish of an heirloom.",
    image: categoryTiles["winters"],
  },
  "festive-wear": {
    slug: "festive-wear",
    title: "Festive Wear",
    eyebrow: "Occasion",
    description:
      "Raw silk, chiffon and hand-worked organza for the evenings that deserve a little more. Cut to be remembered.",
    image: categoryTiles["festive-wear"],
  },
  kaftaan: {
    slug: "kaftaan",
    title: "Kaftaan",
    eyebrow: "Fluid silhouettes",
    description:
      "Floor-skimming kaftans in printed raw silk. Loose, luminous and made to move with you.",
    image: categoryTiles["kaftaan"],
  },
  orhni: {
    slug: "orhni",
    title: "Orhni",
    eyebrow: "The finishing layer",
    description:
      "Stoles and dupattas that change the whole outfit. Woven borders, feather-light drape.",
    image: categoryTiles["orhni"],
  },
  handbags: {
    slug: "handbags",
    title: "Handbags",
    eyebrow: "Accessories",
    description:
      "Structured totes and petal bags in textured canvas, finished with our signature hardware.",
    image: categoryTiles["handbags"],
  },
  "pret-wear": {
    slug: "pret-wear",
    title: "Pret-Wear",
    eyebrow: "Ready to wear",
    description:
      "The full ready-to-wear wardrobe: co-ords, three-piece sets and everyday embroidered pieces.",
    image: categoryTiles["luxe-pret-3pc"],
  },
  sale: {
    slug: "sale",
    title: "Sale",
    eyebrow: "Final edit",
    description:
      "Selected pieces at considered prices. Once they're gone, they're gone — no restocks on the sale edit.",
    image: banners[1] ?? banners[0],
  },
};

export const navLinks = [
  {
    label: "Pret-Wear",
    href: "/collections/pret-wear",
    children: [
      { label: "Luxe Pret 3PC", href: "/collections/luxe-pret-3pc" },
      { label: "Co-ord Sets", href: "/collections/co-ord-sets" },
      { label: "View all pret-wear", href: "/collections/pret-wear" },
    ],
  },
  { label: "Winters", href: "/collections/winters" },
  { label: "New Arrivals", href: "/collections/new-arrivals" },
  { label: "Festive Wear", href: "/collections/festive-wear" },
  { label: "Orhni", href: "/collections/orhni" },
  { label: "Handbags", href: "/collections/handbags" },
  { label: "Sale", href: "/collections/sale", sale: true },
] as const;

export const footerLinks = {
  shop: [
    { label: "New Arrivals", href: "/collections/new-arrivals" },
    { label: "Luxe Pret 3PC", href: "/collections/luxe-pret-3pc" },
    { label: "Co-ord Sets", href: "/collections/co-ord-sets" },
    { label: "Winters", href: "/collections/winters" },
    { label: "Festive Wear", href: "/collections/festive-wear" },
    { label: "Orhni", href: "/collections/orhni" },
    { label: "Handbags", href: "/collections/handbags" },
    { label: "Sale", href: "/collections/sale" },
  ],
  help: [
    { label: "FAQs", href: "/pages/faqs" },
    { label: "Contact Us", href: "/pages/contact" },
    { label: "Track Your Order", href: "/pages/track-order" },
    { label: "The Atelier", href: "/pages/about" },
    { label: "The CEO's Message", href: "/pages/ceo-message" },
  ],
  policies: [
    { label: "Delivery Policy", href: "/pages/delivery-policy" },
    { label: "Privacy Policy", href: "/pages/privacy-policy" },
    { label: "Terms & Conditions", href: "/pages/terms-conditions" },
    { label: "Exchange & Refund", href: "/pages/exchange-refund-policy" },
    { label: "Card Payment Policy", href: "/pages/card-payment-policy" },
  ],
};

export const site = {
  name: "Luxeurs",
  tagline: "A clothing solution with premium quality & affordability.",
  email: "luxeurs@gmail.com",
  whatsapp: "+92 333 321 3119",
  phoneHref: "https://wa.me/923333213119",
  addressPK: "Plot 1 A10, Sector 21, Korangi Industrial Area, Karachi, Pakistan.",
  addressUS: "2807 N Course DR, APT 102, Pompano Beach, FL 33069, USA.",
  instagram: "https://instagram.com",
  facebook: "https://facebook.com",
  freeShippingThreshold: 8000,
};
