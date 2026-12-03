import React, { useState } from 'react';
import ProductCard from '../../components/product/ProductCard';
import products from '../../data/products';

/**
 * FeaturedProducts Component (Curated Masterpieces)
 * Renders the handpicked pieces grid with category/tab filters.
 */
export default function FeaturedProducts() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredProducts = products.filter((p) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'bestsellers') return p.tab === 'bestsellers';
    if (activeTab === 'new') return p.tab === 'new';
    if (activeTab === 'eco') return p.tab === 'eco';
    return true;
  });

  return (
    <section className="py-20 bg-cream-card/60 border-b border-cream-dark" aria-labelledby="featured-products-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-terracotta block mb-1">
              Collector's Showcase
            </span>
            <h2 id="featured-products-heading" className="text-3xl sm:text-4xl font-serif font-black text-green tracking-tight">
              Curated Masterpieces
            </h2>
            <p className="text-xs text-brandText-muted mt-1">
              Handpicked creations from master artisans, in stock and ready to ship worldwide.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 bg-white/90 p-1.5 rounded-full border border-cream-dark self-start md:self-auto shadow-sm" role="tablist">
            {[
              { id: 'all', label: 'All' },
              { id: 'bestsellers', label: 'Bestsellers' },
              { id: 'new', label: 'New In' },
              { id: 'eco', label: 'Eco-Craft' },
            ].map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-xs font-bold px-4 py-1.5 rounded-full transition focus-visible:ring-2 focus-visible:ring-terracotta ${
                  activeTab === tab.id
                    ? 'bg-green text-white shadow-sm'
                    : 'text-brandText hover:text-terracotta'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
