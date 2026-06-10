"use client";

import { useState } from "react";
import Link from "next/link";
import { Pizza, CheckCircle, ArrowRight } from "lucide-react";

const steps = ["Your details", "Restaurant info", "Choose plan"];

const plans = [
  { id: "starter", name: "Starter", price: 199, features: ["Ordering page", "Unlimited orders", "Stripe payments"] },
  { id: "pro", name: "Pro", price: 299, features: ["Everything in Starter", "Loyalty program", "Custom domain", "Advanced analytics"], popular: true },
  { id: "enterprise", name: "Enterprise", price: 499, features: ["Everything in Pro", "Multi-location", "API access", "White-label"] },
];

export default function SignupPage() {
  const [step, setStep] = useState(0);
  const [selectedPlan, setSelectedPlan] = useState("pro");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    restaurantName: "",
    phone: "",
    address: "",
  });

  function handleInput(field: string, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col font-[family-name:var(--font-sans)]">
      {/* Header */}
      <header className="bg-white border-b border-zinc-100 px-4 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <Pizza className="w-6 h-6 text-[--color-brand]" />
            Morowskis<span className="text-[--color-brand]">Pizza</span>
          </Link>
          <p className="text-sm text-zinc-500">
            Already have an account?{" "}
            <Link href="/dashboard" className="text-[--color-brand] font-semibold hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-xl">
          {/* Progress */}
          <div className="flex items-center gap-2 mb-8">
            {steps.map((s, i) => (
              <div key={s} className="flex items-center gap-2 flex-1">
                <div
                  className={`flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold shrink-0 transition-colors ${
                    i < step
                      ? "bg-green-500 text-white"
                      : i === step
                      ? "bg-[--color-brand] text-white"
                      : "bg-zinc-200 text-zinc-500"
                  }`}
                >
                  {i < step ? <CheckCircle className="w-4 h-4" /> : i + 1}
                </div>
                <span className={`text-xs font-medium hidden sm:block ${i === step ? "text-zinc-900" : "text-zinc-400"}`}>
                  {s}
                </span>
                {i < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 ${i < step ? "bg-green-400" : "bg-zinc-200"}`} />
                )}
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-zinc-100 p-8 shadow-sm">
            {step === 0 && (
              <div>
                <h1 className="text-2xl font-bold mb-1">Create your account</h1>
                <p className="text-zinc-500 text-sm mb-6">Free for 14 days. No credit card needed.</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1.5">Full name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInput("name", e.target.value)}
                      placeholder="Tony Morowksi"
                      className="w-full border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[--color-brand] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1.5">Email address</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInput("email", e.target.value)}
                      placeholder="tony@yourpizza.com"
                      className="w-full border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[--color-brand] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1.5">Password</label>
                    <input
                      type="password"
                      value={formData.password}
                      onChange={(e) => handleInput("password", e.target.value)}
                      placeholder="At least 8 characters"
                      className="w-full border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[--color-brand] focus:border-transparent"
                    />
                  </div>
                </div>
                <button
                  onClick={() => setStep(1)}
                  disabled={!formData.email || !formData.name || !formData.password}
                  className="mt-6 w-full bg-[--color-brand] text-white font-semibold py-3 rounded-xl hover:bg-[--color-brand-dark] transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  Continue <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {step === 1 && (
              <div>
                <h1 className="text-2xl font-bold mb-1">Tell us about your restaurant</h1>
                <p className="text-zinc-500 text-sm mb-6">We&apos;ll set up your ordering page with this info.</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1.5">Restaurant name</label>
                    <input
                      type="text"
                      value={formData.restaurantName}
                      onChange={(e) => handleInput("restaurantName", e.target.value)}
                      placeholder="Tony's New York Pizza"
                      className="w-full border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[--color-brand] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1.5">Phone number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInput("phone", e.target.value)}
                      placeholder="(555) 123-4567"
                      className="w-full border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[--color-brand] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1.5">Address</label>
                    <input
                      type="text"
                      value={formData.address}
                      onChange={(e) => handleInput("address", e.target.value)}
                      placeholder="123 Main St, Brooklyn, NY 11201"
                      className="w-full border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[--color-brand] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1.5">Your URL will be</label>
                    <div className="flex items-center border border-zinc-200 rounded-xl overflow-hidden">
                      <span className="bg-zinc-50 px-4 py-3 text-zinc-400 text-sm border-r border-zinc-200 shrink-0">
                        morowskispizza.com/
                      </span>
                      <input
                        type="text"
                        placeholder={formData.restaurantName.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") || "tonys-pizza"}
                        className="flex-1 px-3 py-3 text-sm focus:outline-none"
                        readOnly
                        value={formData.restaurantName.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setStep(0)}
                    className="px-6 py-3 border border-zinc-200 text-zinc-700 font-semibold rounded-xl hover:bg-zinc-50 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(2)}
                    disabled={!formData.restaurantName || !formData.phone}
                    className="flex-1 bg-[--color-brand] text-white font-semibold py-3 rounded-xl hover:bg-[--color-brand-dark] transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    Continue <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h1 className="text-2xl font-bold mb-1">Choose your plan</h1>
                <p className="text-zinc-500 text-sm mb-6">Free for 14 days. Cancel anytime.</p>
                <div className="space-y-3 mb-6">
                  {plans.map((plan) => (
                    <button
                      key={plan.id}
                      onClick={() => setSelectedPlan(plan.id)}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                        selectedPlan === plan.id
                          ? "border-[--color-brand] bg-red-50"
                          : "border-zinc-100 hover:border-zinc-200"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold">{plan.name}</span>
                          {plan.popular && (
                            <span className="bg-[--color-brand] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                              Popular
                            </span>
                          )}
                        </div>
                        <span className="font-bold">${plan.price}<span className="text-zinc-500 font-normal text-xs">/mo</span></span>
                      </div>
                      <div className="flex flex-wrap gap-x-3 gap-y-1">
                        {plan.features.map((f) => (
                          <span key={f} className="text-xs text-zinc-600 flex items-center gap-1">
                            <CheckCircle className="w-3 h-3 text-green-500" /> {f}
                          </span>
                        ))}
                      </div>
                    </button>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(1)}
                    className="px-6 py-3 border border-zinc-200 text-zinc-700 font-semibold rounded-xl hover:bg-zinc-50 transition-colors"
                  >
                    Back
                  </button>
                  <Link
                    href="/dashboard"
                    className="flex-1 bg-[--color-brand] text-white font-semibold py-3 rounded-xl hover:bg-[--color-brand-dark] transition-colors flex items-center justify-center gap-2"
                  >
                    Start my free trial <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <p className="text-center text-zinc-400 text-xs mt-3">
                  No credit card required · 14 days free · Cancel anytime
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
