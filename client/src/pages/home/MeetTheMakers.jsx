import React, { useState, useEffect } from 'react';
import ArtisanCard from '../../components/common/ArtisanCard';
import artisanService from '../../services/artisanService';

/**
 * MeetTheMakers Component
 * Fetches verified master artisans from the database and showcases them.
 */
export default function MeetTheMakers() {
  const [artisans, setArtisans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    artisanService
      .getAll()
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

  return (
    <section id="meet-the-makers" className="py-20 bg-cream border-b border-cream-dark" aria-labelledby="makers-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-terracotta block mb-2">
            Living Island Heritage
          </span>
          <h2 id="makers-heading" className="text-3xl sm:text-4xl font-serif font-black text-green tracking-tight">
            Bridging Ancestral Hands to the Modern World
          </h2>
          <p className="text-xs sm:text-sm text-brandText-muted mt-3 leading-relaxed">
            From remote valleys in Kandy to maritime workshops in Galle, meet the master custodians carrying forward crafts across generations.
          </p>
        </div>

        {/* Artisan Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="h-96 rounded-3xl bg-cream-dark/60 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {artisans.slice(0, 4).map((artisan) => (
              <ArtisanCard key={artisan._id || artisan.id} artisan={artisan} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
