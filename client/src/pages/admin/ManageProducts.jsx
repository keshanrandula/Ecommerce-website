import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useCurrency } from '../../context/CurrencyContext';
import adminService from '../../services/adminService';
import {
  Star,
  Trash2,
  Search,
  Filter,
  ExternalLink,
} from 'lucide-react';

/**
 * ManageProducts Component
 * Admin moderation panel connected to GET /api/admin/products,
 * PATCH /api/admin/products/:id/moderate, and DELETE /api/products/:id.
 */
export default function ManageProducts() {
  const [productList, setProductList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const { format } = useCurrency();

  useEffect(() => {
    let isMounted = true;

    async function loadProducts() {
      try {
        setLoading(true);
        const data = await adminService.getAllProducts();
        if (isMounted) {
          setProductList(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (isMounted) {
          toast.error(err.message || 'Failed to load catalogue products.');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadProducts();
    return () => {
      isMounted = false;
    };
  }, []);

  const getId = (p) => p._id || p.id;
  const categories = ['All', ...new Set(productList.map((p) => p.category).filter(Boolean))];

  const filteredProducts = productList.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.artisanName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.materials && p.materials.join(' ').toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleToggleFeatured = async (id, currentVal, name) => {
    try {
      await adminService.moderateProduct(id, { isFeatured: !currentVal });
      setProductList((prev) =>
        prev.map((p) => (getId(p) === id ? { ...p, isFeatured: !currentVal } : p))
      );
      if (!currentVal) {
        toast.success(`"${name}" is now featured on the homepage!`);
      } else {
        toast.info(`"${name}" removed from featured showcase.`);
      }
    } catch (err) {
      toast.error(err.message || 'Failed to update featured status.');
    }
  };

  const handleToggleFlag = async (id, currentStatus, name) => {
    const newStatus = currentStatus === 'Flagged' ? 'Approved' : 'Flagged';
    try {
      await adminService.moderateProduct(id, { moderationStatus: newStatus });
      setProductList((prev) =>
        prev.map((p) => (getId(p) === id ? { ...p, moderationStatus: newStatus } : p))
      );
      if (newStatus === 'Flagged') {
        toast.warn(`"${name}" flagged for non-compliance audit.`);
      } else {
        toast.success(`Flag cleared for "${name}".`);
      }
    } catch (err) {
      toast.error(err.message || 'Failed to update moderation status.');
    }
  };

  const handleDelete = async (id, name) => {
    try {
      await adminService.deleteProduct(id);
      setProductList((prev) => prev.filter((p) => getId(p) !== id));
      toast.success(`"${name}" permanently removed from catalogue.`);
    } catch (err) {
      toast.error(err.message || 'Failed to delete product.');
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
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

      <div className="bg-white rounded-3xl border border-cream-dark shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-16 text-center">
            <div className="w-8 h-8 border-4 border-green/20 border-t-green rounded-full animate-spin mx-auto mb-3" />
            <p className="text-xs text-brandText-muted">Loading marketplace catalogue...</p>
          </div>
        ) : (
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
                {filteredProducts.map((p) => {
                  const pid = getId(p);
                  const modStatus = p.moderationStatus || 'Approved';
                  return (
                    <tr key={pid} className="hover:bg-cream/30 transition group">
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
                            <span className="text-[10px] text-brandText-muted font-mono">{pid}</span>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-4 font-semibold text-brandText">{p.artisanName}</td>

                      <td className="py-4 px-4">
                        <span className="text-[11px] font-semibold text-brandText bg-cream px-2.5 py-1 rounded-lg border border-cream-dark">
                          {p.category}
                        </span>
                      </td>

                      <td className="py-4 px-4 font-serif font-black text-sm text-brandText">
                        {format(p.price)}
                      </td>

                      <td className="py-4 px-4">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                            modStatus === 'Approved'
                              ? 'bg-green/10 text-green border-green/30'
                              : 'bg-rose-100 text-rose-800 border-rose-300'
                          }`}
                        >
                          {modStatus === 'Approved' ? 'Verified Authentic' : 'Flagged for Audit'}
                        </span>
                      </td>

                      <td className="py-4 px-4">
                        <button
                          type="button"
                          onClick={() => handleToggleFeatured(pid, p.isFeatured, p.name)}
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

                      <td className="py-4 px-5 text-right space-x-1.5">
                        <Link
                          to={`/product/${pid}`}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 text-brandText-muted hover:text-green hover:bg-cream rounded-lg inline-flex"
                          title="Inspect live piece"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>

                        <button
                          onClick={() => handleToggleFlag(pid, modStatus, p.name)}
                          className={`px-2 py-1 rounded-lg text-[10px] font-bold transition ${
                            modStatus === 'Flagged'
                              ? 'bg-green/10 hover:bg-green/20 text-green'
                              : 'bg-rose-50 hover:bg-rose-100 text-rose-700'
                          }`}
                        >
                          {modStatus === 'Flagged' ? 'Unflag' : 'Flag'}
                        </button>

                        <button
                          onClick={() => handleDelete(pid, p.name)}
                          className="p-1.5 text-brandText-muted hover:text-rose-600 hover:bg-rose-50 rounded-lg inline-flex"
                          title="Delete listing"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
