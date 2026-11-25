import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Heart } from 'lucide-react';
import { products } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useCurrency } from '../../context/CurrencyContext';

export default function CuratedMasterpieces() {
  const [activeTab, setActiveTab] = useState('all');
  const [wishlist, setWishlist] = useState({});
  const { addToCart } = useCart();
  const { format } = useCurrency();

  const toggleWishlist = (id) => {
    setWishlist((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredProducts = products.filter((p) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'bestsellers') return p.tab === 'bestsellers';
    if (activeTab === 'new') return p.tab === 'new';
    if (activeTab === 'eco') return p.tab === 'eco';
    return true;
  });

  return (
    <section className="py-20 bg-[#f7f4ec] border-b border-[#e7e0d2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-lanka-rust block mb-1">
              Collector's Showcase
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-black text-lanka-dark tracking-tight">
              Curated Masterpieces
            </h2>
            <p className="text-xs text-gray-600 mt-1">
              Handpicked creations from master artisans, in stock and ready to ship worldwide.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 bg-white/80 p-1.5 rounded-full border border-[#ded8cb] self-start md:self-auto">
            {[
              { id: 'all', label: 'All' },
              { id: 'bestsellers', label: 'Bestsellers' },
              { id: 'new', label: 'New In' },
              { id: 'eco', label: 'Eco-Craft' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-xs font-bold px-4 py-1.5 rounded-full transition ${
                  activeTab === tab.id
                    ? 'bg-lanka-dark text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 8 Product Cards Grid matching the screenshot */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((p) => (
            <div
              key={p.id}
              className="group bg-white rounded-2xl border border-[#ded8cb] overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Photo container */}
                <div className="relative aspect-[4/3] bg-stone-100 overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Category Pill Tag */}
                  <span className="absolute bottom-2.5 left-2.5 bg-black/60 backdrop-blur-md text-white text-[10px] font-semibold px-2.5 py-1 rounded-md">
                    {p.category}
                  </span>

                  {/* Wishlist Button */}
                  <button
                    onClick={() => toggleWishlist(p.id)}
                    className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-gray-600 hover:text-rose-600 transition shadow-sm"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        wishlist[p.id] ? 'fill-rose-600 text-rose-600' : 'text-gray-600'
                      }`}
                    />
                  </button>
                </div>

                {/* Content */}
                <div className="p-4 space-y-1.5">
                  <Link to={`/product/${p.id}`} className="block">
                    <h3 className="font-serif font-bold text-gray-900 text-sm hover:text-lanka-rust transition line-clamp-1">
                      {p.name}
                    </h3>
                  </Link>

                  <p className="text-[11px] text-gray-500 font-sans">
                    By {p.artisanName} • {p.location}
                  </p>
                </div>
              </div>

              {/* Price & Cart Button */}
              <div className="p-4 pt-0 flex items-center justify-between border-t border-stone-100 mt-2">
                <div>
                  <span className="text-sm font-black text-gray-900 font-serif">
                    {format(p.price)}
                  </span>
                </div>

                <button
                  onClick={() => addToCart(p, 1)}
                  className="w-8 h-8 rounded-full bg-lanka-rust hover:bg-lanka-rustHover text-white flex items-center justify-center transition shadow-sm active:scale-90"
                  title="Add to Cart"
                >
                  <ShoppingBag className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
