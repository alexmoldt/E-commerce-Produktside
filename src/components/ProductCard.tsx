// ============================================================
// ProductCard.tsx
// Genanvendeligt produkt-kort der bruges på forsiden og kategori-sider.
// Klikker man på kortet navigerer man til produktsidens URL (/produkt/[slug]).
// ============================================================

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/mockData";

export default function ProductCard({ product }: { product: Product }) {
  // Udregn rabatprocent hvis produktet har en originalPrice
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <Link href={`/produkt/${product.slug}`} className="group cursor-pointer">

      {/* Billedcontainer med hover-zoom effekt */}
      <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-gray-100 mb-3">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 50vw, 25vw"
        />

        {/* "NY" badge — vises kun hvis isNew er true og der ikke er rabat */}
        {product.isNew && !discount && (
          <span className="absolute top-3 left-3 bg-black text-white text-xs font-semibold px-2 py-0.5 rounded-md">
            NY
          </span>
        )}

        {/* Rabat-badge — vises kun hvis produktet har originalPrice */}
        {discount && (
          <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-semibold px-2 py-0.5 rounded-md">
            -{discount}%
          </span>
        )}
      </div>

      {/* Produktinfo under billedet */}
      <p className="text-xs text-gray-400">{product.brand}</p>
      <p className="text-sm font-semibold">{product.name}</p>
      <div className="flex gap-2 mt-1">
        <p className="text-sm font-bold">{product.price.toLocaleString("da-DK")} kr</p>
        {/* Vis overstreget originalpris hvis produktet er på sale */}
        {product.originalPrice && (
          <p className="text-sm text-gray-400 line-through">
            {product.originalPrice.toLocaleString("da-DK")} kr
          </p>
        )}
      </div>
    </Link>
  );
}
