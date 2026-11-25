import React from 'react';

export default function ProcessSteps() {
  const steps = [
    {
      number: "1",
      title: "Discover & Choose",
      desc: "Browse authenticated masterworks, single-estate teas, and textiles from island cooperatives."
    },
    {
      number: "2",
      title: "Crafted & Packed with Care",
      desc: "Makers hand-inspect each piece and carefully prepare it using eco-friendly natural padding."
    },
    {
      number: "3",
      title: "Delivered to Your Door",
      desc: "Tracked air express delivery to your home anywhere in the world with fair trade provenance certificate."
    }
  ];

  return (
    <section className="py-20 bg-lanka-sand border-b border-[#e7e0d2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-lanka-rust block mb-2">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-black text-lanka-dark tracking-tight">
            Connecting You to Village Studios in 3 Steps
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector line for desktop */}
          <div className="hidden md:block absolute top-1/4 left-1/6 right-1/6 h-0.5 bg-[#ded8cb] -z-0" />

          {steps.map((s, idx) => (
            <div key={idx} className="relative z-10 text-center px-4 space-y-4">
              <div className="w-14 h-14 rounded-full bg-lanka-dark text-white font-serif font-bold text-xl flex items-center justify-center mx-auto shadow-md border-4 border-lanka-sand">
                {s.number}
              </div>
              <h3 className="font-serif font-bold text-gray-900 text-lg">
                {s.title}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed max-w-xs mx-auto">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
