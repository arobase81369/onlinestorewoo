
"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [email, setEmail] = useState("");

  useEffect(() => {
    const launchDate = new Date("2027-01-01T00:00:00").getTime();

    const updateCountdown = () => {
      const distance = launchDate - Date.now();

      if (distance <= 0) {
        setTime({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTime({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((distance / (1000 * 60)) % 60),
        seconds: Math.floor((distance / 1000) % 60),
      });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert("Thank you! We'll notify you when Arostore launches.");
    setEmail("");
  };

  return (
    <main className="min-h-screen bg-[#101010] text-white flex flex-col">

      {/* Header */}
      <header className="w-full px-6 md:px-16 py-7 flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-widest">
          ARO<span className="text-orange-500">STORE</span>
        </h1>

        <span className="text-xs tracking-[0.25em] text-gray-400 uppercase">
          Coming Soon
        </span>
      </header>

      {/* Hero */}
      <section className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="max-w-4xl w-full text-center">

          <p className="text-orange-500 tracking-[0.35em] text-sm uppercase mb-6">
            Something exciting is coming
          </p>

          <h2 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Shopping is about
            <br />
            to get <span className="text-orange-500">better.</span>
          </h2>

          <p className="text-gray-400 max-w-xl mx-auto text-lg leading-relaxed mb-12">
            Arostore is getting ready to bring you an amazing
            online shopping experience. Discover quality products,
            great deals and effortless shopping.
          </p>

          {/* Countdown */}
          <div className="grid grid-cols-4 gap-3 max-w-xl mx-auto mb-14">
            {[
              ["Days", time.days],
              ["Hours", time.hours],
              ["Minutes", time.minutes],
              ["Seconds", time.seconds],
            ].map(([label, value]) => (
              <div
                key={label}
                className="bg-[#1d1d1d] border border-gray-800 rounded-xl p-4"
              >
                <div className="text-3xl md:text-5xl font-bold text-orange-500">
                  {String(value).padStart(2, "0")}
                </div>
                <div className="text-xs text-gray-400 mt-2 uppercase tracking-widest">
                  {label}
                </div>
              </div>
            ))}
          </div>

          {/* Email Subscription */}
          <div className="max-w-lg mx-auto">
            <h3 className="text-xl font-semibold mb-3">
              Be the first to know!
            </h3>

            <p className="text-gray-400 text-sm mb-6">
              Subscribe to get notified when we launch.
            </p>

            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-3"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 bg-[#1d1d1d] border border-gray-700 rounded-lg px-5 py-4 outline-none focus:border-orange-500"
              />

              <button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-4 rounded-lg transition"
              >
                Notify Me
              </button>
            </form>

            <p className="text-xs text-gray-500 mt-4">
              Stay tuned. Something amazing is on its way!
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 px-6 md:px-16 py-7 flex flex-col md:flex-row justify-between items-center gap-3 text-sm text-gray-500">
        <p>© {new Date().getFullYear()} Arostore. All rights reserved.</p>
        <p>Designed for a better shopping experience.</p>
      </footer>
    </main>
  );
}
