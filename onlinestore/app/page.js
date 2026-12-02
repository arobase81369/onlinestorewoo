
"use client";

import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for your interest in Arostore!");
    setEmail("");
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 px-6 py-16 text-white">

      <div className="max-w-3xl w-full text-center">

        {/* Brand Logo */}
        <div className="mb-12">
          <h2 className="text-4xl font-extrabold tracking-widest">
            ARO<span className="text-indigo-400">STORE</span>
          </h2>

          <p className="text-sm tracking-[0.35em] text-slate-400 mt-2">
            SHOP SMART. LIVE BETTER.
          </p>
        </div>

        {/* Coming Soon Badge */}
        <div className="inline-block rounded-full border border-indigo-400/40 bg-indigo-400/10 px-5 py-2 text-sm font-semibold text-indigo-300 mb-8">
          ✨ SOMETHING AMAZING IS COMING
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold leading-tight mb-6">
          Arostore

          <span className="block text-indigo-400 mt-2">
            E-Commerce Platform
          </span>
        </h1>

        {/* Tagline */}
        <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto mb-8">
          Discover a smarter way to shop. Explore quality products,
          enjoy a seamless shopping experience, and find everything
          you love — all in one place.
        </p>

        {/* Launch Message */}
        <h2 className="text-2xl sm:text-3xl font-bold mb-4">
          We're Launching Soon!
        </h2>

        <p className="text-slate-400 mb-10">
          We're working hard to bring you an exceptional online
          shopping experience. Stay tuned!
        </p>

        {/* Email Subscription */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mb-12"
        >
          <input
            type="email"
            required
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 rounded-xl bg-white/10 border border-white/20 px-5 py-4 outline-none focus:border-indigo-400 placeholder:text-slate-500"
          />

          <button
            type="submit"
            className="rounded-xl bg-indigo-500 hover:bg-indigo-600 px-7 py-4 font-semibold transition"
          >
            Notify Me
          </button>
        </form>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/10 pt-10">

          <div>
            <div className="text-3xl mb-3">🛍️</div>
            <h3 className="font-semibold mb-2">
              Quality Products
            </h3>
            <p className="text-sm text-slate-400">
              Carefully selected products for your needs.
            </p>
          </div>

          <div>
            <div className="text-3xl mb-3">🚀</div>
            <h3 className="font-semibold mb-2">
              Easy Shopping
            </h3>
            <p className="text-sm text-slate-400">
              Simple, smooth and convenient shopping.
            </p>
          </div>

          <div>
            <div className="text-3xl mb-3">🔒</div>
            <h3 className="font-semibold mb-2">
              Secure Payments
            </h3>
            <p className="text-sm text-slate-400">
              Secure and reliable checkout experience.
            </p>
          </div>

        </div>

        {/* Footer */}
        <footer className="mt-14 text-sm text-slate-500">
          © {new Date().getFullYear()} Arostore. All rights reserved.

          <p className="mt-2">
            Your Shopping Destination. Coming Soon!
          </p>
        </footer>

      </div>
    </main>
  );
}
