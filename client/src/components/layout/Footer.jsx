import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Award, Heart, ShieldCheck, Sparkles } from 'lucide-react';

/**
 * Footer Component
 * Features:
 * - Brand story and safeguarding of Sri Lankan intangible cultural heritage
 * - Physical studio guild locations (Kandy, Colombo)
 * - Accessible categorized navigation links (Catalog, Artisan Support, Company)
 * - 85%+ Direct Artisan Remittance & Fair Trade Ethical Guarantee
 */
export default function Footer() {
  return (
    <footer className="bg-green-dark text-cream/80 pt-16 pb-12 border-t border-green/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Value Pillars Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 pb-12 border-b border-cream/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green text-gold flex items-center justify-center shrink-0 border border-gold/20">
              <Sparkles className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">100% Handcrafted</h4>
              <p className="text-xs text-cream/70">Authentic island masterworks</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green text-gold flex items-center justify-center shrink-0 border border-gold/20">
              <Heart className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Direct Maker Remittance</h4>
              <p className="text-xs text-cream/70">85%+ proceeds returned to artisans</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green text-gold flex items-center justify-center shrink-0 border border-gold/20">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Protected Provenance</h4>
              <p className="text-xs text-cream/70">Certified village guild origin</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green text-gold flex items-center justify-center shrink-0 border border-gold/20">
              <Award className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Eco-Conscious Air Transit</h4>
              <p className="text-xs text-cream/70">Zero-plastic recyclable packaging</p>
            </div>
          </div>
        </div>

        {/* 4-Column Grid: Brand Info, Catalog, Artisan Support, Ethical Guarantee */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-12 border-b border-cream/10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-green text-gold flex items-center justify-center font-bold border border-gold/30">
                L
              </div>
              <span className="text-2xl font-serif font-black text-white">
                Lanka<span className="text-terracotta">Craft</span>
              </span>
            </Link>

            <p className="text-xs text-cream/70 max-w-sm leading-relaxed font-sans">
              Dedicated to safeguarding Sri Lanka's intangible cultural heritage. Connecting master ceramicists, Dumbara weavers, and brass sculptors directly with collectors worldwide.
            </p>

            <div className="space-y-2 text-xs text-cream/60 pt-2">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
                <span>Kandy Heritage Guild: 14 Dalada Veediya, Kandy, Sri Lanka</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
                <span>Colombo Dispatch Hub: 28 Horton Place, Colombo 07, Sri Lanka</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
                <span>+94 (11) 268-4500</span>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-widest text-gold mb-4">
              Explore Crafts
            </h5>
            <ul className="space-y-2 text-xs">
              <li><Link to="/shop" className="hover:text-white transition">All Masterworks</Link></li>
              <li><Link to="/shop?category=Ceylon Tea" className="hover:text-white transition">Ceylon Tea & Spices</Link></li>
              <li><Link to="/shop?category=Dumbara Weaving" className="hover:text-white transition">Dumbara Tapestries</Link></li>
              <li><Link to="/shop?category=Brass Ware" className="hover:text-white transition">Pilimathalawa Brass</Link></li>
              <li><Link to="/shop?category=Stoneware & Pottery" className="hover:text-white transition">Kelani Terracotta</Link></li>
            </ul>
          </div>

          {/* Artisan Support */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-widest text-gold mb-4">
              Artisan Support
            </h5>
            <ul className="space-y-2 text-xs">
              <li><Link to="/craft-map" className="hover:text-white transition">Interactive Craft Map</Link></li>
              <li><Link to="/about" className="hover:text-white transition">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition">Contact Us</Link></li>
              <li><Link to="/register" className="hover:text-white transition">Apply as Master Artisan</Link></li>
              <li><Link to="/artisan/dashboard" className="hover:text-white transition">Village Studio Portal</Link></li>
            </ul>
          </div>

          {/* Ethical Guarantee Box */}
          <div className="bg-green p-5 rounded-2xl border border-cream/10 space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-widest text-gold">
              Ethical Guarantee
            </h5>
            <p className="text-[11px] text-cream/80 leading-relaxed font-sans">
              Every purchase guarantees at least 85% net export remittance to the original village craft families.
            </p>
            <div className="flex items-center gap-2 pt-2 border-t border-cream/10 text-[10px] text-gold font-bold">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Certified Sri Lankan Origin</span>
            </div>
          </div>
        </div>

        {/* Bottom Credits & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-cream/50 gap-4">
          <p>&copy; {new Date().getFullYear()} LankaCraft Inc. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <span className="hover:text-cream/80 transition">Sri Lanka Heritage Trust Partner</span>
            <span>•</span>
            <span className="hover:text-cream/80 transition">UNESCO Intangible Cultural Heritage</span>
            <span>•</span>
            <span className="hover:text-cream/80 transition">Direct Artisan Remittance</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
