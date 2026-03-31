// ============================================================
// kategori/[slug]/page.tsx
// Dynamisk kategori-side — [slug] i URL'en bestemmer hvilken kategori der vises.
// Eks: /kategori/herrer, /kategori/sale, /kategori/nyheder
// ============================================================

import { products } from "@/lib/mockData";
import ProductCard from "@/components/ProductCard";

// categoryMap definerer hvilke kategorier der findes og hvordan de filtrerer produkter.
// Tilføj en ny linje her for at oprette en ny kategori-side.
const categoryMap: Record<string, { title: string; filter: (p: typeof products[0]) => boolean }> = {
  herrer:  { title: "Herrer",   filter: (p) => p.gender === "herrer" || p.gender === "unisex" },
  damer:   { title: "Damer",    filter: (p) => p.gender === "damer"  || p.gender === "unisex" },
  nyheder: { title: "Nyheder",  filter: (p) => !!p.isNew },
  sale:    { title: "Sale",     filter: (p) => !!p.originalPrice },
};

// generateStaticParams fortæller Next.js hvilke slugs der findes,
// så siderne kan pre-genereres som statiske HTML-filer ved build.
export function generateStaticParams() {
  return Object.keys(categoryMap).map((slug) => ({ slug }));
}

export default function KategoriPage({ params }: { params: { slug: string } }) {
  const cat = categoryMap[params.slug];

  // Hvis slug ikke findes i categoryMap — vis fejlbesked
  if (!cat) return <div className="p-20 text-center text-gray-400">Kategori ikke fundet</div>;

  // Filtrer produktlisten baseret på kategoriens filterfunktion
  const filtered = products.filter(cat.filter);

  return (
    <main className="max-w-7xl mx-auto px-6 py-10 pb-20">
      <h1 className="text-3xl font-bold mb-2">{cat.title}</h1>
      <p className="text-gray-400 text-sm mb-8">{filtered.length} produkter</p>

      {filtered.length === 0 ? (
        <p className="text-gray-400">Ingen produkter fundet.</p>
      ) : (
        // Produktgrid — samme layout som forsiden
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}
