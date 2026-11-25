import React from 'react';
import { Star } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      quote: "The handwoven Dumbara throw arrived at our home in London within 5 days. The texture of the unbleached cotton and intricate indigo geometric motifs are breathtaking.",
      author: "Helena Thornfield",
      location: "London, United Kingdom",
      verified: "Verified Buyer • Dumbara Throw"
    },
    {
      quote: "The aroma of this Alba cinnamon when opening the jar is unlike anything available in standard supermarkets. True artisanal quality, packed with absolute care.",
      author: "David L. Miller",
      location: "Munich, Germany",
      verified: "Verified Buyer • Ceylon Spices"
    },
    {
      quote: "The heavy brass Pahana oil lamp is proudly placed in our home entrance in Sydney. Knowing 85% went straight to Somapala’s village guild makes it deeply meaningful.",
      author: "Ananya Senanayake",
      location: "Sydney, Australia",
      verified: "Verified Buyer • Brass Pahana"
    }
  ];

  return (
    <section className="py-20 bg-[#f7f4ec] border-b border-[#e7e0d2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-lanka-rust block mb-2">
            Collector Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-black text-lanka-dark tracking-tight">
            Cherished Across the Globe
          </h2>
          <p className="text-xs text-gray-500 mt-2">
            Discerning collectors and diaspora families in over 40 countries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-3xl border border-[#ded8cb] shadow-sm flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex gap-1 text-lanka-gold">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} className="w-4 h-4 fill-lanka-gold" />
                  ))}
                </div>
                <p className="font-serif italic text-sm text-gray-700 leading-relaxed">
                  "{r.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-stone-100">
                <p className="font-bold text-xs text-gray-900">{r.author}</p>
                <p className="text-[11px] text-gray-400">{r.location}</p>
                <p className="text-[10px] text-lanka-rust font-semibold mt-1">{r.verified}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
