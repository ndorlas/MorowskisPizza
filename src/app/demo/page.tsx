"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Pizza,
  ShoppingCart,
  Plus,
  Minus,
  ArrowLeft,
  CheckCircle,
  Clock,
  Star,
  X,
} from "lucide-react";
import clsx from "clsx";

type MenuItem = {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  popular?: boolean;
};

const menu: MenuItem[] = [
  { id: 1, name: "Classic Margherita", description: "San Marzano tomato, fresh mozzarella, basil", price: 14.99, category: "Pizza", popular: true },
  { id: 2, name: "Pepperoni Supreme", description: "Double pepperoni, mozzarella, oregano", price: 16.99, category: "Pizza", popular: true },
  { id: 3, name: "BBQ Chicken", description: "Smoked chicken, BBQ sauce, red onion, cilantro", price: 17.99, category: "Pizza" },
  { id: 4, name: "Veggie Garden", description: "Roasted peppers, mushrooms, spinach, artichoke", price: 15.99, category: "Pizza" },
  { id: 5, name: "Spicy Diavola", description: "Spicy salami, chili flakes, black olives", price: 16.99, category: "Pizza" },
  { id: 6, name: "Truffle Mushroom", description: "Wild mushrooms, truffle oil, parmesan, thyme", price: 19.99, category: "Pizza", popular: true },
  { id: 7, name: "Caesar Salad", description: "Romaine, croutons, parmesan, house Caesar dressing", price: 9.99, category: "Sides" },
  { id: 8, name: "Garlic Knots (6)", description: "Fresh-baked, brushed with garlic butter and parsley", price: 6.99, category: "Sides", popular: true },
  { id: 9, name: "Tiramisu", description: "Classic Italian dessert, made fresh daily", price: 7.99, category: "Desserts" },
  { id: 10, name: "Cannoli (2)", description: "Crispy shell, ricotta cream, chocolate chips", price: 6.99, category: "Desserts" },
  { id: 11, name: "Sparkling Water", description: "San Pellegrino 500ml", price: 3.99, category: "Drinks" },
  { id: 12, name: "Italian Soda", description: "Choice of flavor: blood orange, lemon, cherry", price: 3.99, category: "Drinks" },
];

const categories = ["All", "Pizza", "Sides", "Desserts", "Drinks"];

type CartItem = MenuItem & { qty: number };

type OrderStage = "menu" | "cart" | "confirmed";

export default function DemoPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [stage, setStage] = useState<OrderStage>("menu");
  const [showCart, setShowCart] = useState(false);

  const filteredMenu =
    activeCategory === "All"
      ? menu
      : menu.filter((i) => i.category === activeCategory);

  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  function addToCart(item: MenuItem) {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) return prev.map((c) => c.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { ...item, qty: 1 }];
    });
  }

  function removeFromCart(id: number) {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === id);
      if (!existing) return prev;
      if (existing.qty === 1) return prev.filter((c) => c.id !== id);
      return prev.map((c) => c.id === id ? { ...c, qty: c.qty - 1 } : c);
    });
  }

  function getQty(id: number) {
    return cart.find((c) => c.id === id)?.qty ?? 0;
  }

  if (stage === "confirmed") {
    return <OrderConfirmed onReset={() => { setCart([]); setStage("menu"); }} />;
  }

  return (
    <div className="min-h-full bg-zinc-100 font-[family-name:var(--font-sans)]">
      {/* Demo banner */}
      <div className="bg-zinc-900 text-white text-center py-2 px-4 text-sm">
        <span className="text-zinc-400">You&apos;re viewing the </span>
        <span className="font-semibold text-[--color-brand]">MorowskisPizza live demo</span>
        <span className="text-zinc-400"> — this is what your customers will see. </span>
        <Link href="/signup" className="text-white underline font-semibold hover:text-[--color-brand-light]">
          Get your own →
        </Link>
      </div>

      {/* Restaurant header */}
      <header className="bg-[--color-brand] text-white py-8 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
            <Pizza className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Tony&apos;s New York Pizza</h1>
            <p className="text-red-100 text-sm">Brooklyn, NY · Delivery 30–45 min · Open until 11pm</p>
            <div className="flex items-center gap-1 mt-1">
              <Star className="w-4 h-4 fill-yellow-300 text-yellow-300" />
              <span className="text-sm font-semibold">4.8</span>
              <span className="text-red-200 text-sm">(312 reviews)</span>
            </div>
          </div>
        </div>
      </header>

      {/* Category tabs */}
      <div className="bg-white border-b border-zinc-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 overflow-x-auto">
          <div className="flex gap-1 py-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={clsx(
                  "px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors",
                  activeCategory === cat
                    ? "bg-[--color-brand] text-white"
                    : "text-zinc-600 hover:bg-zinc-100"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu grid */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-6 pb-32">
        <div className="grid sm:grid-cols-2 gap-4">
          {filteredMenu.map((item) => {
            const qty = getQty(item.id);
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-5 border border-zinc-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-zinc-900">{item.name}</h3>
                      {item.popular && (
                        <span className="text-xs bg-red-50 text-[--color-brand] font-semibold px-2 py-0.5 rounded-full">
                          Popular
                        </span>
                      )}
                    </div>
                    <p className="text-zinc-500 text-sm leading-relaxed mb-3">
                      {item.description}
                    </p>
                    <p className="font-bold text-lg">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="w-20 h-20 bg-zinc-100 rounded-xl flex items-center justify-center shrink-0">
                    <Pizza className="w-10 h-10 text-zinc-300" />
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-end">
                  {qty === 0 ? (
                    <button
                      onClick={() => addToCart(item)}
                      className="flex items-center gap-1.5 bg-[--color-brand] text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-[--color-brand-dark] transition-colors"
                    >
                      <Plus className="w-4 h-4" /> Add
                    </button>
                  ) : (
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="w-8 h-8 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-zinc-100 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-bold w-4 text-center">{qty}</span>
                      <button
                        onClick={() => addToCart(item)}
                        className="w-8 h-8 rounded-full bg-[--color-brand] text-white flex items-center justify-center hover:bg-[--color-brand-dark] transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Cart bar */}
      {cartCount > 0 && (
        <div className="fixed bottom-0 inset-x-0 p-4 bg-transparent">
          <div className="max-w-3xl mx-auto">
            <button
              onClick={() => setShowCart(true)}
              className="w-full bg-zinc-900 text-white flex items-center justify-between px-6 py-4 rounded-2xl shadow-2xl hover:bg-zinc-800 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="bg-[--color-brand] rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                  {cartCount}
                </div>
                <span className="font-semibold">View order</span>
              </div>
              <span className="font-bold text-lg">${cartTotal.toFixed(2)}</span>
            </button>
          </div>
        </div>
      )}

      {/* Cart drawer */}
      {showCart && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 px-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-zinc-100 flex items-center justify-between px-6 py-4">
              <h2 className="font-bold text-xl flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" /> Your Order
              </h2>
              <button
                onClick={() => setShowCart(false)}
                className="text-zinc-400 hover:text-zinc-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-zinc-500 text-sm">${item.price.toFixed(2)} each</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => removeFromCart(item.id)} className="w-7 h-7 rounded-full border flex items-center justify-center hover:bg-zinc-100">
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="font-bold w-4 text-center">{item.qty}</span>
                    <button onClick={() => addToCart(item)} className="w-7 h-7 rounded-full bg-[--color-brand] text-white flex items-center justify-center">
                      <Plus className="w-3 h-3" />
                    </button>
                    <span className="w-16 text-right font-semibold">
                      ${(item.price * item.qty).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
              <div className="border-t border-zinc-100 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-zinc-600">
                  <span>Subtotal</span><span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-zinc-600">
                  <span>Delivery fee</span><span>$2.99</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t border-zinc-100">
                  <span>Total</span><span>${(cartTotal + 2.99).toFixed(2)}</span>
                </div>
              </div>
              <button
                onClick={() => { setShowCart(false); setStage("confirmed"); }}
                className="w-full bg-[--color-brand] text-white font-bold py-4 rounded-xl hover:bg-[--color-brand-dark] transition-colors text-lg"
              >
                Place Order · ${(cartTotal + 2.99).toFixed(2)}
              </button>
              <p className="text-center text-zinc-400 text-xs pb-2">
                Powered by MorowskisPizza · Payments secured by Stripe
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function OrderConfirmed({ onReset }: { onReset: () => void }) {
  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center px-4 font-[family-name:var(--font-sans)]">
      <div className="max-w-md w-full text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-500" />
        </div>
        <h1 className="text-3xl font-bold mb-3">Order placed!</h1>
        <p className="text-zinc-600 mb-2">
          Your order has been received by Tony&apos;s New York Pizza.
        </p>
        <div className="bg-white rounded-2xl p-6 border border-zinc-100 mb-8 text-left space-y-3">
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-[--color-brand]" />
            <div>
              <p className="font-semibold">Estimated delivery</p>
              <p className="text-zinc-500 text-sm">30–40 minutes</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Star className="w-5 h-5 text-yellow-500" />
            <div>
              <p className="font-semibold">Loyalty points earned</p>
              <p className="text-zinc-500 text-sm">+50 points (you now have 150)</p>
            </div>
          </div>
        </div>
        <div className="bg-[--color-brand] text-white rounded-2xl p-6 mb-6">
          <p className="font-bold text-lg mb-2">This was a demo 🍕</p>
          <p className="text-red-100 text-sm mb-4">
            Launch your own pizza shop ordering page in 10 minutes. No commissions. Ever.
          </p>
          <Link
            href="/signup"
            className="block bg-white text-[--color-brand] font-bold py-3 rounded-xl hover:bg-red-50 transition-colors"
          >
            Get my own ordering page →
          </Link>
        </div>
        <button onClick={onReset} className="flex items-center gap-2 mx-auto text-zinc-500 hover:text-zinc-700 text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to demo menu
        </button>
      </div>
    </div>
  );
}
