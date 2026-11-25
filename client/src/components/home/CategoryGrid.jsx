import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { categories } from '../../data/products';

export default function CategoryGrid() {
  return (
    <section className="py-16 md:py-20 bg-lanka-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 pb-4 border-b border-[#e7e0d2]">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-lanka-rust block mb-1">
              Island Craft Heritage
            </span>
            <h2 className="text-3xl font-serif font-black text-lanka-dark tracking-tight">
              Explore Heritage Crafts
            </h2>
            <p className="text-xs text-gray-600 mt-1 max-w-xl">
              Preserving century-old traditions across island regions: tea, textiles, wood, and brass.
            </p>
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-lanka-rust hover:text-lanka-rustHover mt-3 sm:mt-0 group"
          >
            <span>View all Craft Disciplines</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition" />
          </Link>
        </div>

        {/* 6 Category Image Cards with Rich Dark Overlays */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/shop?category=${encodeURIComponent(cat.name)}`}
              className="group relative h-64 sm:h-72 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-end p-6 border border-stone-200"
            >
              {/* Card Photo */}
              <img
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-lanka-darker/95 via-lanka-dark/60 to-transparent" />

              {/* Tag / Category Badge */}
              <div className="relative z-10 space-y-1.5">
                <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-lanka-gold bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10">
                  {cat.tagline}
                </span>

                <h3 className="text-xl font-serif font-bold text-white group-hover:text-lanka-gold transition">
                  {cat.name}
                </h3>

                <p className="text-xs text-gray-300 line-clamp-2 leading-relaxed font-sans">
                  {cat.description}
                </p>

                <div className="pt-2 flex items-center justify-between text-[11px] font-bold text-white/80">
                  <span>{cat.count} Masterworks</span>
                  <span className="text-lanka-gold group-hover:translate-x-1 transition">&rarr;</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
