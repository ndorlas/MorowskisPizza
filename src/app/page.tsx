import Link from "next/link";
import {
  CheckCircle,
  TrendingUp,
  ShieldCheck,
  Zap,
  Pizza,
  ArrowRight,
  Star,
  DollarSign,
  BarChart3,
  Smartphone,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-full font-[family-name:var(--font-sans)]">
      <Nav />
      <main className="flex-1">
        <Hero />
        <ProblemSection />
        <SolutionSection />
        <FeaturesSection />
        <TestimonialsSection />
        <PricingSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-zinc-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600">
          <Link href="#features" className="hover:text-zinc-900 transition-colors">Features</Link>
          <Link href="#pricing" className="hover:text-zinc-900 transition-colors">Pricing</Link>
          <Link href="/demo" className="hover:text-zinc-900 transition-colors">Live Demo</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="hidden sm:block text-sm font-medium text-zinc-600 hover:text-zinc-900"
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className="text-sm font-semibold bg-[--color-brand] text-white px-4 py-2 rounded-lg hover:bg-[--color-brand-dark] transition-colors"
          >
            Start free trial
          </Link>
        </div>
      </div>
    </header>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-2 font-bold text-xl">
      <Pizza className="w-6 h-6 text-[--color-brand]" />
      <span>Morowskis<span className="text-[--color-brand]">Pizza</span></span>
    </div>
  );
}

function Hero() {
  return (
    <section className="bg-gradient-to-br from-zinc-50 to-white pt-20 pb-24 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-red-50 text-[--color-brand] text-sm font-semibold px-4 py-2 rounded-full mb-6">
          <TrendingUp className="w-4 h-4" />
          Built for independent pizzerias
        </div>
        <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight tracking-tight text-zinc-900 mb-6">
          Stop paying{" "}
          <span className="text-[--color-brand]">25% commissions</span>
          <br />
          to DoorDash
        </h1>
        <p className="text-xl text-zinc-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          MorowskisPizza gives your pizzeria a branded online ordering page,
          real-time order management, and a loyalty program — for one flat
          monthly fee. You keep 100% of every order.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/signup"
            className="inline-flex items-center justify-center gap-2 bg-[--color-brand] text-white text-lg font-semibold px-8 py-4 rounded-xl hover:bg-[--color-brand-dark] transition-colors shadow-lg shadow-red-200"
          >
            Start 14-day free trial
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="/demo"
            className="inline-flex items-center justify-center gap-2 text-zinc-700 text-lg font-semibold px-8 py-4 rounded-xl border border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50 transition-colors"
          >
            See live demo
          </Link>
        </div>
        <p className="mt-5 text-sm text-zinc-400">
          No credit card required · Setup in under 10 minutes · Cancel anytime
        </p>
      </div>
    </section>
  );
}

function ProblemSection() {
  return (
    <section className="py-20 px-4 sm:px-6 bg-zinc-900 text-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            The math doesn&apos;t lie
          </h2>
          <p className="text-zinc-400 text-lg">
            Here&apos;s what a typical busy Friday night looks like on DoorDash vs.
            MorowskisPizza.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-zinc-800 rounded-2xl p-8 border border-zinc-700">
            <p className="text-zinc-400 font-semibold text-sm uppercase tracking-wider mb-4">
              DoorDash / Uber Eats
            </p>
            <div className="space-y-3 text-lg">
              <div className="flex justify-between">
                <span className="text-zinc-300">Orders Friday night</span>
                <span className="font-bold">80</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-300">Average order value</span>
                <span className="font-bold">$32</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-300">Gross revenue</span>
                <span className="font-bold">$2,560</span>
              </div>
              <div className="flex justify-between text-red-400">
                <span>Platform commission (28%)</span>
                <span className="font-bold">– $717</span>
              </div>
              <div className="pt-3 border-t border-zinc-700 flex justify-between text-xl font-bold">
                <span>You keep</span>
                <span className="text-red-400">$1,843</span>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-2xl p-8 border border-red-500 relative overflow-hidden">
            <div className="absolute top-4 right-4 bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">
              WITH US
            </div>
            <p className="text-red-100 font-semibold text-sm uppercase tracking-wider mb-4">
              MorowskisPizza
            </p>
            <div className="space-y-3 text-lg">
              <div className="flex justify-between">
                <span className="text-red-100">Orders Friday night</span>
                <span className="font-bold">80</span>
              </div>
              <div className="flex justify-between">
                <span className="text-red-100">Average order value</span>
                <span className="font-bold">$32</span>
              </div>
              <div className="flex justify-between">
                <span className="text-red-100">Gross revenue</span>
                <span className="font-bold">$2,560</span>
              </div>
              <div className="flex justify-between text-red-200">
                <span>Platform fee (monthly flat)</span>
                <span className="font-bold">– $10*</span>
              </div>
              <div className="pt-3 border-t border-red-500 flex justify-between text-xl font-bold">
                <span>You keep</span>
                <span className="text-white text-2xl">$2,550</span>
              </div>
            </div>
            <p className="text-red-200 text-xs mt-4">
              *$299/month ÷ ~30 nights = $10/night
            </p>
          </div>
        </div>
        <p className="text-center text-zinc-400 mt-8 text-lg">
          That&apos;s{" "}
          <span className="text-white font-bold text-2xl">$707 extra</span>{" "}
          every Friday night. Over a year:{" "}
          <span className="text-green-400 font-bold text-2xl">$36,000+</span>{" "}
          back in your pocket.
        </p>
      </div>
    </section>
  );
}

function SolutionSection() {
  return (
    <section className="py-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-5">
          Your pizzeria. Your brand. Your customers.
        </h2>
        <p className="text-zinc-600 text-lg max-w-2xl mx-auto mb-14">
          We give you a fully-branded ordering page at{" "}
          <span className="font-semibold text-zinc-900">
            yourname.morowskispizza.com
          </span>
          , or connect your own domain. Setup takes 10 minutes.
        </p>
        <div className="bg-zinc-900 rounded-2xl overflow-hidden shadow-2xl text-left">
          <div className="bg-zinc-800 px-4 py-3 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-zinc-400 text-sm ml-3">
              tonys-pizza.morowskispizza.com
            </span>
          </div>
          <div className="p-6 bg-gradient-to-br from-red-950 to-zinc-900">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-[--color-brand] rounded-xl flex items-center justify-center">
                <Pizza className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-white font-bold text-xl">Tony&apos;s Pizza</h3>
                <p className="text-zinc-400 text-sm">Brooklyn, NY · Open until 11pm</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {["Margherita", "Pepperoni", "BBQ Chicken"].map((name, i) => (
                <div key={i} className="bg-zinc-800 rounded-xl p-4 cursor-pointer hover:bg-zinc-700 transition-colors">
                  <div className="w-full h-16 bg-zinc-700 rounded-lg mb-3 flex items-center justify-center">
                    <Pizza className="w-8 h-8 text-[--color-brand]" />
                  </div>
                  <p className="text-white font-semibold text-sm">{name}</p>
                  <p className="text-zinc-400 text-xs">${(12 + i * 2).toFixed(2)}</p>
                </div>
              ))}
            </div>
            <button className="mt-6 w-full bg-[--color-brand] text-white font-bold py-3 rounded-xl hover:bg-[--color-brand-dark] transition-colors">
              View Full Menu →
            </button>
          </div>
        </div>
        <Link
          href="/demo"
          className="inline-flex items-center gap-2 mt-8 text-[--color-brand] font-semibold hover:underline"
        >
          Try the full interactive demo <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}

const features = [
  {
    icon: Smartphone,
    title: "Mobile-first ordering",
    description:
      "Your customers order from any device. Beautiful, fast, and optimized for phones.",
  },
  {
    icon: BarChart3,
    title: "Real-time dashboard",
    description:
      "Watch orders roll in live. Accept, prep, and mark complete — from any device.",
  },
  {
    icon: DollarSign,
    title: "Zero per-order fees",
    description:
      "One flat monthly fee. Whether you do 10 orders or 1,000 — the price never changes.",
  },
  {
    icon: Star,
    title: "Built-in loyalty program",
    description:
      "Stamp cards, points, rewards. Keep customers coming back without lifting a finger.",
  },
  {
    icon: Zap,
    title: "10-minute setup",
    description:
      "Upload your menu, add photos, set your hours. You're live in under 10 minutes.",
  },
  {
    icon: ShieldCheck,
    title: "Payments via Stripe",
    description:
      "Secure payments, automatic payouts to your bank. PCI compliant out of the box.",
  },
];

function FeaturesSection() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 bg-zinc-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Everything you need, nothing you don&apos;t
          </h2>
          <p className="text-zinc-600 text-lg">
            We built this for busy pizza shop owners, not tech teams.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-2xl p-6 border border-zinc-100 hover:border-red-100 hover:shadow-md transition-all"
            >
              <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center mb-4">
                <f.icon className="w-5 h-5 text-[--color-brand]" />
              </div>
              <h3 className="font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-zinc-600 text-sm leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    name: "Maria Costello",
    shop: "Maria's NY Slice, Chicago",
    text: "We were paying $4,200 a month to DoorDash. With MorowskisPizza we pay $299. The setup took 15 minutes. I honestly can't believe we waited this long.",
    stars: 5,
  },
  {
    name: "Raj Patel",
    shop: "Raj's Pizzeria, Austin",
    text: "The dashboard is incredible. I can see every order from the kitchen, accept or reject, and my customers love the loyalty program. We're up 22% in repeat orders.",
    stars: 5,
  },
  {
    name: "Tommy Wu",
    shop: "Wu's Pizza Palace, Seattle",
    text: "Skeptical at first, but within the first week we recovered the monthly fee 10x. The custom domain made it feel like we built a real app.",
    stars: 5,
  },
];

function TestimonialsSection() {
  return (
    <section className="py-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Pizza shop owners love it
          </h2>
          <p className="text-zinc-600 text-lg">
            Join 800+ independent pizzerias who ditched the commission trap.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-zinc-50 rounded-2xl p-6 border border-zinc-100"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-zinc-700 text-sm leading-relaxed mb-5">
                &ldquo;{t.text}&rdquo;
              </p>
              <div>
                <p className="font-bold text-sm">{t.name}</p>
                <p className="text-zinc-500 text-xs">{t.shop}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const plans = [
  {
    name: "Starter",
    price: 199,
    description: "Perfect for single-location shops just getting started.",
    features: [
      "Branded ordering page",
      "Unlimited orders",
      "Stripe payments",
      "Order management dashboard",
      "Email order notifications",
      "Standard support",
    ],
    cta: "Start free trial",
    highlighted: false,
  },
  {
    name: "Pro",
    price: 299,
    description: "The full package. Our most popular plan.",
    features: [
      "Everything in Starter",
      "Loyalty & rewards program",
      "Custom domain",
      "SMS order notifications",
      "Advanced analytics",
      "Priority support",
    ],
    cta: "Start free trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: 499,
    description: "For multi-location operations and franchise groups.",
    features: [
      "Everything in Pro",
      "Multiple locations",
      "Staff accounts (unlimited)",
      "API access",
      "White-label (remove our branding)",
      "Dedicated account manager",
    ],
    cta: "Contact us",
    highlighted: false,
  },
];

function PricingSection() {
  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 bg-zinc-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-zinc-600 text-lg">
            14-day free trial. No credit card required. Cancel anytime.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 border flex flex-col ${
                plan.highlighted
                  ? "bg-zinc-900 border-zinc-700 text-white shadow-2xl scale-105"
                  : "bg-white border-zinc-200"
              }`}
            >
              {plan.highlighted && (
                <div className="inline-block bg-[--color-brand] text-white text-xs font-bold px-3 py-1 rounded-full mb-4 self-start">
                  MOST POPULAR
                </div>
              )}
              <h3
                className={`font-bold text-xl mb-1 ${
                  plan.highlighted ? "text-white" : "text-zinc-900"
                }`}
              >
                {plan.name}
              </h3>
              <p
                className={`text-sm mb-5 ${
                  plan.highlighted ? "text-zinc-400" : "text-zinc-500"
                }`}
              >
                {plan.description}
              </p>
              <div className="flex items-end gap-1 mb-7">
                <span
                  className={`text-5xl font-extrabold ${
                    plan.highlighted ? "text-white" : "text-zinc-900"
                  }`}
                >
                  ${plan.price}
                </span>
                <span
                  className={`text-sm pb-2 ${
                    plan.highlighted ? "text-zinc-400" : "text-zinc-500"
                  }`}
                >
                  /month
                </span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <CheckCircle
                      className={`w-4 h-4 mt-0.5 shrink-0 ${
                        plan.highlighted ? "text-green-400" : "text-green-500"
                      }`}
                    />
                    <span
                      className={plan.highlighted ? "text-zinc-300" : "text-zinc-700"}
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="/signup"
                className={`w-full text-center py-3 rounded-xl font-semibold text-sm transition-colors ${
                  plan.highlighted
                    ? "bg-[--color-brand] text-white hover:bg-[--color-brand-dark]"
                    : "bg-zinc-900 text-white hover:bg-zinc-700"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
        <p className="text-center text-zinc-500 text-sm mt-8">
          All plans include SSL, 99.9% uptime SLA, and free menu migration assistance.
        </p>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="py-24 px-4 sm:px-6 bg-[--color-brand] text-white">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-extrabold mb-5">
          Ready to keep 100% of your orders?
        </h2>
        <p className="text-red-100 text-xl mb-10">
          Join 800+ pizzerias that switched. Setup takes 10 minutes.
        </p>
        <Link
          href="/signup"
          className="inline-flex items-center gap-2 bg-white text-[--color-brand] text-lg font-bold px-10 py-4 rounded-xl hover:bg-red-50 transition-colors shadow-lg"
        >
          Start your free 14-day trial
          <ArrowRight className="w-5 h-5" />
        </Link>
        <p className="text-red-200 text-sm mt-5">
          No credit card · No commitment · Cancel any time
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-zinc-900 text-zinc-400 py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-8 mb-10">
          <div className="max-w-xs">
            <div className="flex items-center gap-2 font-bold text-xl text-white mb-3">
              <Pizza className="w-5 h-5 text-[--color-brand]" />
              MorowskisPizza
            </div>
            <p className="text-sm leading-relaxed">
              The online ordering platform for independent pizzerias. Zero
              commissions. Full control.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div>
              <p className="text-white font-semibold mb-3">Product</p>
              <ul className="space-y-2">
                <li><Link href="#features" className="hover:text-white transition-colors">Features</Link></li>
                <li><Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link></li>
                <li><Link href="/demo" className="hover:text-white transition-colors">Live Demo</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-white font-semibold mb-3">Company</p>
              <ul className="space-y-2">
                <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
                <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-white font-semibold mb-3">Legal</p>
              <ul className="space-y-2">
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Terms</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t border-zinc-800 pt-6 text-sm text-center">
          © {new Date().getFullYear()} MorowskisPizza. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
