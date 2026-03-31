// ============================================================
// mockData.ts
// Indeholder al mock-data for produkter og kategorier.
// I et rigtigt projekt ville dette komme fra WooCommerce REST API.
// ============================================================

// Product-typen definerer strukturen for et produkt.
// Alle felter skal overholde denne type — TypeScript giver fejl hvis noget mangler.
export type Product = {
  id: number;
  slug: string;                                   // URL-venligt navn, fx "minimalist-wool-jacket"
  name: string;
  brand: string;
  price: number;                                  // Aktuel pris i DKK
  originalPrice?: number;                         // Oprindelig pris — kun sat hvis produktet er på sale
  images: string[];                               // Array af billed-URLs — første billede bruges som thumbnail
  colors: { name: string; hex: string }[];        // Tilgængelige farver med navn og hex-kode
  sizes: { label: string; available: boolean }[]; // Størrelser — available: false = udsolgt
  rating: number;                                 // Gennemsnitlig stjernebedømmelse (1-5)
  reviewCount: number;                            // Antal anmeldelser
  isNew?: boolean;                                // Vises med "NY" badge hvis true
  description: string;
  materials: string[];                            // Liste af materiale- og plejeinformationer
  category: string;                               // Produktkategori, fx "jakker", "strik"
  gender: "herrer" | "damer" | "unisex";         // Bruges til filtrering i kategori-siderne
};

// Produktlisten — tilføj nye produkter her som objekter i arrayet
export const products: Product[] = [
  {
    id: 1,
    slug: "minimalist-wool-jacket",
    name: "Minimalist Wool Jacket",
    brand: "Norse Projects",
    price: 1599,
    originalPrice: 1999, // Sat fordi produktet er på sale
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=85",
      "https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=800&q=85",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=85",
      "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&q=85",
    ],
    colors: [
      { name: "Sort", hex: "#111827" },
      { name: "Mørkegrøn", hex: "#166534" },
      { name: "Sand", hex: "#a8a29e" },
      { name: "Navy", hex: "#1e3a5f" },
    ],
    sizes: [
      { label: "XS", available: false }, // Udsolgt
      { label: "S", available: true },
      { label: "M", available: true },
      { label: "L", available: true },
      { label: "XL", available: true },
    ],
    rating: 4.2,
    reviewCount: 138,
    isNew: false,
    description:
      "Craftet fra 100% merino uld kombinerer denne jakke nordisk minimalisme med moderne tailoring. Dobbelt-søm konstruktion giver overlegen holdbarhed, mens de naturlige termo-regulerende egenskaber holder dig komfortabel hele dagen.",
    materials: ["100% Merino uld", "Håndvask eller skånsom maskine ved 30°C", "Tør fladt", "Fremstillet i Portugal"],
    category: "jakker",
    gender: "herrer",
  },
  {
    id: 2,
    slug: "classic-trench-coat",
    name: "Classic Trench Coat",
    brand: "A.P.C.",
    price: 2299,
    images: [
      "https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=800&q=85",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=85",
    ],
    colors: [
      { name: "Beige", hex: "#d4c5a9" },
      { name: "Sort", hex: "#111827" },
    ],
    sizes: [
      { label: "XS", available: true },
      { label: "S", available: true },
      { label: "M", available: true },
      { label: "L", available: false }, // Udsolgt
      { label: "XL", available: true },
    ],
    rating: 4.7,
    reviewCount: 84,
    isNew: true,
    description: "En tidløs trenchcoat i klassisk snit. Fremstillet af vandafvisende bomuldsgabardine med traditionelle detaljer.",
    materials: ["65% Bomuld, 35% Polyester", "Tørrenses anbefales", "Fremstillet i Frankrig"],
    category: "jakker",
    gender: "damer",
  },
  {
    id: 3,
    slug: "oversized-blazer",
    name: "Oversized Blazer",
    brand: "Acne Studios",
    price: 1849,
    originalPrice: 2199, // Sat fordi produktet er på sale
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=85",
      "https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=800&q=85",
    ],
    colors: [
      { name: "Grå", hex: "#9ca3af" },
      { name: "Mørkeblå", hex: "#1e3a5f" },
    ],
    sizes: [
      { label: "XS", available: true },
      { label: "S", available: true },
      { label: "M", available: false }, // Udsolgt
      { label: "L", available: true },
      { label: "XL", available: false }, // Udsolgt
    ],
    rating: 4.5,
    reviewCount: 62,
    isNew: true,
    description: "Oversized blazer med afslappet pasform og struktureret skulder. Perfekt til både casual og formelle lejligheder.",
    materials: ["80% Uld, 20% Polyamid", "Tørrenses", "Fremstillet i Sverige"],
    category: "blazere",
    gender: "damer",
  },
  {
    id: 4,
    slug: "merino-knit-sweater",
    name: "Merino Knit Sweater",
    brand: "Filippa K",
    price: 999,
    images: [
      "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&q=85",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=85",
    ],
    colors: [
      { name: "Hvid", hex: "#f9fafb" },
      { name: "Camel", hex: "#c9a86c" },
      { name: "Sort", hex: "#111827" },
    ],
    sizes: [
      { label: "XS", available: true },
      { label: "S", available: true },
      { label: "M", available: true },
      { label: "L", available: true },
      { label: "XL", available: true },
    ],
    rating: 4.8,
    reviewCount: 211,
    isNew: true,
    description: "Blød merino sweater i ribstrik. Naturlig termoregulering gør den ideel hele året rundt.",
    materials: ["100% Merino uld", "Maskines ved 30°C, skånsom", "Fremstillet i Italien"],
    category: "strik",
    gender: "unisex", // Vises både under herrer og damer
  },
];

// Kategorier der vises på forsiden som billede-grid.
// slug skal matche URL-stien i /kategori/[slug]
export const categories = [
  { name: "Herrer", slug: "herrer", image: "https://images.unsplash.com/photo-1483118714900-540cf339fd46?w=500&q=80", count: 842 },
  { name: "Damer", slug: "damer", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500&q=80", count: 1204 },
  { name: "Sko", slug: "sko", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80", count: 317 },
  { name: "Accessories", slug: "accessories", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80", count: 489 },
];
