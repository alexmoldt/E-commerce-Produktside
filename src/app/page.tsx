import Image from "next/image";
import Link from "next/link";
import { products, categories } from "@/lib/mockData";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  const newProducts = products.filter((p) => p.isNew);
  const featuredProduct = products[0];

  return (
    <main>
      {/* HERO */}
      <section className="bg-[#f5f3ef]">
        <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-1 lg:grid-cols-2 gap-0 items-center min-h-[580px]">
          <div className="flex flex-col gap-6 py-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
              Ny Kollektion — Forår 2026
            </span>
            <h1 className="text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight">
              Enkelt.<br />Tidløst.<br />
              <span className="text-gray-400">Nordisk.</span>
            </h1>
            <p className="text-gray-500 text-lg max-w-md leading-relaxed">
              Opdag sæsonens kollektioner — designet til dem der sætter pris på kvalitet frem for kvantitet.
            </p>
            <div className="flex gap-3">
              <Link
                href={`/produkt/${featuredProduct.slug}`}
                className="bg-gray-900 text-white px-8 py-3.5 rounded-xl font-semibold text-sm hover:bg-gray-700 transition"
              >
                Shop nu
              </Link>
              <button className="border border-gray-300 px-8 py-3.5 rounded-xl font-semibold text-sm hover:bg-gray-50 transition">
                Se lookbook
              </button>
            </div>
            <div className="flex gap-8 pt-2">
              <div>
                <p className="text-2xl font-bold">2.400+</p>
                <p className="text-xs text-gray-400 mt-0.5">Produkter</p>
              </div>
              <div className="w-px bg-gray-200" />
              <div>
                <p className="text-2xl font-bold">120+</p>
                <p className="text-xs text-gray-400 mt-0.5">Brands</p>
              </div>
              <div className="w-px bg-gray-200" />
              <div>
                <p className="text-2xl font-bold">4.8 ★</p>
                <p className="text-xs text-gray-400 mt-0.5">Kundernes rating</p>
              </div>
            </div>
          </div>

          <div className="relative h-[560px] hidden lg:block">
            <div className="absolute inset-y-6 right-0 left-8 rounded-3xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=900&q=85"
                alt="Hero"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="absolute bottom-16 -left-2 bg-white rounded-2xl shadow-xl p-4 w-52">
              <div className="flex items-center gap-3">
                <div className="relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
                  <Image
                    src={featuredProduct.images[0]}
                    alt={featuredProduct.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-xs text-gray-400">{featuredProduct.brand}</p>
                  <p className="text-sm font-semibold leading-tight">{featuredProduct.name}</p>
                  <p className="text-sm font-bold mt-0.5">{featuredProduct.price.toLocaleString("da-DK")} kr</p>
                </div>
              </div>
              <Link
                href={`/produkt/${featuredProduct.slug}`}
                className="block bg-gray-900 text-white w-full mt-3 py-2 rounded-lg text-xs font-semibold text-center hover:bg-gray-700 transition"
              >
                Læg i kurv
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="bg-gray-900 text-white py-3 overflow-hidden">
        <div className="flex text-sm font-medium animate-marquee whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <span key={i} className="flex gap-0">
              <span className="mx-8">✦ GRATIS FRAGT OVER 499 KR</span>
              <span className="mx-8">✦ 30 DAGES RETURNERING</span>
              <span className="mx-8">✦ NYE PRODUKTER HVER UGE</span>
              <span className="mx-8">✦ SIKKER BETALING</span>
            </span>
          ))}
        </div>
      </div>

      {/* KATEGORIER */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold mb-8">Shop efter kategori</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link key={cat.slug} href="/" className="group relative rounded-2xl overflow-hidden aspect-[3/4] cursor-pointer">
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <p className="text-white font-bold text-lg">{cat.name}</p>
                <p className="text-gray-300 text-sm">{cat.count.toLocaleString("da-DK")} produkter</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* NYE PRODUKTER */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">Nye produkter</h2>
          <Link href="/" className="text-sm font-medium text-gray-500 hover:text-black underline">
            Se alle →
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* SALE BANNER */}
      <section className="bg-gray-900 text-white mx-6 rounded-3xl mb-16 max-w-7xl lg:mx-auto px-12 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <span className="text-red-400 text-sm font-semibold uppercase tracking-widest">Begrænset tid</span>
          <h2 className="text-4xl font-bold mt-2">Op til 40% rabat</h2>
          <p className="text-gray-400 mt-2">På udvalgte styles fra sæsonens kollektion.</p>
        </div>
        <button className="bg-white text-gray-900 px-8 py-4 rounded-xl font-bold text-sm hover:bg-gray-100 transition whitespace-nowrap">
          Shop Sale →
        </button>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <p className="font-bold text-lg mb-4">NORDIC<span className="text-gray-400">STORE</span></p>
            <p className="text-sm text-gray-400 leading-relaxed">Nordisk mode med fokus på kvalitet og bæredygtighed.</p>
          </div>
          <div>
            <p className="font-semibold text-sm mb-4">Shop</p>
            <ul className="space-y-2 text-sm text-gray-500">
              {["Nyheder", "Herrer", "Damer", "Sale"].map((l) => (
                <li key={l}><Link href="/" className="hover:text-black">{l}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-semibold text-sm mb-4">Kundeservice</p>
            <ul className="space-y-2 text-sm text-gray-500">
              {["Fragt & levering", "Returnering", "Størrelsesguide", "Kontakt os"].map((l) => (
                <li key={l}><Link href="/" className="hover:text-black">{l}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-semibold text-sm mb-4">Nyhedsbrev</p>
            <div className="flex">
              <input
                type="email"
                placeholder="din@email.dk"
                className="flex-1 border border-gray-200 rounded-l-lg px-3 py-2 text-sm outline-none focus:border-gray-900"
              />
              <button className="bg-gray-900 text-white px-4 py-2 rounded-r-lg text-sm font-semibold hover:bg-gray-700 transition">
                OK
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-100 max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-2">
          <p className="text-xs text-gray-400">© 2026 NordicStore. Alle rettigheder forbeholdt.</p>
          <div className="flex gap-4 text-xs text-gray-400">
            {["Privatlivspolitik", "Handelsbetingelser", "Cookies"].map((l) => (
              <Link key={l} href="/" className="hover:text-black">{l}</Link>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
