// ============================================================
// CartDrawer.tsx
// Kurv-panel der glider ind fra højre siden af skærmen.
// Viser alle varer i kurven med mulighed for at ændre antal og fjerne varer.
// ============================================================

"use client";
import { useCartStore } from "@/store/cartStore";
import Image from "next/image";

export default function CartDrawer() {
  const { items, isOpen, toggleCart, removeItem, updateQuantity, total } = useCartStore();

  return (
    <>
      {/* Mørkt overlay bag draweren — klik på det for at lukke kurven */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={toggleCart}
        />
      )}

      {/* Selve drawer-panelet — translate-x styrer om det er synligt */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header med titel og luk-knap */}
        <div className="flex items-center justify-between px-6 py-5 border-b">
          <h2 className="text-lg font-bold">Din kurv ({items.length})</h2>
          <button onClick={toggleCart} className="text-gray-500 hover:text-black">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Vis tom-besked eller kurvens indhold */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-400 gap-3">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 0 0-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <p className="text-sm">Din kurv er tom</p>
          </div>
        ) : (
          <>
            {/* Scrollbar liste over varer */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.map((item) => (
                <div key={`${item.id}-${item.size}`} className="flex gap-4">

                  {/* Produktbillede */}
                  <div className="relative w-20 h-24 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>

                  <div className="flex-1">
                    <p className="text-xs text-gray-400">{item.brand}</p>
                    <p className="text-sm font-semibold leading-tight">{item.name}</p>
                    <p className="text-xs text-gray-500 mt-0.5">Str. {item.size} · {item.color}</p>

                    <div className="flex items-center justify-between mt-2">
                      {/* Antal-styring: minus / tal / plus */}
                      <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                          className="px-2.5 py-1 text-gray-600 hover:bg-gray-50 text-sm"
                        >−</button>
                        <span className="px-3 text-sm font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                          className="px-2.5 py-1 text-gray-600 hover:bg-gray-50 text-sm"
                        >+</button>
                      </div>
                      {/* Linjepris: pris × antal */}
                      <p className="text-sm font-bold">{(item.price * item.quantity).toLocaleString("da-DK")} kr</p>
                    </div>
                  </div>

                  {/* Fjern-knap */}
                  <button
                    onClick={() => removeItem(item.id, item.size)}
                    className="text-gray-400 hover:text-red-500 self-start mt-1"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>

            {/* Bund med totalpris og kasse-knap */}
            <div className="px-6 py-5 border-t space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Fragt</span>
                <span className="text-green-600 font-medium">Gratis</span>
              </div>
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>{total().toLocaleString("da-DK")} kr</span>
              </div>
              <button className="w-full bg-gray-900 text-white py-4 rounded-xl font-semibold hover:bg-gray-700 transition">
                Gå til kassen
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
