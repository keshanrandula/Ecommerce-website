import React from 'react';
import { Link } from 'react-router-dom';
import useSeo from '../hooks/useSeo';
import {
  Sparkles,
  Heart,
  ShieldCheck,
  Award,
  Users,
  MapPin,
  ArrowRight,
  Compass,
  Hammer,
} from 'lucide-react';

/**
 * About Us Page (/about)
 * Shares LankaCraft's mission, direct fair-trade model, and Sri Lankan heritage craft pillars.
 */
export default function AboutUs() {
  useSeo(
    'About Us & Fair-Trade Heritage Mission',
    'Learn how LankaCraft preserves Sri Lankan intangible cultural heritage and returns 85%+ of net proceeds directly to village artisans.'
  );
  const pillars = [
    {
      title: 'Dumbara Heritage Looms',
      region: 'Central Province · Kandy',
      description:
        'Handwoven geometric tapestries crafted by multi-generational weaver families using natural cotton dyes and ancestral backstrap techniques.',
    },
    {
      title: 'Pilimathalawa Brass & Lacquer',
      region: 'Kandy District',
      description:
        'Lost-wax cast ceremonial oil lamps, temple bowls, and hand-turned Matale lacquerware finished without synthetic coatings.',
    },
    {
      title: 'Kelaniya Terracotta & Ceylon Tea',
      region: 'Western & Hill Country',
      description:
        'Wheel-thrown clay vessels cured in wood-fired kilns alongside single-estate highland teas and heirloom spices.',
    },
  ];

  const stats = [
    { label: 'Direct Maker Remittance', value: '85%+', icon: Heart },
    { label: 'Village Craft Studios', value: '140+', icon: Hammer },
    { label: 'Sri Lankan Provinces', value: '9', icon: MapPin },
    { label: 'Verified Provenance', value: '100%', icon: ShieldCheck },
  ];

  return (
    <div className="bg-cream">
      {/* Hero Banner */}
      <section className="bg-green-dark text-cream py-16 sm:py-20 border-b border-green/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green border border-gold/30 text-gold text-[10px] font-bold uppercase tracking-[0.2em]">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Our Heritage Story
            </span>
            <h1 className="text-3xl sm:text-5xl font-serif font-black text-white leading-tight">
              Preserving Sri Lanka&apos;s Living Craft Heritage
            </h1>
            <p className="text-sm sm:text-base text-cream/80 leading-relaxed">
              LankaCraft connects master ceramicists, Dumbara weavers, brass sculptors, and highland tea estates directly with appreciative collectors worldwide — ensuring ancestral skills thrive for generations to come.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-terracotta hover:bg-terracotta-hover text-white text-xs font-bold uppercase tracking-wider transition shadow-sm"
              >
                <span>Explore Masterworks</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-bold uppercase tracking-wider transition"
              >
                <span>Contact Our Guild</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-white p-5 sm:p-6 rounded-2xl border border-cream-dark shadow-sm flex items-center gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-green/10 text-green flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-2xl font-serif font-black text-green">{stat.value}</p>
                  <p className="text-[11px] font-semibold text-brandText-muted">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mission & Fair Trade Charter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-terracotta">
              Why LankaCraft Exists
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-green">
              Fair-Trade Direct from Village Workshops
            </h2>
            <p className="text-sm text-brandText-muted leading-relaxed">
              For decades, rural Sri Lankan artisans relied on middlemen who captured most of the retail value while makers struggled to sustain their studios. LankaCraft flips that model.
            </p>
            <p className="text-sm text-brandText-muted leading-relaxed">
              Every listed piece is vetted for authentic origin, tagged with its maker&apos;s village studio, and shipped in zero-plastic recyclable packaging — returning at least 85% of net proceeds directly to the artisan family.
            </p>
          </div>

          <div className="bg-white p-7 rounded-3xl border border-cream-dark shadow-sm space-y-5">
            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-terracotta/10 text-terracotta flex items-center justify-center shrink-0">
                <Users className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-green">Artisan-First Governance</h3>
                <p className="text-xs text-brandText-muted mt-1 leading-relaxed">
                  Makers set their own studio pricing and manage inventory directly through the LankaCraft Artisan Studio portal.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-green/10 text-green flex items-center justify-center shrink-0">
                <Award className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-green">Verified Cultural Provenance</h3>
                <p className="text-xs text-brandText-muted mt-1 leading-relaxed">
                  Each craft carries documentation of its technique, natural materials, and regional cooperative lineage.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-gold/20 text-green flex items-center justify-center shrink-0">
                <Compass className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-green">Island-to-World Dispatch</h3>
                <p className="text-xs text-brandText-muted mt-1 leading-relaxed">
                  From our Kandy Heritage Guild and Colombo Dispatch Hub, fragile ceramics and textiles travel safely to collectors globally.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Craft Pillars */}
        <div className="space-y-6">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-terracotta">
              Signature Disciplines
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-green mt-1">
              Crafted Across Nine Provinces
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-white p-6 rounded-2xl border border-cream-dark shadow-sm space-y-2.5"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-terracotta">
                  {pillar.region}
                </span>
                <h3 className="text-lg font-serif font-bold text-green">{pillar.title}</h3>
                <p className="text-xs text-brandText-muted leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-green text-cream p-8 sm:p-10 rounded-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-serif font-black text-white">
              Are you a Sri Lankan Craftsperson?
            </h2>
            <p className="text-xs sm:text-sm text-cream/80 max-w-xl">
              Join our certified guild to showcase your handmade work to global collectors with zero middleman fees.
            </p>
          </div>
          <Link
            to="/register"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold hover:bg-gold/90 text-green-dark text-xs font-bold uppercase tracking-wider transition"
          >
            <span>Join as an Artisan</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
