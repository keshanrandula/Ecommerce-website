import React, { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import ProductCard from '../components/product/ProductCard';
import ProductFilters from '../components/product/ProductFilters';
import { products as mockProducts } from '../data/products';
import { Search } from 'lucide-react';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';
  const initialSearch = searchParams.get('search') || '';

  const [category, setCategory] = useState(initialCat);
  const [search, setSearch] = useState(initialSearch);
  const [maxPrice, setMaxPrice] = useState(30000);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('featured');

  const filteredProducts = useMemo(() => {
    return mockProducts.filter((p) => {
      if (category !== 'All' && p.category.toLowerCase() !== category.toLowerCase()) return false;
      if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.description.toLowerCase().includes(search.toLowerCase())) return false;
      if (p.price > maxPrice) return false;
      if (minRating > 0 && p.rating < minRating) return false;
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [category, search, maxPrice, minRating, sortBy]);

  const handleReset = () => {
    setCategory('All');
    setSearch('');
    setMaxPrice(30000);
    setMinRating(0);
    setSortBy('featured');
    setSearchParams({});
  };

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header bar */}
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#e7e0d2]">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-lanka-rust block mb-1">
            Authentic Sri Lankan Catalog
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif font-black text-lanka-dark tracking-tight">
            Explore Heritage Masterworks
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Displaying {filteredProducts.length} authenticated handcrafted pieces from village makers
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by keyword..."
              className="pl-9 pr-4 py-2 border border-[#ded8cb] rounded-full text-xs bg-white focus:outline-none focus:ring-1 focus:ring-lanka-rust"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-[#ded8cb] rounded-full px-3 py-2 text-xs font-semibold bg-white text-gray-700 focus:outline-none focus:ring-1 focus:ring-lanka-rust"
          >
            <option value="featured">Featured First</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Main Grid with Sidebar Filter */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <ProductFilters
            selectedCategory={category}
            onSelectCategory={(c) => {
              setCategory(c);
              if (c !== 'All') setSearchParams({ category: c });
              else setSearchParams({});
            }}
            maxPrice={maxPrice}
            onChangeMaxPrice={setMaxPrice}
            minRating={minRating}
            onChangeMinRating={setMinRating}
            onReset={handleReset}
          />
        </div>

        <div className="lg:col-span-3">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-[#ded8cb]">
              <p className="text-base font-serif font-bold text-gray-800">No craft works match your selected filter.</p>
              <p className="text-xs text-gray-500 mt-1 mb-4">Try selecting another craft discipline or clearing search terms.</p>
              <button
                onClick={handleReset}
                className="text-xs font-bold bg-lanka-rust text-white px-5 py-2.5 rounded-full"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
