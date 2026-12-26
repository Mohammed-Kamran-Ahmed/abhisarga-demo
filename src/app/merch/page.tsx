"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { MERCH_ITEMS, MerchItem } from "@/data/merch";
import { MarqueeBanner } from "@/components/ui/MarqueeBanner";
import { Tilt3DCard } from "@/components/cinema/Tilt3DCard";
import { submitMerchOrder } from "@/lib/services/dataAdapter";
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  Sparkles,
  CheckCircle2,
  X,
} from "lucide-react";

const MerchViewerCanvas = dynamic(
  () =>
    import("@/components/three/MerchViewerCanvas").then(
      (mod) => mod.MerchViewerCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="relative h-full w-full flex items-center justify-center rounded-2xl border border-marquee-gold/30 bg-cinema-dark overflow-hidden">
        <video
          src="/videos/retro-yellow-loader.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover opacity-80"
        />
      </div>
    ),
  }
);

interface CartLine {
  key: string;
  item: MerchItem;
  size: string;
  color: string;
  quantity: number;
}

export default function MerchPage() {
  const [activeItem, setActiveItem] = useState<MerchItem>(MERCH_ITEMS[0]);
  const [selectedSize, setSelectedSize] = useState<string>(MERCH_ITEMS[0].sizes[1] || MERCH_ITEMS[0].sizes[0]);
  const [selectedColor, setSelectedColor] = useState(MERCH_ITEMS[0].colors[0]);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutForm, setCheckoutForm] = useState({
    customerName: "",
    email: "",
    collegeOrHostel: "",
  });
  const [orderId, setOrderId] = useState<string | null>(null);

  function selectProduct(item: MerchItem) {
    setActiveItem(item);
    setSelectedSize(item.sizes[0]);
    setSelectedColor(item.colors[0]);
  }

  function addToCart() {
    const key = `${activeItem.id}-${selectedSize}-${selectedColor.name}`;
    setCart((prev) => {
      const existing = prev.find((l) => l.key === key);
      if (existing) {
        return prev.map((l) =>
          l.key === key ? { ...l, quantity: l.quantity + 1 } : l
        );
      }
      return [
        ...prev,
        {
          key,
          item: activeItem,
          size: selectedSize,
          color: selectedColor.name,
          quantity: 1,
        },
      ];
    });
    setCartOpen(true);
    setOrderId(null);
  }

  function updateQty(key: string, delta: number) {
    setCart((prev) =>
      prev
        .map((l) =>
          l.key === key ? { ...l, quantity: l.quantity + delta } : l
        )
        .filter((l) => l.quantity > 0)
    );
  }

  const totalItems = cart.reduce((sum, l) => sum + l.quantity, 0);
  const totalAmount = cart.reduce(
    (sum, l) => sum + l.quantity * l.item.price,
    0
  );

  async function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    if (cart.length === 0) return;
    const res = await submitMerchOrder({
      ...checkoutForm,
      items: cart.map((c) => ({
        id: c.item.id,
        name: c.item.name,
        size: c.size,
        color: c.color,
        quantity: c.quantity,
        price: c.item.price,
      })),
      totalAmount,
    });
    if (res.ok) {
      setOrderId(res.orderId);
      setCart([]);
    }
  }

  return (
    <div className="pt-28 pb-20 bg-cinema-dark min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <span className="font-poster tracking-[0.25em] text-xs text-marquee-amber uppercase">
              Abhisarga &apos;27 Box Office Store
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-black text-parchment-50">
              Official Retro Cinema Merchandise
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-marquee-gold to-marquee-amber px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-cinema-dark shadow-lg self-start sm:self-auto"
          >
            <ShoppingBag className="h-4 w-4" />
            Box Office Bag ({totalItems})
          </button>
        </div>

        {/* Interactive 3D Stage + Active Item Configurator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          <div className="lg:col-span-6 relative h-[360px] sm:h-[430px] rounded-2xl border border-marquee-gold/40 bg-gradient-to-b from-cinema-velvet/35 to-cinema-dark/80 overflow-hidden shadow-2xl">
            <MerchViewerCanvas
              itemId={activeItem.id}
              accentHex={selectedColor.hex}
            />
            <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex justify-between px-3 py-1.5 rounded-lg bg-cinema-dark/75 border border-marquee-gold/25 text-[11px] text-parchment-200">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-marquee-amber" />
                Drag to spin 3D {activeItem.category} preview
              </span>
              <span className="font-poster tracking-wider text-marquee-amber">
                {selectedColor.name}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 parchment-surface rounded-2xl border-2 border-marquee-gold p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="rounded bg-cinema-maroon px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-parchment-50">
                  {activeItem.category}
                </span>
                {activeItem.badge && (
                  <span className="text-xs font-extrabold uppercase tracking-wider text-cinema-maroon">
                    ★ {activeItem.badge}
                  </span>
                )}
              </div>

              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-cinema-dark">
                  {activeItem.name}
                </h2>
                <p className="text-xs font-semibold text-cinema-sepia mt-1">
                  {activeItem.editionTag}
                </p>
              </div>

              <p className="font-poster text-4xl text-cinema-maroon">
                ₹{activeItem.price}
              </p>

              <p className="font-serif text-sm text-cinema-ink/90 leading-relaxed">
                {activeItem.description}
              </p>

              {/* Color Swatches */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-cinema-dark mb-2">
                  Edition Finish: {selectedColor.name}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {activeItem.colors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c)}
                      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                        selectedColor.name === c.name
                          ? "border-cinema-maroon bg-cinema-maroon/10 text-cinema-dark ring-2 ring-cinema-maroon/30"
                          : "border-cinema-maroon/25 bg-parchment-50 text-cinema-ink"
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-black/30"
                        style={{ backgroundColor: c.hex }}
                      />
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-cinema-dark mb-2">
                  Select Size
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeItem.sizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`rounded-lg border px-3.5 py-1.5 text-xs font-bold transition ${
                        selectedSize === sz
                          ? "bg-cinema-maroon text-marquee-glow border-cinema-maroon"
                          : "bg-parchment-50 text-cinema-dark border-cinema-maroon/30 hover:border-cinema-maroon"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={addToCart}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-cinema-maroon py-3.5 text-sm font-extrabold uppercase tracking-wider text-marquee-glow hover:bg-cinema-crimson transition shadow-lg"
            >
              <ShoppingBag className="h-4 w-4" />
              Add to Box Office Bag — ₹{activeItem.price}
            </button>
          </div>
        </div>

        {/* Full Merch Catalog Grid */}
        <MarqueeBanner
          title="FULL MERCHANDISE CATALOGUE"
          subtitle="Click any item below to preview it in the interactive 3D turntable stage above."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MERCH_ITEMS.map((item) => {
            const isActive = activeItem.id === item.id;
            return (
              <Tilt3DCard key={item.id} intensity={11} className="rounded-2xl">
                <div
                  onClick={() => selectProduct(item)}
                  className={`cursor-pointer rounded-2xl p-4 transition-all border-2 ${
                    isActive
                      ? "bg-cinema-velvet border-marquee-amber shadow-[0_0_24px_rgba(245,196,81,0.25)]"
                      : "bg-cinema-velvet/40 border-marquee-gold/30 hover:border-marquee-gold"
                  }`}
                >
                  <div className="aspect-square rounded-xl overflow-hidden bg-cinema-dark border border-marquee-gold/25 mb-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-marquee-amber">
                        {item.category}
                      </p>
                      <h3 className="font-display text-lg font-bold text-parchment-50">
                        {item.name}
                      </h3>
                    </div>
                    <span className="font-poster text-2xl text-marquee-amber">
                      ₹{item.price}
                    </span>
                  </div>
                </div>
              </Tilt3DCard>
            );
          })}
        </div>
      </div>

      {/* Slide-out Shopping Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm">
          <div className="w-full max-w-md bg-cinema-dark border-l-2 border-marquee-gold/50 h-full flex flex-col justify-between p-6 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-marquee-gold/25">
                <h3 className="font-display text-2xl font-extrabold text-parchment-50">
                  Box Office Bag
                </h3>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  aria-label="Close bag"
                  className="rounded-full p-1.5 text-parchment-200 hover:bg-cinema-maroon"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {orderId ? (
                <div className="py-10 text-center space-y-4">
                  <CheckCircle2 className="h-12 w-12 text-emerald-400 mx-auto" />
                  <h4 className="font-display text-2xl font-bold text-parchment-50">
                    Order Ticket Issued!
                  </h4>
                  <p className="text-sm font-serif text-parchment-200/85">
                    Saved locally (ready for Firestore + payment gateway). Show
                    this ticket ID at the campus merch counter during March
                    11–13, 2027.
                  </p>
                  <div className="rounded-xl bg-cinema-maroon border border-marquee-gold py-3 px-4 font-poster text-2xl tracking-[0.2em] text-marquee-amber">
                    {orderId}
                  </div>
                </div>
              ) : cart.length === 0 ? (
                <p className="py-12 text-center font-serif text-sm text-parchment-200/75">
                  Your box office bag is empty. Select a retro collectible to
                  begin!
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {cart.map((line) => (
                    <div
                      key={line.key}
                      className="rounded-xl bg-cinema-velvet/50 border border-marquee-gold/25 p-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold text-parchment-50 truncate">
                          {line.item.name}
                        </p>
                        <p className="text-[11px] text-marquee-amber">
                          {line.size} • {line.color}
                        </p>
                        <p className="text-xs font-bold text-parchment-200 mt-1">
                          ₹{line.item.price * line.quantity}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => updateQty(line.key, -1)}
                          className="rounded bg-cinema-dark p-1 text-parchment-200 hover:text-marquee-amber"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="text-xs font-bold w-5 text-center">
                          {line.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(line.key, 1)}
                          className="rounded bg-cinema-dark p-1 text-parchment-200 hover:text-marquee-amber"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => updateQty(line.key, -line.quantity)}
                          className="rounded p-1 text-red-400 hover:bg-red-950/50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && !orderId && (
              <form
                onSubmit={handleCheckout}
                className="mt-6 pt-4 border-t border-marquee-gold/30 space-y-3"
              >
                <div className="flex items-center justify-between text-sm font-bold">
                  <span>Total Payable</span>
                  <span className="font-poster text-2xl text-marquee-amber">
                    ₹{totalAmount}
                  </span>
                </div>
                <input
                  required
                  type="text"
                  placeholder="Full Name"
                  value={checkoutForm.customerName}
                  onChange={(e) =>
                    setCheckoutForm({
                      ...checkoutForm,
                      customerName: e.target.value,
                    })
                  }
                  className="w-full rounded-lg bg-cinema-velvet/60 border border-marquee-gold/30 px-3 py-2 text-xs text-parchment-50 placeholder:text-parchment-300/60"
                />
                <input
                  required
                  type="email"
                  placeholder="Email Address"
                  value={checkoutForm.email}
                  onChange={(e) =>
                    setCheckoutForm({ ...checkoutForm, email: e.target.value })
                  }
                  className="w-full rounded-lg bg-cinema-velvet/60 border border-marquee-gold/30 px-3 py-2 text-xs text-parchment-50 placeholder:text-parchment-300/60"
                />
                <input
                  required
                  type="text"
                  placeholder="Campus Pickup / Hostel / College"
                  value={checkoutForm.collegeOrHostel}
                  onChange={(e) =>
                    setCheckoutForm({
                      ...checkoutForm,
                      collegeOrHostel: e.target.value,
                    })
                  }
                  className="w-full rounded-lg bg-cinema-velvet/60 border border-marquee-gold/30 px-3 py-2 text-xs text-parchment-50 placeholder:text-parchment-300/60"
                />
                <button
                  type="submit"
                  className="w-full rounded-lg bg-gradient-to-r from-marquee-gold to-marquee-amber py-3 text-xs font-extrabold uppercase tracking-wider text-cinema-dark"
                >
                  Confirm Pre-Order Ticket
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
