import React, { useState } from 'react';
import { products as initialProducts } from '../../data/products';
import { useCurrency } from '../../context/CurrencyContext';
import {
  ShieldAlert,
  ShieldCheck,
  Star,
  Trash2,
  Search,
  Filter,
  CheckCircle,
  ExternalLink,
  Tag,
  AlertTriangle,
} from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * ManageProducts Component
 * Admin moderation panel to inspect listed handcrafted items, verify material compliance,
 * toggle featured status on storefront, flag items, and remove non-compliant listings.
 */
export default function ManageProducts() {
  const [productList, setProductList] = useState(
    initialProducts.map((p) => ({
      ...p,
      moderationStatus: 'Approved', // 'Approved' | 'Under Review' | 'Flagged'
    }))
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [toastMessage, setToastMessage] = useState(null);

  const { format } = useCurrency();

  // Extract categories
  const categories = ['All', ...new Set(initialProducts.map((p) => p.category))];

  // Filtered Products
  const filteredProducts = productList.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.artisanName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.materials && p.materials.join(' ').toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Action: Toggle Featured
  const handleToggleFeatured = (id, currentVal, name) => {
    setProductList((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isFeatured: !currentVal } : p))
    );
    setToastMessage(
      !currentVal
        ? `"${name}" is now featured on the homepage!`
        : `"${name}" removed from featured showcase.`
    );
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Action: Toggle Flag Listing
  const handleToggleFlag = (id, currentStatus, name) => {
    const newStatus = currentStatus === 'Flagged' ? 'Approved' : 'Flagged';
    setProductList((prev) =>
      prev.map((p) => (p.id === id ? { ...p, moderationStatus: newStatus } : p))
    );
    setToastMessage(
      newStatus === 'Flagged'
        ? `"${name}" has been flagged for non-compliance audit.`
        : `Flag cleared for "${name}".`
    );
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Action: Delete Non-compliant Product
  const handleDelete = (id, name) => {
    setProductList((prev) => prev.filter((p) => p.id !== id));
    setToastMessage(`"${name}" permanently removed from catalogue.`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Toast Feedback */}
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
            Catalogue Integrity
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-black text-green tracking-tight">
            Marketplace Craft Moderation
          </h1>
          <p className="text-xs text-brandText-muted mt-0.5">
            Audit listed handcrafted works, verify sustainable island materials, and manage storefront features
          </p>
        </div>
      </div>

      {/* Search and Category Filter */}
      <div className="bg-white p-4 rounded-2xl border border-cream-dark shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-brandText-light absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search craft title, artisan or materials..."
            className="w-full pl-10 pr-4 py-2 bg-cream border border-cream-dark rounded-xl text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 focus:ring-terracotta"
          />
        </div>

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
            ({filteredProducts.length} crafts)
          </span>
        </div>
      </div>

      {/* CATALOGUE MODERATION TABLE */}
      <div className="bg-white rounded-3xl border border-cream-dark shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-cream/60 text-brandText-muted uppercase tracking-wider font-bold text-[10px] border-b border-cream">
              <tr>
                <th className="py-4 px-5">Craft Piece & ID</th>
                <th className="py-4 px-4">Artisan Maker</th>
                <th className="py-4 px-4">Heritage Category</th>
                <th className="py-4 px-4">Price</th>
                <th className="py-4 px-4">Compliance Status</th>
                <th className="py-4 px-4">Featured</th>
                <th className="py-4 px-5 text-right">Moderation Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-cream">
              {filteredProducts.map((p) => (
                <tr key={p.id} className="hover:bg-cream/30 transition group">
                  {/* Craft Info */}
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

                  {/* Artisan */}
                  <td className="py-4 px-4 font-semibold text-brandText">
                    {p.artisanName}
                  </td>

                  {/* Category */}
                  <td className="py-4 px-4">
                    <span className="text-[11px] font-semibold text-brandText bg-cream px-2.5 py-1 rounded-lg border border-cream-dark">
                      {p.category}
                    </span>
                  </td>

                  {/* Price */}
                  <td className="py-4 px-4 font-serif font-black text-sm text-brandText">
                    {format(p.price)}
                  </td>

                  {/* Compliance Status */}
                  <td className="py-4 px-4">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                        p.moderationStatus === 'Approved'
                          ? 'bg-green/10 text-green border-green/30'
                          : 'bg-rose-100 text-rose-800 border-rose-300'
                      }`}
                    >
                      {p.moderationStatus === 'Approved' ? 'Verified Authentic' : 'Flagged for Audit'}
                    </span>
                  </td>

                  {/* Featured Toggle */}
                  <td className="py-4 px-4">
                    <button
                      type="button"
                      onClick={() => handleToggleFeatured(p.id, p.isFeatured, p.name)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold border transition ${
                        p.isFeatured
                          ? 'bg-gold/20 text-brandText border-gold/40'
                          : 'bg-cream text-brandText-muted border-cream-dark hover:text-brandText'
                      }`}
                    >
                      <Star className={`w-3 h-3 ${p.isFeatured ? 'text-gold fill-gold' : 'text-brandText-light'}`} />
                      <span>{p.isFeatured ? 'Featured' : 'Standard'}</span>
                    </button>
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-5 text-right space-x-1.5">
                    {/* View Live on Storefront */}
                    <Link
                      to={`/product/${p.id}`}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 text-brandText-muted hover:text-green hover:bg-cream rounded-lg inline-flex"
                      title="Inspect live piece"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>

                    {/* Flag / Approve Toggle */}
                    <button
                      onClick={() => handleToggleFlag(p.id, p.moderationStatus, p.name)}
                      className={`px-2 py-1 rounded-lg text-[10px] font-bold transition ${
                        p.moderationStatus === 'Flagged'
                          ? 'bg-green/10 hover:bg-green/20 text-green'
                          : 'bg-rose-50 hover:bg-rose-100 text-rose-700'
                      }`}
                      title={p.moderationStatus === 'Flagged' ? 'Clear Flag' : 'Flag for audit'}
                    >
                      {p.moderationStatus === 'Flagged' ? 'Unflag' : 'Flag'}
                    </button>

                    {/* Delete */}
                    <button
                      onClick={() => handleDelete(p.id, p.name)}
                      className="p-1.5 text-brandText-muted hover:text-rose-600 hover:bg-rose-50 rounded-lg inline-flex"
                      title="Delete listing"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
