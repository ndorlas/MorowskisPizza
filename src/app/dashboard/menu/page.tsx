import Link from "next/link";
import { Pizza, Plus, Edit2, Trash2, Eye, EyeOff, ArrowLeft, Package } from "lucide-react";

const menuItems = [
  { id: 1, name: "Classic Margherita", category: "Pizza", price: 14.99, available: true, orders: 234, image: null },
  { id: 2, name: "Pepperoni Supreme", category: "Pizza", price: 16.99, available: true, orders: 412, image: null },
  { id: 3, name: "BBQ Chicken", category: "Pizza", price: 17.99, available: true, orders: 178, image: null },
  { id: 4, name: "Veggie Garden", category: "Pizza", price: 15.99, available: false, orders: 89, image: null },
  { id: 5, name: "Truffle Mushroom", category: "Pizza", price: 19.99, available: true, orders: 156, image: null },
  { id: 6, name: "Caesar Salad", category: "Sides", price: 9.99, available: true, orders: 201, image: null },
  { id: 7, name: "Garlic Knots (6)", category: "Sides", price: 6.99, available: true, orders: 387, image: null },
  { id: 8, name: "Tiramisu", category: "Desserts", price: 7.99, available: true, orders: 112, image: null },
];

const categories = [...new Set(menuItems.map((i) => i.category))];

export default function MenuPage() {
  return (
    <div className="flex h-screen overflow-hidden font-[family-name:var(--font-sans)] bg-zinc-50">
      <aside className="hidden md:flex flex-col w-56 bg-zinc-900 text-white shrink-0">
        <div className="px-4 py-5 border-b border-zinc-800">
          <div className="flex items-center gap-2 font-bold text-lg">
            <Pizza className="w-5 h-5 text-[--color-brand]" />
            <span>Tony&apos;s Pizza</span>
          </div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {[
            { label: "Overview", href: "/dashboard" },
            { label: "Orders", href: "/dashboard/orders" },
            { label: "Menu", href: "/dashboard/menu", active: true },
            { label: "Analytics", href: "/dashboard/analytics" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                item.active ? "bg-[--color-brand] text-white" : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      <div className="flex-1 overflow-y-auto">
        <div className="bg-white border-b border-zinc-100 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="text-zinc-400 hover:text-zinc-600">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="font-bold text-xl flex items-center gap-2">
                <Package className="w-5 h-5 text-[--color-brand]" />
                Menu Management
              </h1>
              <p className="text-zinc-500 text-sm">{menuItems.length} items · {categories.length} categories</p>
            </div>
          </div>
          <button className="flex items-center gap-2 bg-[--color-brand] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[--color-brand-dark] transition-colors">
            <Plus className="w-4 h-4" /> Add item
          </button>
        </div>

        <main className="p-6 space-y-6">
          {categories.map((cat) => (
            <div key={cat}>
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-bold text-lg text-zinc-900">{cat}</h2>
                <span className="text-sm text-zinc-500">{menuItems.filter((i) => i.category === cat).length} items</span>
              </div>
              <div className="bg-white rounded-2xl border border-zinc-100 divide-y divide-zinc-50">
                {menuItems
                  .filter((i) => i.category === cat)
                  .map((item) => (
                    <div key={item.id} className="flex items-center gap-4 px-5 py-4 hover:bg-zinc-50 transition-colors">
                      <div className="w-12 h-12 bg-zinc-100 rounded-xl flex items-center justify-center shrink-0">
                        <Pizza className="w-6 h-6 text-zinc-300" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-sm">{item.name}</p>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                            item.available ? "bg-green-100 text-green-700" : "bg-zinc-100 text-zinc-500"
                          }`}>
                            {item.available ? "Available" : "Hidden"}
                          </span>
                        </div>
                        <p className="text-zinc-500 text-xs">{item.orders} orders this month</p>
                      </div>
                      <p className="font-bold text-sm">${item.price.toFixed(2)}</p>
                      <div className="flex items-center gap-1">
                        <button className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 transition-colors">
                          {item.available ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                        </button>
                        <button className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-400 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-400 hover:bg-red-50 hover:text-red-600 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </main>
      </div>
    </div>
  );
}
