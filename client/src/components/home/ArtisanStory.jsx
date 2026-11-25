import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Award } from 'lucide-react';
import { artisans } from '../../data/artisans';

export default function ArtisanStory() {
  return (
    <section id="artisans-section" className="py-20 bg-lanka-sand border-b border-[#e7e0d2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-lanka-rust block mb-2">
            Living Island Heritage
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-black text-lanka-dark tracking-tight">
            Bridging Ancestral Hands to the Modern World
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mt-3 leading-relaxed">
            From remote valleys in Kandy to maritime workshops in Galle, meet the master custodians carrying forward crafts across generations.
          </p>
        </div>

        {/* 3 Master Artisan Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {artisans.map((artisan) => (
            <div
              key={artisan.id}
              className="bg-white rounded-3xl border border-[#ded8cb] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Artisan Studio Workshop Photo */}
                <div className="relative h-56 bg-stone-900 overflow-hidden">
                  <img
                    src={artisan.studioImage}
                    alt={artisan.name}
                    className="w-full h-full object-cover transform hover:scale-105 transition duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 bg-lanka-dark/90 backdrop-blur-md text-lanka-gold text-[10px] font-bold px-3 py-1 rounded-md border border-white/10 uppercase tracking-wider">
                    {artisan.craft}
                  </span>
                </div>

                {/* Profile Details */}
                <div className="p-6 space-y-3">
                  <div>
                    <h3 className="text-xl font-serif font-bold text-gray-900">
                      {artisan.name}
                    </h3>
                    <p className="text-xs font-semibold text-lanka-rust">
                      {artisan.brandName}
                    </p>
                    <p className="text-[11px] text-gray-400 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-gray-400" />
                      {artisan.location}
                    </p>
                  </div>

                  <p className="text-xs text-gray-600 leading-relaxed font-sans">
                    {artisan.bio}
                  </p>
                </div>
              </div>

              {/* View Studio link */}
              <div className="p-6 pt-0 border-t border-stone-100 mt-4">
                <Link
                  to={`/artisan/${artisan.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-lanka-rust hover:text-lanka-rustHover group"
                >
                  <span>View Studio & Works ({artisan.worksCount} items)</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
