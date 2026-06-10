import Link from "next/link";
import {
  Pizza,
  TrendingUp,
  Clock,
  CheckCircle,
  DollarSign,
  ShoppingBag,
  Star,
  ChefHat,
  BarChart3,
  Settings,
  Bell,
  Users,
  Package,
} from "lucide-react";

const recentOrders = [
  { id: "#1042", customer: "James K.", items: "Pepperoni Supreme, Garlic Knots", total: 23.98, status: "preparing", time: "2 min ago" },
  { id: "#1041", customer: "Sofia R.", items: "Truffle Mushroom, Caesar Salad", total: 29.98, status: "ready", time: "8 min ago" },
  { id: "#1040", customer: "Mark T.", items: "2x Margherita, Tiramisu", total: 37.97, status: "delivered", time: "22 min ago" },
  { id: "#1039", customer: "Anna L.", items: "BBQ Chicken, Sparkling Water", total: 21.98, status: "delivered", time: "35 min ago" },
  { id: "#1038", customer: "Chris B.", items: "Veggie Garden, Cannoli", total: 22.98, status: "delivered", time: "48 min ago" },
];

const statusColor: Record<string, string> = {
  preparing: "bg-yellow-100 text-yellow-700",
  ready: "bg-green-100 text-green-700",
  delivered: "bg-zinc-100 text-zinc-600",
};

const statusLabel: Record<string, string> = {
  preparing: "Preparing",
  ready: "Ready",
  delivered: "Delivered",
};

export default function DashboardPage() {
  return (
    <div className="flex h-screen overflow-hidden font-[family-name:var(--font-sans)] bg-zinc-50">
      <Sidebar />
      <div className="flex-1 overflow-y-auto">
        <TopBar />
        <main className="p-6 space-y-6">
          <StatsRow />
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <RecentOrders />
            </div>
            <div className="space-y-6">
              <QuickActions />
              <WeeklySummary />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function Sidebar() {
  const navItems = [
    { icon: BarChart3, label: "Overview", href: "/dashboard", active: true },
    { icon: ShoppingBag, label: "Orders", href: "/dashboard/orders" },
    { icon: Package, label: "Menu", href: "/dashboard/menu" },
    { icon: Users, label: "Customers", href: "/dashboard/customers" },
    { icon: TrendingUp, label: "Analytics", href: "/dashboard/analytics" },
    { icon: Settings, label: "Settings", href: "/dashboard/settings" },
  ];

  return (
    <aside className="hidden md:flex flex-col w-56 bg-zinc-900 text-white shrink-0">
      <div className="px-4 py-5 border-b border-zinc-800">
        <div className="flex items-center gap-2 font-bold text-lg">
          <Pizza className="w-5 h-5 text-[--color-brand]" />
          <span>Tony&apos;s Pizza</span>
        </div>
        <p className="text-zinc-500 text-xs mt-1">Pro Plan</p>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              item.active
                ? "bg-[--color-brand] text-white"
                : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
            }`}
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="px-4 py-4 border-t border-zinc-800">
        <Link
          href="/demo"
          className="w-full text-center block bg-zinc-800 text-zinc-300 text-xs py-2 rounded-lg hover:bg-zinc-700 transition-colors"
        >
          Preview your ordering page →
        </Link>
      </div>
    </aside>
  );
}

function TopBar() {
  return (
    <div className="bg-white border-b border-zinc-100 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
      <div>
        <h1 className="font-bold text-xl">Dashboard</h1>
        <p className="text-zinc-500 text-sm">Tuesday, June 10 · Open until 11pm</p>
      </div>
      <div className="flex items-center gap-3">
        <button className="relative w-9 h-9 rounded-full bg-zinc-100 flex items-center justify-center hover:bg-zinc-200 transition-colors">
          <Bell className="w-4 h-4 text-zinc-600" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-[--color-brand] rounded-full" />
        </button>
        <div className="w-9 h-9 rounded-full bg-[--color-brand] flex items-center justify-center text-white font-bold text-sm">
          T
        </div>
      </div>
    </div>
  );
}

const stats = [
  { label: "Today's revenue", value: "$1,247", change: "+18%", positive: true, icon: DollarSign },
  { label: "Orders today", value: "42", change: "+7", positive: true, icon: ShoppingBag },
  { label: "Avg order value", value: "$29.70", change: "+$2.10", positive: true, icon: TrendingUp },
  { label: "Loyalty members", value: "318", change: "+12 this week", positive: true, icon: Star },
];

function StatsRow() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((s) => (
        <div
          key={s.label}
          className="bg-white rounded-2xl p-5 border border-zinc-100 hover:shadow-md transition-shadow"
        >
          <div className="flex items-center justify-between mb-3">
            <p className="text-zinc-500 text-sm">{s.label}</p>
            <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center">
              <s.icon className="w-4 h-4 text-[--color-brand]" />
            </div>
          </div>
          <p className="text-2xl font-bold text-zinc-900">{s.value}</p>
          <p className={`text-xs mt-1 font-medium ${s.positive ? "text-green-600" : "text-red-500"}`}>
            {s.change} vs yesterday
          </p>
        </div>
      ))}
    </div>
  );
}

function RecentOrders() {
  return (
    <div className="bg-white rounded-2xl border border-zinc-100">
      <div className="px-6 py-4 border-b border-zinc-100 flex items-center justify-between">
        <h2 className="font-bold text-lg flex items-center gap-2">
          <ShoppingBag className="w-5 h-5 text-[--color-brand]" />
          Recent Orders
        </h2>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-xs text-zinc-500 font-medium">Live</span>
          <Link href="/dashboard/orders" className="text-sm text-[--color-brand] font-semibold hover:underline ml-2">
            View all →
          </Link>
        </div>
      </div>
      <div className="divide-y divide-zinc-50">
        {recentOrders.map((order) => (
          <div key={order.id} className="px-6 py-4 flex items-center gap-4 hover:bg-zinc-50 transition-colors">
            <div className="w-10 h-10 bg-zinc-100 rounded-xl flex items-center justify-center text-zinc-400 text-sm font-bold shrink-0">
              {order.id.slice(1)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="font-semibold text-sm">{order.customer}</p>
                <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${statusColor[order.status]}`}>
                  {statusLabel[order.status]}
                </span>
              </div>
              <p className="text-zinc-500 text-xs truncate">{order.items}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="font-bold text-sm">${order.total.toFixed(2)}</p>
              <p className="text-zinc-400 text-xs">{order.time}</p>
            </div>
            {order.status === "preparing" && (
              <button className="ml-2 bg-green-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-green-600 transition-colors shrink-0">
                Mark Ready
              </button>
            )}
            {order.status === "ready" && (
              <button className="ml-2 bg-zinc-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-zinc-700 transition-colors shrink-0">
                Confirm
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function QuickActions() {
  return (
    <div className="bg-white rounded-2xl border border-zinc-100 p-5">
      <h2 className="font-bold mb-4 flex items-center gap-2">
        <Zap className="w-4 h-4 text-[--color-brand]" />
        Quick Actions
      </h2>
      <div className="space-y-2">
        <Link
          href="/dashboard/menu"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-zinc-50 transition-colors group"
        >
          <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center group-hover:bg-red-100 transition-colors">
            <Package className="w-4 h-4 text-[--color-brand]" />
          </div>
          <span className="text-sm font-medium">Update menu item</span>
        </Link>
        <Link
          href="/demo"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-zinc-50 transition-colors group"
        >
          <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center group-hover:bg-blue-100 transition-colors">
            <ChefHat className="w-4 h-4 text-blue-600" />
          </div>
          <span className="text-sm font-medium">Preview ordering page</span>
        </Link>
        <Link
          href="/dashboard/analytics"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-zinc-50 transition-colors group"
        >
          <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center group-hover:bg-green-100 transition-colors">
            <BarChart3 className="w-4 h-4 text-green-600" />
          </div>
          <span className="text-sm font-medium">View analytics</span>
        </Link>
      </div>
    </div>
  );
}

function Zap({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}

const weeklyData = [
  { day: "Mon", revenue: 980 },
  { day: "Tue", revenue: 1247 },
  { day: "Wed", revenue: 1100 },
  { day: "Thu", revenue: 1350 },
  { day: "Fri", revenue: 0 },
  { day: "Sat", revenue: 0 },
  { day: "Sun", revenue: 0 },
];

function WeeklySummary() {
  const maxRevenue = Math.max(...weeklyData.map((d) => d.revenue));

  return (
    <div className="bg-white rounded-2xl border border-zinc-100 p-5">
      <h2 className="font-bold mb-4 flex items-center gap-2">
        <BarChart3 className="w-4 h-4 text-[--color-brand]" />
        This week
      </h2>
      <div className="flex items-end gap-1.5 h-24">
        {weeklyData.map((d) => (
          <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
            <div
              className="w-full rounded-t-sm bg-[--color-brand] transition-all"
              style={{
                height: d.revenue ? `${(d.revenue / maxRevenue) * 80}px` : "4px",
                opacity: d.revenue ? 1 : 0.2,
              }}
            />
            <span className="text-xs text-zinc-400 font-medium">{d.day}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 pt-3 border-t border-zinc-50 flex items-center justify-between">
        <p className="text-zinc-500 text-xs">Week total (so far)</p>
        <p className="font-bold text-sm text-green-600">$4,677</p>
      </div>
      <div className="flex items-center gap-1 mt-1">
        <CheckCircle className="w-3.5 h-3.5 text-green-500" />
        <p className="text-xs text-zinc-500">+23% vs last week</p>
      </div>
    </div>
  );
}
