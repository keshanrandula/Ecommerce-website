import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Sparkles, Hammer, Star, Compass } from 'lucide-react';
import craftRegions, { craftRegionMap } from '../../data/craftRegions';
import artisanService from '../../services/artisanService';
import productService from '../../services/productService';
import { useCurrency } from '../../context/CurrencyContext';

/**
 * Interactive Sri Lanka Craft Map Component
 * Allows users to click heritage regions on an SVG map of Sri Lanka
 * to filter and explore regional crafts and master artisans.
 */
export default function SriLankaCraftMap() {
  const [selectedRegionId, setSelectedRegionId] = useState('kandy');
  const [allProducts, setAllProducts] = useState([]);
  const [allArtisans, setAllArtisans] = useState([]);
  const { format } = useCurrency();

  useEffect(() => {
    let active = true;
    Promise.all([productService.getAll(), artisanService.getAll()])
      .then(([prodData, artData]) => {
        if (!active) return;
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

  const selectedRegion = craftRegionMap[selectedRegionId] || craftRegions[0];

  // Match artisans belonging to the selected region (supports both DB records and IDs)
  const regionArtisans = useMemo(() => {
    const idSet = new Set(selectedRegion.artisanIds);
    const matched = allArtisans.filter((a) => {
      if (idSet.has(a.id) || idSet.has(a._id)) return true;
      const text = `${a.location || ''} ${a.region || ''} ${a.craft || ''} ${a.brandName || ''}`.toLowerCase();
      return selectedRegion.keywords.some((kw) => text.includes(kw));
    });
    return (matched.length > 0 ? matched : allArtisans).slice(0, 2);
  }, [allArtisans, selectedRegion]);

  // Filter products matching the selected region's category or keywords
  const regionProducts = useMemo(() => {
    const matches = allProducts.filter((p) => {
      const catMatch =
        p.category?.toLowerCase() === selectedRegion.categoryFilter.toLowerCase();
      const text = `${p.name || ''} ${p.location || ''} ${p.description || ''}`.toLowerCase();
      const keywordMatch = selectedRegion.keywords.some((kw) => text.includes(kw));
      return catMatch || keywordMatch;
    });
    return matches.slice(0, 3);
  }, [allProducts, selectedRegion]);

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
            Click any heritage craft hub on the island map to discover regional techniques, master artisans, and authentic handcrafted pieces.
          </p>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive SVG Map of Sri Lanka */}
          <div className="lg:col-span-5 bg-cream rounded-3xl border border-cream-dark p-6 sm:p-8 flex flex-col items-center space-y-5 shadow-sm">
            <div className="w-full flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-brandText-muted">
              <span>Sri Lanka Craft Hubs</span>
              <span className="text-terracotta">{craftRegions.length} Active Regions</span>
            </div>

            <div className="w-full max-w-[300px] mx-auto">
              <svg
                width="320"
                height="420"
                viewBox="0 0 320 420"
                className="w-full h-auto drop-shadow-sm select-none"
                role="img"
                aria-label="Interactive Craft Map of Sri Lanka"
              >
                {/* Ocean / Grid subtle backdrop */}
                <defs>
                  <radialGradient id="islandGlow" cx="50%" cy="50%" r="55%">
                    <stop offset="0%" stopColor="#1B4332" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#1B4332" stopOpacity="0.04" />
                  </radialGradient>
                </defs>
                <circle cx="160" cy="215" r="150" fill="url(#islandGlow)" />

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
                  fill="#1B4332"
                  fillOpacity="0.92"
                  stroke="#D4AF37"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />

                {/* Jaffna Peninsula / Northern Lagoon detail */}
                <path
                  d="M116 34 L138 30 L142 42 L122 46 Z"
                  fill="#2D6A4F"
                  fillOpacity="0.65"
                />

                {/* Subtle Highland Contour */}
                <ellipse
                  cx="166"
                  cy="228"
                  rx="36"
                  ry="46"
                  fill="#D4AF37"
                  fillOpacity="0.1"
                  stroke="#D4AF37"
                  strokeOpacity="0.3"
                  strokeDasharray="3 3"
                />

                {/* Interactive Region Pins */}
                {craftRegions.map((region) => {
                  const isActive = region.id === selectedRegionId;
                  return (
                    <g
                      key={region.id}
                      onClick={() => setSelectedRegionId(region.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedRegionId(region.id);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`Select ${region.name}`}
                      aria-pressed={isActive}
                      className="cursor-pointer focus:outline-none group"
                    >
                      {/* Pulsing halo for active pin */}
                      {isActive && (
                        <circle
                          cx={region.coords.x}
                          cy={region.coords.y}
                          r="15"
                          fill="#C4622D"
                          fillOpacity="0.32"
                        />
                      )}
                      <circle
                        cx={region.coords.x}
                        cy={region.coords.y}
                        r={isActive ? '8' : '6'}
                        fill={isActive ? '#C4622D' : '#D4AF37'}
                        stroke="#FFFFFF"
                        strokeWidth="2"
                        className="transition-all duration-200"
                      />
                      {/* Label pill */}
                      <text
                        x={region.coords.x + (region.coords.x > 165 ? 11 : -11)}
                        y={region.coords.y + 4}
                        textAnchor={region.coords.x > 165 ? 'start' : 'end'}
                        className={`text-[10px] font-bold transition-colors ${
                          isActive ? 'fill-terracotta' : 'fill-brandText'
                        }`}
                        style={{
                          paintOrder: 'stroke',
                          stroke: '#FAF7F0',
                          strokeWidth: '3px',
                          strokeLinejoin: 'round',
                        }}
                      >
                        {region.name.split(' ')[0]}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Mobile & Quick Tap Region Pills */}
            <div className="w-full flex flex-wrap justify-center gap-2 pt-2 border-t border-cream-dark">
              {craftRegions.map((region) => {
                const isActive = region.id === selectedRegionId;
                return (
                  <button
                    key={region.id}
                    type="button"
                    onClick={() => setSelectedRegionId(region.id)}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition flex items-center gap-1 ${
                      isActive
                        ? 'bg-terracotta text-white shadow-sm'
                        : 'bg-white text-brandText-muted border border-cream-dark hover:border-terracotta hover:text-terracotta'
                    }`}
                  >
                    <MapPin className="w-3 h-3" aria-hidden="true" />
                    <span>{region.name.split(' & ')[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Selected Region Details, Artisans & Filtered Crafts */}
          <div className="lg:col-span-7 bg-cream/60 rounded-3xl border border-cream-dark p-6 sm:p-8 space-y-6">
            {/* Region Title & Story */}
            <div className="space-y-3 border-b border-cream-dark pb-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green text-gold text-[10px] font-bold uppercase tracking-wider">
                  <MapPin className="w-3 h-3" aria-hidden="true" />
                  {selectedRegion.province}
                </span>
                <span className="text-[11px] font-semibold text-terracotta">
                  {selectedRegion.tagline}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif font-black text-green">
                {selectedRegion.name}
              </h3>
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
