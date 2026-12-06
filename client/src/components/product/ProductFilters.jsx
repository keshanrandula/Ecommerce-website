import React, { useState, useEffect } from 'react';
import { Filter, RotateCcw, Check, Star } from 'lucide-react';
import productService from '../../services/productService';

/**
 * ProductFilters Component
 * Responsive sidebar for filtering handcrafted catalog items.
 * 
 * Filter criteria:
 * - Craft Category / Discipline
 * - Price Range Slider (in LKR)
 * - Island Provenance / Region (Central, Southern, Western, High Altitude)
 * - Customer Review Rating
 * - In-Stock Only toggle
 */
export default function ProductFilters({
  selectedCategory,
  onSelectCategory,
  maxPrice,
  priceCeiling = 30000,
  onChangeMaxPrice,
  selectedRegion,
  onSelectRegion,
  minRating,
  onChangeMinRating,
  inStockOnly,
  onToggleInStockOnly,
  onReset,
}) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    let active = true;
    productService
      .getCategories()
      .then((data) => {
        if (active && Array.isArray(data)) setCategories(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const regions = [
    { id: 'all', label: 'All Regions' },
    { id: 'Central', label: 'Central Province (Kandy & Dumbara)' },
    { id: 'Southern', label: 'Southern Province (Galle & Ambalangoda)' },
    { id: 'Western', label: 'Western Province (Kelaniya & Colombo)' },
    { id: 'Nuwara Eliya', label: 'High Altitude (Nuwara Eliya & Uva)' },
  ];

  return (
    <aside className="bg-white p-6 rounded-3xl border border-cream-dark shadow-sm space-y-6" aria-label="Product catalog filters">
      {/* Filters Header */}
      <div className="flex items-center justify-between border-b border-cream pb-4">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-green" aria-hidden="true" />
          <h2 className="font-serif font-bold text-brandText text-base">Filter Crafts</h2>
        </div>

        <button
          onClick={onReset}
          className="flex items-center gap-1 text-[11px] font-bold text-terracotta hover:text-terracotta-hover transition focus-visible:ring-1 focus-visible:ring-terracotta rounded"
          aria-label="Reset all filters"
        >
          <RotateCcw className="w-3 h-3" aria-hidden="true" />
          <span>Reset All</span>
        </button>
      </div>

      {/* 1. Craft Discipline / Category */}
      <div className="space-y-2.5">
        <h3 className="text-[11px] font-bold uppercase tracking-wider text-brandText-muted">
          Craft Discipline
        </h3>
        <div className="space-y-1" role="radiogroup" aria-label="Craft Discipline">
          <button
            onClick={() => onSelectCategory('All')}
            className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-semibold transition flex items-center justify-between ${
              selectedCategory === 'All'
                ? 'bg-green text-white font-bold shadow-sm'
                : 'text-brandText hover:bg-cream'
            }`}
          >
            <span>All Disciplines</span>
            {selectedCategory === 'All' && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
          </button>

          {categories.map((c) => {
            const isSelected = selectedCategory.toLowerCase() === c.name.toLowerCase();
            return (
              <button
                key={c.id || c.name}
                onClick={() => onSelectCategory(c.name)}
                className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-semibold transition flex items-center justify-between ${
                  isSelected
                    ? 'bg-green text-white font-bold shadow-sm'
                    : 'text-brandText hover:bg-cream'
                }`}
              >
                <span>{c.name}</span>
                <span className={`text-[10px] ${isSelected ? 'text-gold' : 'text-brandText-light'}`}>
                  ({c.count ?? 0})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Price Range Slider (in LKR) */}
      <div className="space-y-2 pt-4 border-t border-cream">
        <div className="flex items-center justify-between">
          <label htmlFor="price-range" className="text-[11px] font-bold uppercase tracking-wider text-brandText-muted">
            Max Price
          </label>
          <span className="text-xs font-serif font-black text-brandText">
            LKR {maxPrice.toLocaleString('en-LK')}
          </span>
        </div>
        <input
          id="price-range"
          type="range"
          min="2000"
          max={priceCeiling}
          step="1000"
          value={maxPrice}
          onChange={(e) => onChangeMaxPrice(Number(e.target.value))}
          className="w-full accent-terracotta cursor-pointer"
          aria-label="Filter products by maximum price in LKR"
        />
        <div className="flex justify-between text-[10px] text-brandText-light">
          <span>LKR 2,000</span>
          <span>LKR {priceCeiling.toLocaleString('en-LK')}</span>
        </div>
      </div>

      {/* 3. Island Provenance / Region */}
      <div className="space-y-2.5 pt-4 border-t border-cream">
        <h3 className="text-[11px] font-bold uppercase tracking-wider text-brandText-muted">
          Island Provenance
        </h3>
        <div className="space-y-1">
          {regions.map((reg) => (
            <label
              key={reg.id}
              className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl text-xs cursor-pointer transition ${
                selectedRegion === reg.id
                  ? 'bg-cream text-green font-bold'
                  : 'text-brandText hover:bg-cream/50'
              }`}
            >
              <input
                type="radio"
                name="regionFilter"
                checked={selectedRegion === reg.id}
                onChange={() => onSelectRegion(reg.id)}
                className="accent-green"
              />
              <span className="line-clamp-1">{reg.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* 4. Minimum Rating Filter */}
      <div className="space-y-2.5 pt-4 border-t border-cream">
        <h3 className="text-[11px] font-bold uppercase tracking-wider text-brandText-muted">
          Artisan Rating
        </h3>
        <div className="space-y-1">
          {[
            { val: 0, label: 'All Ratings' },
            { val: 4.9, label: '4.9★ Master Quality' },
            { val: 4.8, label: '4.8★ & Above' },
            { val: 4.5, label: '4.5★ & Above' },
          ].map((r) => (
            <label
              key={r.val}
              className={`flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs cursor-pointer transition ${
                minRating === r.val
                  ? 'bg-cream text-green font-bold'
                  : 'text-brandText hover:bg-cream/50'
              }`}
            >
              <span className="flex items-center gap-2">
                <input
                  type="radio"
                  name="ratingFilter"
                  checked={minRating === r.val}
                  onChange={() => onChangeMinRating(r.val)}
                  className="accent-green"
                />
                <span>{r.label}</span>
              </span>
              {r.val > 0 && <Star className="w-3.5 h-3.5 fill-gold text-gold" aria-hidden="true" />}
            </label>
          ))}
        </div>
      </div>

      {/* 5. In-Stock Only Toggle */}
      <div className="pt-4 border-t border-cream flex items-center justify-between">
        <div>
          <label htmlFor="instock-toggle" className="text-xs font-bold text-brandText block cursor-pointer">
            In-Stock Only
          </label>
          <span className="text-[10px] text-brandText-muted">Ready for immediate dispatch</span>
        </div>
        <input
          id="instock-toggle"
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => onToggleInStockOnly(e.target.checked)}
          className="w-4 h-4 rounded text-green focus:ring-green accent-green cursor-pointer"
        />
      </div>
    </aside>
  );
}
