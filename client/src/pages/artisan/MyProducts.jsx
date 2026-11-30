import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { products as initialProducts } from '../../data/products';
import { useCurrency } from '../../context/CurrencyContext';
import {
  Plus,
  Edit2,
  Trash2,
  ExternalLink,
  Search,
  Filter,
  CheckCircle,
  AlertCircle,
  PackageCheck,
} from 'lucide-react';

/**
 * MyProducts Component
 * Displays the artisan's active inventory catalog with real-time search, category filters,
 * edit shortcuts, stock level status, and safe item removal.
 */
export default function MyProducts() {
  const [productList, setProductList] = useState(initialProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [deleteConfirmationId, setDeleteConfirmationId] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const { format } = useCurrency();
  const navigate = useNavigate();

  // Extract unique categories for filter dropdown
  const categories = ['All', ...new Set(initialProducts.map((p) => p.category))];

  // Filtered Products
  const filteredProducts = productList.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.materials && p.materials.join(' ').toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Handle Product Deletion
  const handleDelete = (id, name) => {
    setProductList((prev) => prev.filter((p) => p.id !== id));
    setDeleteConfirmationId(null);
    setToastMessage(`"${name}" has been removed from your active catalogue.`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Quick toggle in-stock count
  const handleQuickStockToggle = (id) => {
    setProductList((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const newCount = p.countInStock > 0 ? 0 : 5;
          return { ...p, countInStock: newCount };
        }
        return p;
      })
    );
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="p-3 bg-green text-white text-xs font-bold rounded-2xl shadow-md flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-gold" />
            <span>{toastMessage}</span>
          </div>
          <button onClick={() => setToastMessage(null)} className="text-white hover:text-gold text-xs">
            ✕
          </button>
        </div>
      )}

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-terracotta block mb-1">
            Studio Portfolio
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-black text-green tracking-tight">
            Creations & Inventory
          </h1>
          <p className="text-xs text-brandText-muted mt-0.5">
            Manage your active handmade craft listings, stock availability, and prices
          </p>
        </div>

        <Link
          to="/artisan/add-product"
          className="inline-flex items-center gap-2 bg-terracotta hover:bg-terracotta-hover text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-xl shadow-sm transition active:scale-95 shrink-0 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>List New Craft</span>
        </Link>
      </div>

      {/* Filter and Search Controls */}
      <div className="bg-white p-4 rounded-2xl border border-cream-dark shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-brandText-light absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search creations or materials..."
            className="w-full pl-10 pr-4 py-2 bg-cream border border-cream-dark rounded-xl text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 focus:ring-terracotta"
          />
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <Filter className="w-4 h-4 text-brandText-muted shrink-0" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full md:w-auto px-3.5 py-2 bg-cream border border-cream-dark rounded-xl text-xs text-brandText font-semibold focus:outline-none focus:ring-1 focus:ring-terracotta cursor-pointer"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                Category: {c}
              </option>
            ))}
          </select>
          <span className="text-xs font-bold text-brandText-muted whitespace-nowrap pl-2">
            ({filteredProducts.length} items)
          </span>
        </div>
      </div>

      {/* INVENTORY TABLE */}
      <div className="bg-white rounded-3xl border border-cream-dark shadow-sm overflow-hidden">
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center space-y-3 px-4">
            <PackageCheck className="w-10 h-10 text-brandText-light mx-auto" />
            <h3 className="font-serif font-bold text-brandText text-base">No Creations Found</h3>
            <p className="text-xs text-brandText-muted max-w-sm mx-auto">
              No handcrafted works matched your search or category filter. Try clearing filters or create a new listing.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="text-xs font-bold text-terracotta hover:underline mt-2"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-cream/60 text-brandText-muted uppercase tracking-wider font-bold text-[10px] border-b border-cream">
                <tr>
                  <th className="py-4 px-5">Craft Piece</th>
                  <th className="py-4 px-4">Heritage Category</th>
                  <th className="py-4 px-4">Base Price</th>
                  <th className="py-4 px-4">Stock Availability</th>
                  <th className="py-4 px-4">Collector Rating</th>
                  <th className="py-4 px-5 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-cream">
                {filteredProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-cream/30 transition group">
                    {/* Item Details */}
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-12 h-12 rounded-xl object-cover border border-cream-dark bg-cream shrink-0"
                        />
                        <div>
                          <p className="font-bold text-brandText text-xs sm:text-sm line-clamp-1 group-hover:text-green transition">
                            {p.name}
                          </p>
                          <span className="text-[10px] text-brandText-muted font-mono">{p.id}</span>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-4 px-4">
                      <span className="text-[11px] font-semibold text-brandText bg-cream px-2.5 py-1 rounded-lg border border-cream-dark">
                        {p.category}
                      </span>
                    </td>

                    {/* Price */}
                    <td className="py-4 px-4">
                      <span className="font-serif font-black text-sm text-brandText">
                        {format(p.price)}
                      </span>
                    </td>

                    {/* Stock Status with quick toggle */}
                    <td className="py-4 px-4">
                      <button
                        type="button"
                        onClick={() => handleQuickStockToggle(p.id)}
                        title="Click to toggle availability"
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border transition ${
                          p.countInStock > 3
                            ? 'bg-green/10 text-green border-green/20 hover:bg-green/20'
                            : p.countInStock > 0
                            ? 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                            : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            p.countInStock > 3 ? 'bg-green' : p.countInStock > 0 ? 'bg-amber-600' : 'bg-rose-600'
                          }`}
                        />
                        <span>
                          {p.countInStock > 0 ? `${p.countInStock} available` : 'Sold out'}
                        </span>
                      </button>
                    </td>

                    {/* Rating */}
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-1 text-gold font-bold">
                        <span>★ {p.rating.toFixed(1)}</span>
                        <span className="text-[10px] text-brandText-muted font-normal">
                          ({p.numReviews || 0})
                        </span>
                      </div>
                    </td>

                    {/* Action buttons */}
                    <td className="py-4 px-5 text-right space-x-1.5">
                      {/* View on Storefront */}
                      <Link
                        to={`/product/${p.id}`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 text-brandText-muted hover:text-green hover:bg-cream rounded-lg inline-flex transition"
                        title="View live piece on storefront"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>

                      {/* Edit Button */}
                      <button
                        onClick={() => navigate(`/artisan/edit-product/${p.id}`)}
                        className="p-2 text-brandText-muted hover:text-terracotta hover:bg-cream rounded-lg inline-flex transition"
                        title="Edit piece specifications"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>

                      {/* Delete Confirmation Button */}
                      {deleteConfirmationId === p.id ? (
                        <div className="inline-flex items-center gap-1 bg-rose-50 p-1 rounded-xl border border-rose-200">
                          <button
                            onClick={() => handleDelete(p.id, p.name)}
                            className="text-[10px] font-bold text-rose-700 hover:bg-rose-200 px-2 py-0.5 rounded"
                          >
                            Confirm
                          </button>
                          <button
                            onClick={() => setDeleteConfirmationId(null)}
                            className="text-[10px] text-brandText-muted hover:bg-rose-100 px-1 py-0.5 rounded"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setDeleteConfirmationId(p.id)}
                          className="p-2 text-brandText-muted hover:text-rose-600 hover:bg-rose-50 rounded-lg inline-flex transition"
                          title="Remove craft from catalogue"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
