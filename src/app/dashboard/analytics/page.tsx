import Link from "next/link";
import { Pizza, TrendingUp, ArrowLeft, DollarSign, ShoppingBag, Users, Star } from "lucide-react";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const revenueData = [4200, 5800, 7100, 8400, 9200, 11247];
const ordersData = [142, 196, 240, 284, 311, 380];
const maxRevenue = Math.max(...revenueData);
const maxOrders = Math.max(...ordersData);

const topItems = [
  { name: "Pepperoni Supreme", orders: 412, revenue: 6981.88 },
  { name: "Garlic Knots (6)", orders: 387, revenue: 2705.13 },
  { name: "Classic Margherita", orders: 234, revenue: 3507.66 },
  { name: "Caesar Salad", orders: 201, revenue: 2007.99 },
  { name: "Truffle Mushroom", orders: 156, revenue: 3118.44 },
];

const kpis = [
  { label: "Monthly Revenue", value: "$11,247", change: "+22%", icon: DollarSign, color: "text-green-600", bg: "bg-green-50" },
  { label: "Total Orders", value: "380", change: "+18%", icon: ShoppingBag, color: "text-blue-600", bg: "bg-blue-50" },
  { label: "Active Customers", value: "318", change: "+12%", icon: Users, color: "text-purple-600", bg: "bg-purple-50" },
  { label: "Avg Rating", value: "4.8 ★", change: "+0.2", icon: Star, color: "text-yellow-600", bg: "bg-yellow-50" },
];

export default function AnalyticsPage() {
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
            { label: "Menu", href: "/dashboard/menu" },
            { label: "Analytics", href: "/dashboard/analytics", active: true },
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
        <div className="bg-white border-b border-zinc-100 px-6 py-4 flex items-center gap-3 sticky top-0 z-10">
          <Link href="/dashboard" className="text-zinc-400 hover:text-zinc-600">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="font-bold text-xl flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[--color-brand]" />
              Analytics
            </h1>
            <p className="text-zinc-500 text-sm">Last 6 months overview</p>
          </div>
        </div>

        <main className="p-6 space-y-6">
          {/* KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {kpis.map((k) => (
              <div key={k.label} className="bg-white rounded-2xl p-5 border border-zinc-100">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-zinc-500 text-sm">{k.label}</p>
                  <div className={`w-8 h-8 ${k.bg} rounded-lg flex items-center justify-center`}>
                    <k.icon className={`w-4 h-4 ${k.color}`} />
                  </div>
                </div>
                <p className="text-2xl font-bold">{k.value}</p>
                <p className="text-xs mt-1 text-green-600 font-medium">{k.change} vs last month</p>
              </div>
            ))}
          </div>

          {/* Revenue chart */}
          <div className="bg-white rounded-2xl border border-zinc-100 p-6">
            <h2 className="font-bold text-lg mb-5">Revenue (last 6 months)</h2>
            <div className="flex items-end gap-3 h-40">
              {revenueData.map((val, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-xs text-zinc-400 font-medium">${(val / 1000).toFixed(1)}k</span>
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-[--color-brand] to-[--color-brand-light] transition-all"
                    style={{ height: `${(val / maxRevenue) * 100}px` }}
                  />
                  <span className="text-xs text-zinc-500 font-medium">{months[i]}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-zinc-50">
              <p className="text-sm text-zinc-500">
                Total 6-month revenue:{" "}
                <span className="font-bold text-zinc-900">
                  ${revenueData.reduce((a, b) => a + b, 0).toLocaleString()}
                </span>
                {" "}·{" "}
                <span className="text-green-600 font-semibold">+168% vs same period last year</span>
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Orders chart */}
            <div className="bg-white rounded-2xl border border-zinc-100 p-6">
              <h2 className="font-bold text-lg mb-5">Orders per month</h2>
              <div className="flex items-end gap-3 h-32">
                {ordersData.map((val, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2">
                    <span className="text-xs text-zinc-400">{val}</span>
                    <div
                      className="w-full rounded-t-lg bg-blue-500 transition-all"
                      style={{ height: `${(val / maxOrders) * 80}px` }}
                    />
                    <span className="text-xs text-zinc-500">{months[i]}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Top items */}
            <div className="bg-white rounded-2xl border border-zinc-100 p-6">
              <h2 className="font-bold text-lg mb-5">Top selling items</h2>
              <div className="space-y-3">
                {topItems.map((item, i) => (
                  <div key={item.name} className="flex items-center gap-3">
                    <span className="w-5 text-zinc-400 text-sm font-bold">{i + 1}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium">{item.name}</span>
                        <span className="text-sm font-bold">${item.revenue.toFixed(0)}</span>
                      </div>
                      <div className="h-1.5 bg-zinc-100 rounded-full">
                        <div
                          className="h-1.5 bg-[--color-brand] rounded-full"
                          style={{ width: `${(item.orders / topItems[0].orders) * 100}%` }}
                        />
                      </div>
                      <p className="text-zinc-400 text-xs mt-0.5">{item.orders} orders</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Savings callout */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border border-green-100 p-6">
            <h2 className="font-bold text-lg text-green-900 mb-2">
              💰 What you&apos;ve saved vs DoorDash
            </h2>
            <p className="text-green-700 text-sm mb-4">
              Based on your 6-month revenue of ${revenueData.reduce((a, b) => a + b, 0).toLocaleString()} at an
              average 28% DoorDash commission:
            </p>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 border border-green-100">
                <p className="text-xs text-zinc-500 mb-1">Would have paid DoorDash</p>
                <p className="text-2xl font-bold text-red-500">
                  ${Math.round(revenueData.reduce((a, b) => a + b, 0) * 0.28).toLocaleString()}
                </p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-green-100">
                <p className="text-xs text-zinc-500 mb-1">Paid MorowskisPizza</p>
                <p className="text-2xl font-bold text-zinc-700">$1,794</p>
                <p className="text-xs text-zinc-400">$299 × 6 months</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-green-100">
                <p className="text-xs text-zinc-500 mb-1">Net savings</p>
                <p className="text-2xl font-bold text-green-600">
                  ${(Math.round(revenueData.reduce((a, b) => a + b, 0) * 0.28) - 1794).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
