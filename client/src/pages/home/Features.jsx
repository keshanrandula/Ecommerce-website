import React from 'react';
import { Award, HeartHandshake, ShieldCheck, Plane } from 'lucide-react';

/**
 * Features Component (The LankaCraft Promise)
 * Highlights the 4 ethical and authentic pillars of LankaCraft.
 */
export default function Features() {
  const promises = [
    {
      icon: Award,
      title: "100% Authentic Heritage",
      description: "Directly sourced from verified Sri Lankan cottage guilds and living national treasures.",
    },
    {
      icon: HeartHandshake,
      title: "Direct from the Maker",
      description: "Zero middleman markups. Over 85% of each transaction reaches the craftsman directly.",
    },
    {
      icon: ShieldCheck,
      title: "Fair Living Wages",
      description: "Empowering rural villages, supporting female weavers, and sustaining apprenticeships.",
    },
    {
      icon: Plane,
      title: "Safe Global Delivery",
      description: "Carefully wrapped in biodegradable packaging with certified DHL express air transit.",
    },
  ];

  return (
    <section className="py-20 bg-cream-card/60 border-b border-cream-dark" aria-labelledby="promise-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-terracotta block mb-2">
            Our Guiding Pillars
          </span>
          <h2 id="promise-heading" className="text-3xl sm:text-4xl font-serif font-black text-green tracking-tight">
            The LankaCraft Promise
          </h2>
          <p className="text-xs text-brandText-muted mt-2">
            Every purchase preserves island craftsmanship and sustains real families.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {promises.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="bg-white p-7 rounded-3xl border border-cream-dark shadow-sm flex flex-col items-start space-y-4 hover:shadow-md transition"
              >
                <div className="w-11 h-11 rounded-2xl bg-cream text-terracotta flex items-center justify-center border border-cream-dark">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-brandText text-base mb-2">
                    {p.title}
                  </h3>
                  <p className="text-xs text-brandText-muted leading-relaxed font-sans">
                    {p.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
