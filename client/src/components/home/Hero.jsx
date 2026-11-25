import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, HeartHandshake, Leaf, Award } from 'lucide-react';

export default function Hero() {
  return (
    <div>
      {/* Main Hero Container with Sri Lankan Workshop Atmosphere */}
      <section className="relative bg-lanka-dark text-white overflow-hidden py-16 md:py-24 border-b border-lanka-darker">
        {/* Background Image with Dark Vignette Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1800&q=85"
            alt="Sri Lankan master potter at work in historic workshop"
            className="w-full h-full object-cover object-center opacity-30 mix-blend-luminosity filter contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-lanka-darker via-lanka-dark/95 to-lanka-dark/70" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-6">
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-widest uppercase text-lanka-gold">
              <span>Handmade Direct From Sri Lanka</span>
            </div>

            {/* Headline matching screenshot */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight leading-[1.1] text-white">
              Handmade in Sri Lanka. <br />
              <span className="italic font-normal text-[#f4efe4]">Delivered to your door.</span>
            </h1>

            {/* Subtext */}
            <p className="text-sm sm:text-base text-[#d8d3c5] max-w-xl leading-relaxed font-sans font-normal">
              Discover rare vintage crafts, single-estate Ceylon teas, handwoven Dumbara textiles, and ancestral brass carvings directly from village masters and cooperative guilds across the island.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2.5 bg-lanka-rust hover:bg-lanka-rustHover text-white font-bold text-xs uppercase tracking-wider px-7 py-4 rounded-xl shadow-lg shadow-lanka-rust/30 transition transform active:scale-95"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="#artisans-section"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider px-7 py-4 rounded-xl border border-white/25 backdrop-blur-sm transition"
              >
                <span>Meet the Artisans</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Trust Strip directly underneath hero */}
      <div className="bg-lanka-darker text-white py-5 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
            <div className="flex items-center gap-3 justify-center md:justify-start">
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-lanka-gold shrink-0">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white leading-tight">100% Certified Authentic</p>
                <p className="text-[10px] text-gray-400">Handmade by island masters</p>
              </div>
            </div>

            <div className="flex items-center gap-3 justify-center md:justify-start">
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-lanka-gold shrink-0">
                <HeartHandshake className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white leading-tight">Direct to Artisan Purchase</p>
                <p className="text-[10px] text-gray-400">85%+ proceeds to makers</p>
              </div>
            </div>

            <div className="flex items-center gap-3 justify-center md:justify-start">
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-lanka-gold shrink-0">
                <Leaf className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white leading-tight">Carbon-Neutral Shipping</p>
                <p className="text-[10px] text-gray-400">Recyclable packaging</p>
              </div>
            </div>

            <div className="flex items-center gap-3 justify-center md:justify-start">
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-lanka-gold shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white leading-tight">Fair Trade Guaranteed</p>
                <p className="text-[10px] text-gray-400">Ethical wages & community</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
