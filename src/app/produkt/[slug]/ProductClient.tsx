// ============================================================
// ProductClient.tsx
// Den interaktive del af produktsiden — alt der kræver brugerinteraktion.
// "use client" er nødvendigt fordi vi bruger useState og Zustand.
// Selve siden (page.tsx) er en Server Component der henter data og
// sender produktet ned som prop til denne komponent.
// ============================================================

"use client";
import { useState } from "react";
import Image from "next/image";
import type { Product } from "@/lib/mockData";
import { useCartStore } from "@/store/cartStore";

export default function ProductClient({ product }: { product: Product }) {
  // Hvilket billede der er valgt i galleriet (index i product.images)
  const [selectedImage, setSelectedImage] = useState(0);
  // Hvilken størrelse brugeren har valgt — null = ingen valgt endnu
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  // Hvilken farve der er valgt (index i product.colors)
  const [selectedColor, setSelectedColor] = useState(0);
  // Accordion-tilstande for produktbeskrivelse og materialer
  const [descOpen, setDescOpen] = useState(false);
  const [matsOpen, setMatsOpen] = useState(false);
  // Kortvarig "lagt i kurv" bekræftelse på knappen
  const [added, setAdded] = useState(false);

  const { addItem, toggleCart } = useCartStore();

  // Beregn rabatprocent hvis produktet har originalPrice
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  function handleAddToCart() {
    if (!selectedSize) return; // Gør ingenting hvis ingen størrelse er valgt

    // Tilføj produktet til kurven med den valgte størrelse og farve
    addItem({
      id: product.id,
      slug: product.slug,
      name: product.name,
      brand: product.brand,
      price: product.price,
      image: product.images[0],
      size: selectedSize,
      color: product.colors[selectedColor].name,
      quantity: 1,
    });

    // Åbn kurv-draweren og vis kortvarig bekræftelse
    setAdded(true);
    toggleCart();
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

      {/* ── VENSTRE: Billedgalleri ── */}
      <div className="flex gap-4">

        {/* Thumbnails — klik for at skifte hovedbillede */}
        <div className="flex flex-col gap-2">
          {product.images.map((img, i) => (
            <button
              key={i}
              onClick={() => setSelectedImage(i)}
              className={`w-16 h-16 rounded-lg border-2 overflow-hidden transition ${
                selectedImage === i ? "border-gray-900" : "border-gray-200 hover:border-gray-400"
              }`}
            >
              <Image src={img} alt="" width={64} height={64} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>

        {/* Stort hovedbillede */}
        <div className="flex-1 relative rounded-2xl overflow-hidden bg-gray-100 aspect-[3/4]">
          <Image
            src={product.images[selectedImage]}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
          {discount && (
            <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-md">
              -{discount}%
            </span>
          )}
          {/* Wishlist-knap (ikke implementeret — kræver login-system) */}
          <button className="absolute top-4 right-4 bg-white rounded-full p-2 shadow hover:shadow-md transition">
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4.318 6.318a4.5 4.5 0 0 1 6.364 0L12 7.636l1.318-1.318a4.5 4.5 0 1 1 6.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 0 1 0-6.364z" />
            </svg>
          </button>
        </div>
      </div>

      {/* ── HØJRE: Produktinformation ── */}
      <div className="flex flex-col gap-6 pt-2">

        {/* Brand, titel og stjernebedømmelse */}
        <div>
          <p className="text-sm text-gray-400 uppercase tracking-widest mb-1">{product.brand}</p>
          <h1 className="text-3xl font-bold leading-tight">{product.name}</h1>
          <div className="flex items-center gap-2 mt-2">
            <div className="flex text-amber-400">
              {[1, 2, 3, 4, 5].map((s) => (
                <span key={s} className={s <= Math.round(product.rating) ? "text-amber-400" : "text-gray-300"}>★</span>
              ))}
            </div>
            <span className="text-sm text-gray-500">{product.rating} ({product.reviewCount} anmeldelser)</span>
          </div>
        </div>

        {/* Pris — viser rabat hvis originalPrice er sat */}
        <div className="flex items-baseline gap-3">
          <span className="text-3xl font-bold">{product.price.toLocaleString("da-DK")} kr</span>
          {product.originalPrice && (
            <>
              <span className="text-lg text-gray-400 line-through">{product.originalPrice.toLocaleString("da-DK")} kr</span>
              <span className="bg-red-100 text-red-600 text-sm font-semibold px-2 py-0.5 rounded">
                Spar {(product.originalPrice - product.price).toLocaleString("da-DK")} kr
              </span>
            </>
          )}
        </div>

        {/* Farvevalg — cirkel-knapper der skifter selectedColor */}
        <div>
          <p className="text-sm font-semibold mb-2">
            Farve: <span className="font-normal text-gray-600">{product.colors[selectedColor].name}</span>
          </p>
          <div className="flex gap-2">
            {product.colors.map((color, i) => (
              <button
                key={i}
                onClick={() => setSelectedColor(i)}
                className="w-8 h-8 rounded-full border border-gray-200 transition"
                style={{
                  backgroundColor: color.hex,
                  // Tyk ring rundt om den valgte farve
                  boxShadow: selectedColor === i ? "0 0 0 2px #fff, 0 0 0 4px #111" : undefined,
                }}
                title={color.name}
              />
            ))}
          </div>
        </div>

        {/* Størrelsesvalg — udsolgte størrelser er grå og deaktiverede */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <p className="text-sm font-semibold">Størrelse</p>
            <button className="text-sm text-gray-500 underline">Størrelsesguide</button>
          </div>
          <div className="flex gap-2 flex-wrap">
            {product.sizes.map((size) => (
              <button
                key={size.label}
                disabled={!size.available}
                onClick={() => setSelectedSize(size.label)}
                className={`px-4 py-2 rounded-lg text-sm font-medium border-2 transition ${
                  !size.available
                    ? "border-gray-200 text-gray-300 line-through cursor-not-allowed" // Udsolgt
                    : selectedSize === size.label
                    ? "border-gray-900 bg-gray-900 text-white"                        // Valgt
                    : "border-gray-200 hover:border-gray-900"                         // Normal
                }`}
              >
                {size.label}
              </button>
            ))}
          </div>
          {/* Vis hjælpetekst hvis ingen størrelse er valgt */}
          {!selectedSize && (
            <p className="text-xs text-gray-400 mt-2">Vælg en størrelse for at lægge i kurv</p>
          )}
        </div>

        {/* Købs-knapper */}
        <div className="flex flex-col gap-3">
          {/* "Læg i kurv" — deaktiveret indtil størrelse er valgt */}
          <button
            onClick={handleAddToCart}
            disabled={!selectedSize}
            className={`py-4 rounded-xl font-semibold text-base flex items-center justify-center gap-2 transition ${
              selectedSize
                ? "bg-gray-900 text-white hover:bg-gray-700"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 0 0-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {/* Skift tekst kortvarigt til bekræftelse efter tilføjelse */}
            {added ? "Lagt i kurv ✓" : "Læg i kurv"}
          </button>

          {/* "Køb nu" — ville normalt springe kurven over og gå direkte til checkout */}
          <button className="border border-gray-300 py-4 rounded-xl font-semibold text-base hover:bg-gray-50 transition">
            Køb nu
          </button>
        </div>

        {/* Tillids-badges: fragt, returnering, sikker betaling */}
        <div className="grid grid-cols-3 gap-3 border-t border-gray-100 pt-4">
          {[
            { icon: "M5 8h14M5 8a2 2 0 1 0 0-4h14a2 2 0 1 0 0 4M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8", label: "Gratis fragt over 499 kr" },
            { icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15", label: "30 dages returnering" },
            { icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z", label: "Sikker betaling" },
          ].map((b) => (
            <div key={b.label} className="flex flex-col items-center text-center gap-1">
              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={b.icon} />
              </svg>
              <span className="text-xs text-gray-500">{b.label}</span>
            </div>
          ))}
        </div>

        {/* Accordions: Produktbeskrivelse og Materiale & Pleje */}
        {[
          {
            id: "desc",
            title: "Produktbeskrivelse",
            content: <p className="text-sm text-gray-600 pb-4 leading-relaxed">{product.description}</p>,
          },
          {
            id: "mats",
            title: "Materiale & Pleje",
            content: (
              <ul className="text-sm text-gray-600 pb-4 space-y-1">
                {product.materials.map((m) => <li key={m}>• {m}</li>)}
              </ul>
            ),
          },
        ].map(({ id, title, content }) => {
          const isOpen = id === "desc" ? descOpen : matsOpen;
          const toggle = id === "desc" ? () => setDescOpen(!descOpen) : () => setMatsOpen(!matsOpen);
          return (
            <div key={id} className="border-t border-gray-100">
              {/* Klik på header for at åbne/lukke */}
              <button onClick={toggle} className="w-full flex justify-between items-center py-4 text-sm font-semibold">
                {title}
                {/* Pil roterer 180° når accordion er åben */}
                <svg
                  className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {isOpen && content}
            </div>
          );
        })}
      </div>
    </div>
  );
}
