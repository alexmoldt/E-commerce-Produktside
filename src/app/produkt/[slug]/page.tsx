import { products } from "@/lib/mockData";
import { notFound } from "next/navigation";
import ProductClient from "./ProductClient";
import ProductCard from "@/components/ProductCard";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) notFound();

  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <main className="max-w-7xl mx-auto px-6 pb-20">
      {/* Breadcrumb */}
      <p className="text-xs text-gray-400 py-3">
        Forside / {product.category} /{" "}
        <span className="text-gray-700 font-medium">{product.name}</span>
      </p>

      <ProductClient product={product} />

      {/* Related */}
      <section className="mt-20">
        <h2 className="text-2xl font-bold mb-8">Du vil måske også synes om</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </main>
  );
}
