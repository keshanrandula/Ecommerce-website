import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, HeartHandshake, Leaf, Award } from 'lucide-react';

/**
 * Hero Component
 * Premium boutique hero with dark Sri Lankan artisan workshop atmosphere
 * Includes headline, dual CTA buttons, and a 4-pillar trust strip.
 */
export default function Hero() {
  return (
    <div>
      {/* Main Hero Container */}
      <section className="relative bg-green text-white overflow-hidden py-14 md:py-20 border-b border-green-dark">
        {/* Subtle Atmospheric Background Texture */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1800&q=85"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-center opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-dark via-green/95 to-green/80" />
        </div>

        {/* Subtle Watermark Lotus Motif with Soft Shadow */}
        <div
          className="absolute -left-8 -bottom-12 w-80 h-80 sm:w-[28rem] sm:h-[28rem] text-white/10 pointer-events-none z-0 drop-shadow-[0_18px_35px_rgba(0,0,0,0.45)]"
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
            <path d="M12 2C12 2 8 6 8 11C8 14.5 10 17 12 19C14 17 16 14.5 16 11C16 6 12 2 12 2Z" />
            <path d="M6 12C6 12 3 15 5 18C7 20 10 19 12 19C10 17 8 14.5 6 12Z" />
            <path d="M18 12C18 12 21 15 19 18C17 20 14 19 12 19C14 17 16 14.5 18 12Z" />
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Copy & CTAs */}
            <div className="lg:col-span-7 space-y-6">
              {/* Tag Badge */}
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-widest uppercase text-gold animate-fade-in-up">
                <span>Handmade Direct From Sri Lanka</span>
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight leading-[1.1] text-white animate-fade-in-up animate-delay-100">
                Handmade in Sri Lanka. <br />
                <span className="italic font-normal text-cream">Delivered to your door.</span>
              </h1>

              {/* Subtext */}
              <p className="text-sm sm:text-base text-cream/85 max-w-xl leading-relaxed font-sans font-normal animate-fade-in-up animate-delay-200">
                Discover rare vintage crafts, single-estate Ceylon teas, handwoven Dumbara textiles, and ancestral brass carvings directly from village masters and cooperative guilds across the island.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2 animate-fade-in-up animate-delay-300">
                <Link
                  to="/shop"
                  className="group w-full sm:w-auto justify-center inline-flex items-center gap-2.5 bg-terracotta hover:bg-terracotta-hover text-white font-bold text-xs uppercase tracking-wider px-7 py-4 rounded-xl shadow-lg shadow-terracotta/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl active:scale-95 focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </Link>

                <a
                  href="#meet-the-makers"
                  className="w-full sm:w-auto justify-center inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider px-7 py-4 rounded-xl border border-white/25 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 active:scale-95 focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Meet the Artisans</span>
                </a>
              </div>
            </div>

            {/* Right Column: Vivid Craft Showcase Visual */}
            <div className="lg:col-span-5 animate-fade-in-up animate-delay-200">
              <div className="relative rounded-3xl overflow-hidden border-2 border-gold/30 shadow-2xl bg-green-dark aspect-[4/3] lg:aspect-[5/4] group animate-float-slow">
                <img
                  src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1200&q=85"
                  alt="Sri Lankan master artisan crafting terracotta pottery in a traditional workshop"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                {/* Floating Craft Lineage Caption */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3.5 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[9px] uppercase font-bold tracking-widest text-gold block">
                      Featured Village Craft
                    </span>
                    <p className="font-serif font-bold text-sm text-white">
                      Kelaniya Terracotta &amp; Handlooms
                    </p>
                  </div>
                  <Link
                    to="/shop"
                    className="px-3 py-1.5 rounded-xl bg-terracotta hover:bg-terracotta-hover text-white text-[10px] font-bold uppercase tracking-wider shrink-0 transition"
                  >
                    Explore
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Trust Strip directly underneath hero */}
      <div className="bg-green-dark text-white py-5 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
            <div className="flex items-center gap-3 justify-center md:justify-start">
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-gold shrink-0 border border-gold/20">
                <Award className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold text-white leading-tight">100% Certified Authentic</p>
                <p className="text-[10px] text-cream/60">Handmade by island masters</p>
              </div>
            </div>

            <div className="flex items-center gap-3 justify-center md:justify-start">
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-gold shrink-0 border border-gold/20">
                <HeartHandshake className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold text-white leading-tight">Direct to Artisan Purchase</p>
                <p className="text-[10px] text-cream/60">85%+ proceeds to makers</p>
              </div>
            </div>

            <div className="flex items-center gap-3 justify-center md:justify-start">
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-gold shrink-0 border border-gold/20">
                <Leaf className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold text-white leading-tight">Carbon-Neutral Shipping</p>
                <p className="text-[10px] text-cream/60">Recyclable packaging</p>
              </div>
            </div>

            <div className="flex items-center gap-3 justify-center md:justify-start">
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-gold shrink-0 border border-gold/20">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold text-white leading-tight">Fair Trade Guaranteed</p>
                <p className="text-[10px] text-cream/60">Ethical wages & community</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
