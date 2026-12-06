import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import useSeo from '../hooks/useSeo';
import ProductCard from '../components/product/ProductCard';
import ProductFilters from '../components/product/ProductFilters';
import productService from '../services/productService';
import { Search, SlidersHorizontal, X, ChevronLeft, ChevronRight } from 'lucide-react';

const ITEMS_PER_PAGE = 6;

const REGION_KEYWORDS = {
  Central: ['central', 'kandy', 'dumbara', 'pilimathalawa', 'matale'],
  Southern: ['southern', 'galle', 'ambalangoda', 'matara'],
  Western: ['western', 'kelaniya', 'colombo', 'kalutara'],
  'Nuwara Eliya': ['nuwara eliya', 'uva', 'high altitude'],
};

/**
 * Shop Page Component
 * Main catalog exploration view featuring multi-faceted filtering, search, sorting, and pagination.
 */
export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Extract initial parameters from URL
  const initialCategory = searchParams.get('category') || 'All';
  const initialSearch = searchParams.get('search') || '';

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    productService
      .getAll()
      .then((data) => {
        const list = Array.isArray(data) ? data : data?.products || [];
        if (active) setProducts(list);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Dynamic price ceiling based on loaded products
  const priceCeiling = useMemo(() => {
    if (products.length === 0) return 30000;
    const highest = Math.max(...products.map((p) => Number(p.price) || 0), 30000);
    return Math.ceil(highest / 5000) * 5000;
  }, [products]);

  // Filter States
  const [category, setCategory] = useState(initialCategory);
  useSeo(
    category !== 'All' ? `${category} | Shop Crafts` : 'Shop Authentic Sri Lankan Crafts',
    'Browse handcrafted Dumbara textiles, Raksha masks, Pilimathalawa brassware, Kelaniya terracotta, and single-estate Ceylon tea.'
  );
  const [search, setSearch] = useState(initialSearch);
  const [maxPrice, setMaxPrice] = useState(30000);
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Expand maxPrice automatically when products load with higher prices
  useEffect(() => {
    setMaxPrice((prev) => (prev === 30000 || prev > priceCeiling ? priceCeiling : prev));
  }, [priceCeiling]);

  // Sync state if URL query param changes
  useEffect(() => {
    if (searchParams.get('category')) {
      setCategory(searchParams.get('category'));
    }
    if (searchParams.get('search')) {
      setSearch(searchParams.get('search'));
    }
  }, [searchParams]);

  // Filter and sort computation
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category filter
        if (category !== 'All' && p.category.toLowerCase() !== category.toLowerCase()) {
          return false;
        }
        // Text Search
        if (search) {
          const q = search.toLowerCase();
          const matchName = p.name.toLowerCase().includes(q);
          const matchDesc = p.description.toLowerCase().includes(q);
          const matchMaker = p.artisanName.toLowerCase().includes(q);
          if (!matchName && !matchDesc && !matchMaker) return false;
        }
        // Price Range (LKR)
        if (p.price > maxPrice) return false;

        // Island Region filter (matches province or craft hub city keywords)
        if (selectedRegion !== 'all') {
          const loc = (p.location || '').toLowerCase();
          const keywords = REGION_KEYWORDS[selectedRegion] || [selectedRegion.toLowerCase()];
          if (!keywords.some((kw) => loc.includes(kw))) return false;
        }

        // Rating
        if (minRating > 0 && p.rating < minRating) return false;

        // In-Stock Only
        if (inStockOnly && p.countInStock <= 0) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'new') return (b.tab === 'new' ? 1 : 0) - (a.tab === 'new' ? 1 : 0);
        return 0; // featured default
      });
  }, [products, category, search, maxPrice, selectedRegion, minRating, inStockOnly, sortBy]);

  // Reset pagination to page 1 whenever filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [products, category, search, maxPrice, selectedRegion, minRating, inStockOnly, sortBy]);

  // Pagination slicing
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE) || 1;
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  // Reset all filters to default
  const handleResetFilters = () => {
    setCategory('All');
    setSearch('');
    setMaxPrice(priceCeiling);
    setSelectedRegion('all');
    setMinRating(0);
    setInStockOnly(false);
    setSortBy('featured');
    setSearchParams({});
    setCurrentPage(1);
  };

  const hasActiveFilters =
    category !== 'All' ||
    search !== '' ||
    maxPrice < priceCeiling ||
    selectedRegion !== 'all' ||
    minRating > 0 ||
    inStockOnly;

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Catalog Header */}
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-cream-dark">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-terracotta block mb-1">
            Island Heritage Catalog
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif font-black text-green tracking-tight">
            Explore Handcrafted Creations
          </h1>
          <p className="text-xs text-brandText-muted mt-1">
            Showing {filteredProducts.length} verified pieces direct from Sri Lankan master workshops
          </p>
        </div>

        {/* Controls: Search, Sort, Mobile Filter Toggle */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Search Input */}
          <div className="relative flex-1 sm:flex-none">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-brandText-light" aria-hidden="true" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search catalog..."
              aria-label="Search catalog"
              className="w-full sm:w-48 pl-9 pr-4 py-2 bg-white border border-cream-dark rounded-full text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 focus:ring-terracotta"
            />
          </div>

          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-cream-dark rounded-full px-3.5 py-2 text-xs font-semibold bg-white text-brandText focus:outline-none focus:ring-1 focus:ring-terracotta cursor-pointer"
            aria-label="Sort products"
          >
            <option value="featured">Featured First</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="new">Newest Creations</option>
          </select>

          {/* Mobile Filter Toggle Button */}
          <button
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="lg:hidden flex items-center gap-1.5 border border-cream-dark rounded-full px-3.5 py-2 text-xs font-bold bg-white text-brandText hover:bg-cream"
            aria-expanded={mobileFilterOpen}
            aria-label="Open filter sidebar"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Filters</span>
          </button>
        </div>
      </div>

      {/* Active Filter Badges */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="text-[11px] font-bold text-brandText-muted">Active:</span>

          {category !== 'All' && (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-green/10 text-green px-2.5 py-1 rounded-full">
              {category}
              <button onClick={() => setCategory('All')} aria-label={`Remove category filter ${category}`}>
                <X className="w-3 h-3 hover:text-terracotta" />
              </button>
            </span>
          )}

          {search && (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-cream text-brandText px-2.5 py-1 rounded-full border border-cream-dark">
              Search: "{search}"
              <button onClick={() => setSearch('')} aria-label="Clear search query">
                <X className="w-3 h-3 hover:text-terracotta" />
              </button>
            </span>
          )}

          {selectedRegion !== 'all' && (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-cream text-brandText px-2.5 py-1 rounded-full border border-cream-dark">
              Region: {selectedRegion}
              <button onClick={() => setSelectedRegion('all')} aria-label="Remove region filter">
                <X className="w-3 h-3 hover:text-terracotta" />
              </button>
            </span>
          )}

          {minRating > 0 && (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-gold/15 text-gold-dark px-2.5 py-1 rounded-full">
              ★ {minRating}+
              <button onClick={() => setMinRating(0)} aria-label="Remove rating filter">
                <X className="w-3 h-3 hover:text-terracotta" />
              </button>
            </span>
          )}

          <button
            onClick={handleResetFilters}
            className="text-[11px] font-bold text-terracotta hover:underline ml-2"
          >
            Clear All
          </button>
        </div>
      )}

      {/* Main Grid with Sidebar Filter */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Desktop Filter Sidebar */}
        <div className="hidden lg:block lg:col-span-1">
          <ProductFilters
            selectedCategory={category}
            onSelectCategory={(c) => {
              setCategory(c);
              if (c !== 'All') setSearchParams({ category: c });
              else setSearchParams({});
            }}
            maxPrice={maxPrice}
            priceCeiling={priceCeiling}
            onChangeMaxPrice={setMaxPrice}
            selectedRegion={selectedRegion}
            onSelectRegion={setSelectedRegion}
            minRating={minRating}
            onChangeMinRating={setMinRating}
            inStockOnly={inStockOnly}
            onToggleInStockOnly={setInStockOnly}
            onReset={handleResetFilters}
          />
        </div>

        {/* Mobile Filter Drawer Overlay */}
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden bg-black/40 backdrop-blur-sm">
            <div className="w-4/5 max-w-sm bg-cream h-full overflow-y-auto p-4 space-y-4 shadow-2xl">
              <div className="flex justify-between items-center pb-2 border-b border-cream-dark">
                <h3 className="font-serif font-bold text-brandText text-lg">Filter Crafts</h3>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-1 rounded-lg text-brandText hover:text-terracotta"
                  aria-label="Close filters"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <ProductFilters
                selectedCategory={category}
                onSelectCategory={(c) => {
                  setCategory(c);
                  setMobileFilterOpen(false);
                }}
                maxPrice={maxPrice}
                onChangeMaxPrice={setMaxPrice}
                selectedRegion={selectedRegion}
                onSelectRegion={(r) => {
                  setSelectedRegion(r);
                  setMobileFilterOpen(false);
                }}
                minRating={minRating}
                onChangeMinRating={(r) => {
                  setMinRating(r);
                  setMobileFilterOpen(false);
                }}
                inStockOnly={inStockOnly}
                onToggleInStockOnly={setInStockOnly}
                onReset={() => {
                  handleResetFilters();
                  setMobileFilterOpen(false);
                }}
              />
            </div>
          </div>
        )}

        {/* Products Grid & Pagination Area */}
        <div className="lg:col-span-3 space-y-8">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="h-80 rounded-2xl bg-cream-dark/60 animate-pulse" />
              ))}
            </div>
          ) : paginatedProducts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedProducts.map((product) => (
                  <ProductCard key={product._id || product.id} product={product} />
                ))}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <nav
                  className="pt-8 border-t border-cream-dark flex items-center justify-between"
                  aria-label="Pagination"
                >
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="flex items-center gap-1 px-4 py-2 rounded-full border border-cream-dark text-xs font-bold text-brandText hover:bg-cream disabled:opacity-40 disabled:cursor-not-allowed transition"
                    aria-label="Previous Page"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    {[...Array(totalPages)].map((_, idx) => {
                      const pageNum = idx + 1;
                      return (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          aria-current={currentPage === pageNum ? 'page' : undefined}
                          className={`w-8 h-8 rounded-full text-xs font-bold transition ${
                            currentPage === pageNum
                              ? 'bg-green text-white shadow-sm'
                              : 'text-brandText hover:bg-cream'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="flex items-center gap-1 px-4 py-2 rounded-full border border-cream-dark text-xs font-bold text-brandText hover:bg-cream disabled:opacity-40 disabled:cursor-not-allowed transition"
                    aria-label="Next Page"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </nav>
              )}
            </>
          ) : (
            /* Empty State */
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-cream-dark space-y-3">
              <p className="text-lg font-serif font-bold text-brandText">
                No handcrafted pieces match your filter criteria.
              </p>
              <p className="text-xs text-brandText-muted max-w-sm mx-auto">
                Try relaxing the price slider, clearing your search query, or selecting another craft discipline.
              </p>
              <button
                onClick={handleResetFilters}
                className="inline-block mt-2 text-xs font-bold bg-terracotta hover:bg-terracotta-hover text-white px-5 py-2.5 rounded-full transition shadow-sm"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
