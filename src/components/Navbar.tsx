// ============================================================
// Navbar.tsx
// Den øverste navigationslinje der er synlig på alle sider.
// "use client" er nødvendigt fordi vi bruger Zustand (browser-state).
// ============================================================

"use client";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import CartDrawer from "./CartDrawer";

export default function Navbar() {
  // Henter antal varer i kurven og funktionen til at åbne/lukke kurv-draweren
  const { count, toggleCart } = useCartStore();

  return (
    <>
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* Logo — klikker tilbage til forsiden */}
          <Link href="/" className="text-xl font-bold tracking-tight">
            NORDIC<span className="text-gray-400">STORE</span>
          </Link>

          {/* Navigationlinks — skjult på mobil (hidden md:flex) */}
          <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
            <Link href="/kategori/nyheder" className="hover:text-black">Nyheder</Link>
            <Link href="/kategori/herrer" className="hover:text-black">Herrer</Link>
            <Link href="/kategori/damer" className="hover:text-black">Damer</Link>
            <Link href="/kategori/sale" className="hover:text-black text-red-500 font-semibold">Sale</Link>
          </nav>

          {/* Ikoner: søg og kurv */}
          <div className="flex items-center gap-4">
            {/* Søgeknap (ikke implementeret endnu) */}
            <button className="text-gray-600 hover:text-black">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
              </svg>
            </button>

            {/* Kurv-knap — åbner CartDrawer og viser antal varer som badge */}
            <button onClick={toggleCart} className="text-gray-600 hover:text-black relative">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 11V7a4 4 0 0 0-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {/* Vis kun badge hvis kurven ikke er tom */}
              {count() > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                  {count()}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* CartDrawer renderes her så den er tilgængelig på alle sider */}
      <CartDrawer />
    </>
  );
}
