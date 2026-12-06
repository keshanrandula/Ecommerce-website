import React, { useState, useEffect } from 'react';
import artisanService from '../services/artisanService';
import ArtisanCard from '../components/common/ArtisanCard';
import useSeo from '../hooks/useSeo';
import { Hammer, Search } from 'lucide-react';

/**
 * Artisans Directory Page (/artisans)
 * Lists all registered Sri Lankan artisan studios directly from MongoDB.
 */
export default function ArtisansDirectory() {
  useSeo(
    'Sri Lankan Master Artisans & Village Studios',
    'Discover verified Sri Lankan craftspeople, weavers, potters, brassmiths, and woodcarvers across the island.'
  );

  const [artisans, setArtisans] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    artisanService
      .getAll({ includeAll: true })
      .then((data) => {
        if (active && Array.isArray(data)) {
          setArtisans(data);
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

  const filtered = artisans.filter((a) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      a.name?.toLowerCase().includes(q) ||
      a.brandName?.toLowerCase().includes(q) ||
      a.craft?.toLowerCase().includes(q) ||
      a.location?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-cream-dark pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-[0.2em] text-terracotta mb-1">
            <Hammer className="w-3.5 h-3.5" aria-hidden="true" />
            Island Craft Directory
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif font-black text-green tracking-tight">
            Artisan Studios Across Sri Lanka
          </h1>
          <p className="text-xs sm:text-sm text-brandText-muted mt-1">
            Explore all {artisans.length} registered village workshops and master craft studios.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-brandText-light absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search artisan, studio, or city..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full border border-cream-dark bg-white text-xs text-brandText focus:outline-none focus:ring-1 focus:border-terracotta focus:ring-terracotta"
          />
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="h-96 rounded-3xl bg-cream-dark/60 animate-pulse" />
          ))}
        </div>
      ) : filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((artisan) => (
            <ArtisanCard key={artisan._id || artisan.id} artisan={artisan} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-3xl border border-cream-dark">
          <p className="text-sm font-serif font-bold text-green">No matching artisan studios found.</p>
        </div>
      )}
    </div>
  );
}
