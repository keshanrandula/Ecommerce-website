import React, { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="py-16 bg-[#f7f4ec] border-t border-[#e7e0d2]">
      <div className="max-w-2xl mx-auto px-4 text-center space-y-4">
        <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-lanka-rust block">
          Village Craft Dispatches
        </span>
        <h2 className="text-2xl sm:text-3xl font-serif font-black text-lanka-dark tracking-tight">
          Join the LankaCraft Gazette
        </h2>
        <p className="text-xs text-gray-600 max-w-md mx-auto">
          Receive stories of makers, exclusive releases of limited batches, and 10% off your first handmade heirloom.
        </p>

        {subscribed ? (
          <div className="p-3 bg-emerald-50 text-emerald-800 text-xs font-bold rounded-xl border border-emerald-200">
            Ayubowan! You are now subscribed to the Gazette.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto pt-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address..."
              required
              className="flex-1 px-4 py-2.5 bg-white border border-[#ded8cb] rounded-xl text-xs placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-lanka-rust"
            />
            <button
              type="submit"
              className="bg-lanka-rust hover:bg-lanka-rustHover text-white text-xs font-bold px-6 py-2.5 rounded-xl transition shadow"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
