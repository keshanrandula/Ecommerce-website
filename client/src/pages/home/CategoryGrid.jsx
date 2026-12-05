import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import productService from '../../services/productService';

/**
 * CategoryGrid Component
 * Fetches active heritage craft disciplines from the database and showcases them.
 */
export default function CategoryGrid() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    productService
      .getCategories()
      .then((data) => {
        if (active && Array.isArray(data)) {
          setCategories(data);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="py-16 md:py-20 bg-cream" aria-labelledby="heritage-crafts-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 pb-4 border-b border-cream-dark">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-terracotta block mb-1">
              Island Craft Heritage
            </span>
            <h2 id="heritage-crafts-heading" className="text-3xl font-serif font-black text-green tracking-tight">
              Explore Heritage Crafts
            </h2>
            <p className="text-xs text-brandText-muted mt-1 max-w-xl">
              Preserving century-old traditions across island regions: tea, textiles, wood, and brass.
            </p>
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-terracotta hover:text-terracotta-hover mt-3 sm:mt-0 group focus-visible:ring-1 focus-visible:ring-terracotta rounded"
          >
            <span>View all Craft Disciplines</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
          </Link>
        </div>

        {/* Category Image Cards */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="h-64 sm:h-72 rounded-2xl bg-cream-dark/60 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <Link
                key={cat._id || cat.id || cat.name}
                to={`/shop?category=${encodeURIComponent(cat.name)}`}
                className="group relative h-64 sm:h-72 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-end p-6 border border-cream-dark focus-visible:ring-2 focus-visible:ring-terracotta"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-dark/95 via-green/60 to-transparent" />

                <div className="relative z-10 space-y-1.5">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-gold bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10">
                    {cat.tagline}
                  </span>

                  <h3 className="text-xl font-serif font-bold text-white group-hover:text-gold transition">
                    {cat.name}
                  </h3>

                  <p className="text-xs text-cream/80 line-clamp-2 leading-relaxed font-sans">
                    {cat.description}
                  </p>

                  <div className="pt-2 flex items-center justify-between text-[11px] font-bold text-white/90">
                    <span>{cat.count ? `${cat.count} Masterworks` : 'Explore Collection'}</span>
                    <span className="text-gold group-hover:translate-x-1 transition-transform" aria-hidden="true">&rarr;</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
