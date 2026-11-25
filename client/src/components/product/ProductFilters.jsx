import React from 'react';
import { Filter, X } from 'lucide-react';
import { categories } from '../../data/products';

export default function ProductFilters({
  selectedCategory,
  onSelectCategory,
  maxPrice,
  onChangeMaxPrice,
  minRating,
  onChangeMinRating,
  onReset
}) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-stone-200/80 shadow-sm space-y-6">
      <div className="flex items-center justify-between border-b border-stone-100 pb-4">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-emerald-700" />
          <h3 className="font-bold text-gray-900 text-sm">Filter Crafts</h3>
        </div>
        <button
          onClick={onReset}
          className="text-xs font-semibold text-gray-400 hover:text-rose-600 transition"
        >
          Reset All
        </button>
      </div>

      {/* Categories */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Craft Discipline</h4>
        <div className="space-y-1.5">
          <button
            onClick={() => onSelectCategory('All')}
            className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
              selectedCategory === 'All'
                ? 'bg-emerald-50 text-emerald-800 font-bold border border-emerald-200'
                : 'text-gray-600 hover:bg-stone-50'
            }`}
          >
            All Disciplines
          </button>
          {categories.map((c) => (
            <button
              key={c.name}
              onClick={() => onSelectCategory(c.name)}
              className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-semibold transition flex items-center justify-between ${
                selectedCategory === c.name
                  ? 'bg-emerald-50 text-emerald-800 font-bold border border-emerald-200'
                  : 'text-gray-600 hover:bg-stone-50'
              }`}
            >
              <span>{c.name}</span>
              <span className="text-[10px] text-gray-400">({c.count})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Price Slider */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">Max Price</h4>
          <span className="text-xs font-black text-gray-900">${maxPrice}</span>
        </div>
        <input
          type="range"
          min="20"
          max="300"
          step="5"
          value={maxPrice}
          onChange={(e) => onChangeMaxPrice(Number(e.target.value))}
          className="w-full accent-emerald-600 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-gray-400 mt-1">
          <span>$20</span>
          <span>$300+</span>
        </div>
      </div>

      {/* Minimum Rating */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Artisan Rating</h4>
        <div className="flex flex-col gap-1.5">
          {[4, 3, 2].map((stars) => (
            <label
              key={stars}
              className="flex items-center gap-2 text-xs text-gray-600 hover:text-gray-900 cursor-pointer"
            >
              <input
                type="radio"
                name="ratingFilter"
                checked={minRating === stars}
                onChange={() => onChangeMinRating(stars)}
                className="accent-emerald-600"
              />
              <span>{stars} Stars & above</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
