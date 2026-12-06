import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  ArrowRight,
  Sparkles,
  Hammer,
  Star,
  Compass,
  MessageCircle,
} from 'lucide-react';
import defaultRegions from '../../data/craftRegions';
import craftRegionService from '../../services/craftRegionService';
import artisanService from '../../services/artisanService';
import productService from '../../services/productService';
import { useCurrency } from '../../context/CurrencyContext';

/**
 * Interactive Sri Lanka Craft Map Component
 * Features a stylized heritage island map with animated craft hubs,
 * live regional filtering for artisans & products, and direct AI Concierge integration.
 */
export default function SriLankaCraftMap() {
  const [regions, setRegions] = useState(defaultRegions);
  const [selectedRegionId, setSelectedRegionId] = useState('kandy');
  const [allProducts, setAllProducts] = useState([]);
  const [allArtisans, setAllArtisans] = useState([]);
  const { format } = useCurrency();

  useEffect(() => {
    let active = true;
    Promise.all([
      craftRegionService.getAll(),
      productService.getAll(),
      artisanService.getAll(),
    ])
      .then(([regionData, prodData, artData]) => {
        if (!active) return;
        if (Array.isArray(regionData) && regionData.length > 0) {
          setRegions(regionData);
          setSelectedRegionId((prev) =>
            regionData.some((r) => (r.id || r.slug) === prev)
              ? prev
              : regionData[0].id || regionData[0].slug
          );
        }
        const prodList = Array.isArray(prodData) ? prodData : prodData?.products || [];
        setAllProducts(prodList);
        if (Array.isArray(artData)) {
          setAllArtisans(artData);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const selectedRegion =
    regions.find((r) => (r.id || r.slug) === selectedRegionId) || regions[0] || defaultRegions[0];

  const regionArtisans = useMemo(() => {
    const idSet = new Set(selectedRegion.artisanIds || []);
    const keywords = selectedRegion.keywords || [];
    const matched = allArtisans.filter((a) => {
      if (idSet.has(a.id) || idSet.has(a._id)) return true;
      const text = `${a.location || ''} ${a.region || ''} ${a.craft || ''} ${a.brandName || ''}`.toLowerCase();
      return keywords.some((kw) => text.includes(kw));
    });
    return (matched.length > 0 ? matched : allArtisans).slice(0, 2);
  }, [allArtisans, selectedRegion]);

  const regionProducts = useMemo(() => {
    const keywords = selectedRegion.keywords || [];
    const catFilter = (selectedRegion.categoryFilter || '').toLowerCase();
    const matches = allProducts.filter((p) => {
      const catMatch = catFilter && catFilter !== 'all' && p.category?.toLowerCase() === catFilter;
      const text = `${p.name || ''} ${p.location || ''} ${p.description || ''}`.toLowerCase();
      const keywordMatch = keywords.some((kw) => text.includes(kw));
      return catMatch || keywordMatch;
    });
    return matches.slice(0, 3);
  }, [allProducts, selectedRegion]);

  // Dispatch event to open CraftChatbot with a tailored regional question
  const handleAskBot = () => {
    const shortName = selectedRegion.name.split(' & ')[0];
    window.dispatchEvent(
      new CustomEvent('lankacraft:ask-bot', {
        detail: {
          regionName: selectedRegion.name,
          prompt: `Tell me about the heritage crafts, master artisans, and available products from ${selectedRegion.name} (${shortName}) with their prices.`,
        },
      })
    );
  };

  return (
    <section
      id="craft-map"
      className="py-16 sm:py-20 bg-white border-b border-cream-dark"
      aria-labelledby="craft-map-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-[0.2em] text-terracotta mb-2">
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            Interactive Craft Map
          </span>
          <h2
            id="craft-map-heading"
            className="text-3xl sm:text-4xl font-serif font-black text-green tracking-tight"
          >
            Explore Crafts by Sri Lankan Region
          </h2>
          <p className="text-xs sm:text-sm text-brandText-muted mt-3 leading-relaxed">
            Select a heritage hub on the island map to explore regional crafts, meet village makers, or ask our Craft AI Concierge for deeper heritage stories.
          </p>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Stylized Heritage Ocean & SVG Map */}
          <div className="lg:col-span-5 rounded-3xl border border-gold/30 bg-gradient-to-br from-[#0e291e] via-[#1B4332] to-[#123023] p-6 sm:p-7 flex flex-col justify-between space-y-5 shadow-xl relative overflow-hidden">
            {/* Top Bar */}
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-cream/80 relative z-10">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                Pearl of the Indian Ocean
              </span>
              <span className="text-gold">{regions.length} Craft Hubs</span>
            </div>

            {/* SVG Map Container */}
            <div className="w-full max-w-[310px] mx-auto relative z-10">
              <svg
                width="320"
                height="420"
                viewBox="0 0 320 420"
                className="w-full h-auto drop-shadow-2xl select-none"
                role="img"
                aria-label="Interactive Craft Map of Sri Lanka"
              >
                <defs>
                  <linearGradient id="islandLand" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FAF7F0" />
                    <stop offset="100%" stopColor="#E9E0CE" />
                  </linearGradient>
                  <radialGradient id="oceanHalo" cx="50%" cy="50%" r="55%">
                    <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Subtle Map Coordinate Grid */}
                <g stroke="#D4AF37" strokeOpacity="0.12" strokeWidth="1">
                  <line x1="20" y1="105" x2="300" y2="105" strokeDasharray="4 4" />
                  <line x1="20" y1="210" x2="300" y2="210" strokeDasharray="4 4" />
                  <line x1="20" y1="315" x2="300" y2="315" strokeDasharray="4 4" />
                  <line x1="160" y1="20" x2="160" y2="400" strokeDasharray="4 4" />
                </g>

                {/* Golden Halo behind Island */}
                <circle cx="160" cy="210" r="155" fill="url(#oceanHalo)" />

                {/* Sri Lanka Island Silhouette */}
                <path
                  d="M126 30
                     L144 26 L154 36 L146 48 L156 58
                     L174 78 L194 108 L208 134 L218 164
                     L232 198 L242 232 L240 264 L228 298
                     L206 326 L176 350 L144 364 L120 362
                     L102 346 L94 316 L88 282 L82 246
                     L86 212 L88 176 L86 142 L94 112
                     L102 88 L98 66 L112 46 Z"
                  fill="url(#islandLand)"
                  stroke="#D4AF37"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />

                {/* Jaffna Peninsula */}
                <path
                  d="M116 34 L138 30 L142 42 L122 46 Z"
                  fill="#2D6A4F"
                  fillOpacity="0.22"
                />

                {/* Central Highlands Contour */}
                <ellipse
                  cx="166"
                  cy="226"
                  rx="36"
                  ry="48"
                  fill="#2D6A4F"
                  fillOpacity="0.1"
                  stroke="#2D6A4F"
                  strokeOpacity="0.28"
                  strokeDasharray="3 3"
                />

                {/* Heritage Trade Route Arcs connecting hubs */}
                <path
                  d="M96 242 Q130 220 162 214 T176 252 M162 214 L166 178 M96 242 Q98 282 112 312 L128 338"
                  fill="none"
                  stroke="#C4622D"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />

                {/* Compass Rose Badge (Top Right) */}
                <g transform="translate(274, 52)" opacity="0.85">
                  <circle cx="0" cy="0" r="18" fill="#133325" stroke="#D4AF37" strokeWidth="1.2" />
                  <path d="M0 -13 L3 -3 L13 0 L3 3 L0 13 L-3 3 L-13 0 L-3 -3 Z" fill="#D4AF37" />
                  <text x="0" y="-22" textAnchor="middle" className="fill-gold text-[9px] font-bold">
                    N
                  </text>
                </g>

                {/* Interactive Region Pins */}
                {regions.map((region) => {
                  const rid = region.id || region.slug;
                  const isActive = rid === (selectedRegion.id || selectedRegion.slug);
                  const shortLabel = region.name.split(' ')[0];
                  const labelRight = region.coords.x >= 160;
                  return (
                    <g
                      key={rid}
                      onClick={() => setSelectedRegionId(rid)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedRegionId(rid);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`Select ${region.name}`}
                      aria-pressed={isActive}
                      className="cursor-pointer focus:outline-none group"
                    >
                      {isActive && (
                        <>
                          <circle
                            cx={region.coords.x}
                            cy={region.coords.y}
                            r="18"
                            fill="#C4622D"
                            fillOpacity="0.25"
                            className="animate-ping"
                          />
                          <circle
                            cx={region.coords.x}
                            cy={region.coords.y}
                            r="13"
                            fill="#C4622D"
                            fillOpacity="0.35"
                          />
                        </>
                      )}
                      <circle
                        cx={region.coords.x}
                        cy={region.coords.y}
                        r={isActive ? '7.5' : '5.5'}
                        fill={isActive ? '#C4622D' : '#1B4332'}
                        stroke={isActive ? '#FFFFFF' : '#D4AF37'}
                        strokeWidth="2.2"
                        className="transition-all duration-200"
                      />
                      <text
                        x={region.coords.x + (labelRight ? 11 : -11)}
                        y={region.coords.y + 4}
                        textAnchor={labelRight ? 'start' : 'end'}
                        className={`text-[10px] font-extrabold transition-colors ${
                          isActive ? 'fill-terracotta' : 'fill-green-dark'
                        }`}
                        style={{
                          paintOrder: 'stroke',
                          stroke: '#FAF7F0',
                          strokeWidth: '3.5px',
                          strokeLinejoin: 'round',
                        }}
                      >
                        {shortLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Quick Tap Region Pills */}
            <div className="w-full flex flex-wrap justify-center gap-1.5 pt-3 border-t border-white/10 relative z-10">
              {regions.map((region) => {
                const rid = region.id || region.slug;
                const isActive = rid === (selectedRegion.id || selectedRegion.slug);
                return (
                  <button
                    key={rid}
                    type="button"
                    onClick={() => setSelectedRegionId(rid)}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition flex items-center gap-1 ${
                      isActive
                        ? 'bg-terracotta text-white shadow-md ring-2 ring-gold/40'
                        : 'bg-white/10 text-cream/85 hover:bg-white/20 hover:text-white'
                    }`}
                  >
                    <MapPin className="w-3 h-3" aria-hidden="true" />
                    <span>{region.name.split(' & ')[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Selected Region Details, AI Concierge Action, Artisans & Crafts */}
          <div className="lg:col-span-7 bg-cream/60 rounded-3xl border border-cream-dark p-6 sm:p-8 flex flex-col justify-between space-y-6">
            {/* Region Title, Story & AI Button */}
            <div className="space-y-4 border-b border-cream-dark pb-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green text-gold text-[10px] font-bold uppercase tracking-wider">
                  <MapPin className="w-3 h-3" aria-hidden="true" />
                  {selectedRegion.province}
                </span>
                <span className="text-[11px] font-semibold text-terracotta">
                  {selectedRegion.tagline}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h3 className="text-2xl sm:text-3xl font-serif font-black text-green">
                  {selectedRegion.name}
                </h3>

                {/* Direct AI Chatbot Integration Button */}
                <button
                  type="button"
                  onClick={handleAskBot}
                  className="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green hover:bg-green-dark text-gold text-xs font-bold shadow-sm transition active:scale-95 border border-gold/30"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Ask AI About {selectedRegion.name.split(' & ')[0]}</span>
                </button>
              </div>

              <p className="text-xs sm:text-sm text-brandText-muted leading-relaxed">
                {selectedRegion.description}
              </p>

              {/* Signature Craft Badges */}
              <div className="flex flex-wrap gap-2 pt-1">
                {selectedRegion.signatureCrafts.map((craft) => (
                  <span
                    key={craft}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-cream-dark text-[11px] font-semibold text-brandText"
                  >
                    <Sparkles className="w-3 h-3 text-gold" aria-hidden="true" />
                    {craft}
                  </span>
                ))}
              </div>
            </div>

            {/* Regional Master Artisans */}
            <div className="space-y-3">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-brandText-muted flex items-center gap-1.5">
                <Hammer className="w-3.5 h-3.5 text-terracotta" aria-hidden="true" />
                <span>Master Artisans in {selectedRegion.name.split(' & ')[0]}</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {regionArtisans.map((artisan) => (
                  <Link
                    key={artisan._id || artisan.id}
                    to={`/artisan/${artisan._id || artisan.id}`}
                    className="bg-white p-3.5 rounded-2xl border border-cream-dark hover:border-terracotta transition flex items-center gap-3 group shadow-sm"
                  >
                    <img
                      src={artisan.avatar}
                      alt={artisan.name}
                      className="w-12 h-12 rounded-xl object-cover shrink-0 border border-cream-dark"
                      loading="lazy"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-green group-hover:text-terracotta truncate transition">
                        {artisan.name}
                      </p>
                      <p className="text-[11px] text-brandText-muted truncate">
                        {artisan.brandName}
                      </p>
                      <div className="flex items-center gap-2 mt-1 text-[10px] text-brandText-light">
                        <span className="inline-flex items-center gap-0.5 text-gold font-bold">
                          <Star className="w-3 h-3 fill-gold" aria-hidden="true" />
                          {artisan.rating}
                        </span>
                        <span>•</span>
                        <span>{artisan.experience}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Filtered Regional Crafts */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-brandText-muted">
                  Signature Crafts from this Region
                </h4>
                <Link
                  to={`/shop?category=${encodeURIComponent(selectedRegion.categoryFilter)}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-terracotta hover:underline"
                >
                  <span>View All in Shop</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              {regionProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {regionProducts.map((product) => {
                    const pid = product._id || product.id;
                    return (
                      <Link
                        key={pid}
                        to={`/product/${pid}`}
                        className="bg-white rounded-2xl border border-cream-dark overflow-hidden hover:border-terracotta transition group shadow-sm flex flex-col"
                      >
                        <div className="aspect-[4/3] bg-cream overflow-hidden">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                            loading="lazy"
                          />
                        </div>
                        <div className="p-3 space-y-1 flex-1 flex flex-col justify-between">
                          <p className="text-xs font-bold text-brandText group-hover:text-green line-clamp-2">
                            {product.name}
                          </p>
                          <p className="text-xs font-black text-terracotta">
                            {format(product.price)}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <div className="bg-white p-4 rounded-2xl border border-cream-dark text-xs text-brandText-muted">
                  Browse our full catalogue for {selectedRegion.categoryFilter} creations.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
