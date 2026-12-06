import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Award, Star, ArrowRight } from 'lucide-react';

/**
 * ArtisanCard Component
 * Reusable master artisan profile card showcasing living craft heritage.
 * 
 * Features:
 * - Studio workshop imagery with craft badge
 * - Master artisan name, studio brand, and geographic region
 * - Verified heritage badges and experience credentials
 * - Direct link to artisan's collection
 * 
 * @param {Object} props.artisan - Master artisan profile object
 */
export default function ArtisanCard({ artisan }) {
  return (
    <article className="group bg-white rounded-3xl border border-cream-dark overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* Studio / Workshop Photography */}
        <div className="relative h-60 bg-green-dark overflow-hidden">
          {artisan.studioImage || artisan.coverImage ? (
            <img
              src={artisan.studioImage || artisan.coverImage}
              alt={`${artisan.name} working in their studio in ${artisan.region || artisan.location}`}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-green-dark via-green to-emerald-800 text-gold font-serif font-black text-4xl">
              {(artisan.brandName || artisan.name || 'L').charAt(0)}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

          {/* Craft Discipline Badge */}
          <span className="absolute bottom-3 left-4 bg-green/90 backdrop-blur-md text-gold text-[10px] font-bold px-3 py-1 rounded-md border border-gold/20 uppercase tracking-wider shadow-sm">
            {artisan.craft}
          </span>
        </div>

        {/* Content Section */}
        <div className="p-6 space-y-3">
          {/* Artisan Title & Studio */}
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-serif font-bold text-brandText group-hover:text-green transition">
                {artisan.name}
              </h3>
              <div className="flex items-center gap-1 text-gold text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-gold text-gold" aria-hidden="true" />
                <span>{artisan.rating}</span>
              </div>
            </div>

            <p className="text-xs font-semibold text-terracotta">
              {artisan.brandName}
            </p>

            <p className="text-[11px] text-brandText-muted flex items-center gap-1 mt-1">
              <MapPin className="w-3 h-3 text-gold shrink-0" aria-hidden="true" />
              <span>{artisan.region || artisan.location}</span>
            </p>
          </div>

          {/* Short Story */}
          <p className="text-xs text-brandText-muted leading-relaxed font-sans line-clamp-3">
            {artisan.story || artisan.bio || `Verified Sri Lankan artisan workshop specializing in ${artisan.craft}.`}
          </p>

          {/* Badges List */}
          {artisan.badges && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {artisan.badges.slice(0, 2).map((badge, idx) => (
                <span
                  key={idx}
                  className="text-[10px] font-semibold bg-cream text-green-dark px-2.5 py-0.5 rounded-full border border-cream-dark"
                >
                  {badge}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer Link */}
      <div className="p-6 pt-0 border-t border-cream mt-2">
        <Link
          to={`/artisan/${artisan._id || artisan.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-terracotta hover:text-terracotta-hover transition group/link focus-visible:ring-1 focus-visible:ring-terracotta rounded"
        >
          <span>View Studio & Works ({artisan.worksCount || 12} pieces)</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
