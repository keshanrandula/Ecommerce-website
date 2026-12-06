import React, { useState, useEffect, useRef } from 'react';
import { toast } from 'react-toastify';
import {
  MapPin,
  Plus,
  Trash2,
  Edit3,
  Sparkles,
  CheckCircle2,
  Compass,
  X,
} from 'lucide-react';
import craftRegionService from '../../services/craftRegionService';

const INITIAL_FORM = {
  name: '',
  province: 'Central Province',
  x: 160,
  y: 200,
  tagline: '',
  description: '',
  signatureCrafts: '',
  categoryFilter: 'All',
  keywords: '',
};

/**
 * Admin Manage Craft Map Page (/admin/manage-craft-map)
 * Allows Admins to add, edit, or delete Sri Lankan regions/cities on the Craft Map
 * and inspect auto-detected locations from database products & artisans.
 */
export default function ManageCraftMap() {
  const [regions, setRegions] = useState([]);
  const [presets, setPresets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(INITIAL_FORM);
  const svgRef = useRef(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const [regionData, presetData] = await Promise.all([
        craftRegionService.getAll(true),
        craftRegionService.getPresets().catch(() => []),
      ]);
      if (Array.isArray(regionData)) setRegions(regionData);
      if (Array.isArray(presetData)) setPresets(presetData);
    } catch (err) {
      toast.error(err.message || 'Failed to load craft map regions.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSvgClick = (e) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 320);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 420);
    setForm((prev) => ({
      ...prev,
      x: Math.max(20, Math.min(300, x)),
      y: Math.max(20, Math.min(400, y)),
    }));
  };

  const handlePresetSelect = (e) => {
    const slug = e.target.value;
    if (!slug) return;
    const preset = presets.find((p) => p.slug === slug);
    if (!preset) return;
    setEditingId(null);
    setForm({
      name: preset.name,
      province: preset.province,
      x: preset.coords.x,
      y: preset.coords.y,
      tagline: preset.tagline || '',
      description: `Authentic handmade crafts and village workshops across ${preset.name}.`,
      signatureCrafts: preset.tagline || '',
      categoryFilter: 'All',
      keywords: (preset.keywords || []).join(', '),
    });
  };

  const handleEdit = (region) => {
    setEditingId(region._id || null);
    setForm({
      name: region.name || '',
      province: region.province || '',
      x: region.coords?.x ?? 160,
      y: region.coords?.y ?? 200,
      tagline: region.tagline || '',
      description: region.description || '',
      signatureCrafts: Array.isArray(region.signatureCrafts)
        ? region.signatureCrafts.join(', ')
        : '',
      categoryFilter: region.categoryFilter || 'All',
      keywords: Array.isArray(region.keywords) ? region.keywords.join(', ') : '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(INITIAL_FORM);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.province.trim()) {
      toast.error('Region name and province are required.');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        name: form.name.trim(),
        province: form.province.trim(),
        coords: { x: Number(form.x), y: Number(form.y) },
        tagline: form.tagline.trim(),
        description: form.description.trim(),
        signatureCrafts: form.signatureCrafts,
        categoryFilter: form.categoryFilter.trim() || 'All',
        keywords: form.keywords,
      };

      if (editingId) {
        await craftRegionService.update(editingId, payload);
        toast.success(`Updated "${payload.name}" on the Craft Map!`);
      } else {
        await craftRegionService.create(payload);
        toast.success(`Added "${payload.name}" to the Craft Map!`);
      }

      handleCancelEdit();
      await loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Could not save region.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (region) => {
    if (!region._id) return;
    try {
      await craftRegionService.delete(region._id);
      toast.info(`Removed "${region.name}" from the Craft Map.`);
      if (editingId === region._id) handleCancelEdit();
      await loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Failed to delete region.');
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-terracotta">
            Interactive Island Directory
          </span>
          <h1 className="text-2xl font-serif font-black text-green">
            Manage Craft Map Regions
          </h1>
          <p className="text-xs text-brandText-muted mt-1">
            Add or edit Sri Lankan craft hubs manually, or save locations auto-detected from Artisan &amp; Product listings.
          </p>
        </div>
      </div>

      {/* Add / Edit Form + Clickable Coordinate Picker */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive Coordinate Picker */}
        <div className="lg:col-span-4 bg-gradient-to-br from-[#0e291e] via-[#1B4332] to-[#123023] rounded-3xl p-5 border border-gold/30 text-white space-y-3">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-gold">
            <span className="flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              Click Map to Set Pin
            </span>
            <span>
              ({form.x}, {form.y})
            </span>
          </div>

          <svg
            ref={svgRef}
            onClick={handleSvgClick}
            viewBox="0 0 320 420"
            className="w-full max-w-[260px] mx-auto h-auto cursor-crosshair select-none"
          >
            <path
              d="M126 30 L144 26 L154 36 L146 48 L156 58 L174 78 L194 108 L208 134 L218 164 L232 198 L242 232 L240 264 L228 298 L206 326 L176 350 L144 364 L120 362 L102 346 L94 316 L88 282 L82 246 L86 212 L88 176 L86 142 L94 112 L102 88 L98 66 L112 46 Z"
              fill="#FAF7F0"
              stroke="#D4AF37"
              strokeWidth="2.5"
            />
            {regions.map((r) => (
              <circle
                key={r._id || r.slug}
                cx={r.coords?.x}
                cy={r.coords?.y}
                r="4.5"
                fill="#1B4332"
                stroke="#D4AF37"
                strokeWidth="1.5"
              />
            ))}
            {/* Active Pin Preview */}
            <circle cx={form.x} cy={form.y} r="12" fill="#C4622D" fillOpacity="0.3" />
            <circle cx={form.x} cy={form.y} r="6.5" fill="#C4622D" stroke="#FFFFFF" strokeWidth="2" />
          </svg>

          <p className="text-[11px] text-cream/75 text-center">
            Click anywhere on Sri Lanka to place the pin, or choose a city preset on the right.
          </p>
        </div>

        {/* Right: Region Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-8 bg-white rounded-3xl border border-cream-dark p-6 space-y-4 shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-cream">
            <h2 className="text-base font-serif font-bold text-green">
              {editingId ? 'Edit Craft Map Region' : 'Add New Craft Map Region'}
            </h2>

            {!editingId && presets.length > 0 && (
              <select
                onChange={handlePresetSelect}
                defaultValue=""
                className="px-3 py-1.5 rounded-xl border border-cream-dark bg-cream/50 text-xs font-semibold text-brandText"
              >
                <option value="">Quick Fill Sri Lankan City...</option>
                {presets.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.name} ({p.province})
                  </option>
                ))}
              </select>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1">
                City / Region Name *
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Jaffna Peninsula"
                className="w-full px-3.5 py-2 rounded-xl border border-cream-dark text-xs"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1">
                Province *
              </label>
              <input
                type="text"
                value={form.province}
                onChange={(e) => setForm({ ...form, province: e.target.value })}
                placeholder="e.g. Northern Province"
                className="w-full px-3.5 py-2 rounded-xl border border-cream-dark text-xs"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1">
                Tagline
              </label>
              <input
                type="text"
                value={form.tagline}
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                placeholder="e.g. Palmyrah Weaving & Northern Crafts"
                className="w-full px-3.5 py-2 rounded-xl border border-cream-dark text-xs"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1">
                Shop Category Filter
              </label>
              <input
                type="text"
                value={form.categoryFilter}
                onChange={(e) => setForm({ ...form, categoryFilter: e.target.value })}
                placeholder="e.g. Handloom Textiles or All"
                className="w-full px-3.5 py-2 rounded-xl border border-cream-dark text-xs"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1">
                Signature Crafts (comma separated)
              </label>
              <input
                type="text"
                value={form.signatureCrafts}
                onChange={(e) => setForm({ ...form, signatureCrafts: e.target.value })}
                placeholder="Palmyrah Baskets, Reed Mats"
                className="w-full px-3.5 py-2 rounded-xl border border-cream-dark text-xs"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1">
                Auto-Match Keywords (comma separated)
              </label>
              <input
                type="text"
                value={form.keywords}
                onChange={(e) => setForm({ ...form, keywords: e.target.value })}
                placeholder="jaffna, palmyrah, northern"
                className="w-full px-3.5 py-2 rounded-xl border border-cream-dark text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1">
              Heritage Description
            </label>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Describe the regional craft heritage..."
              className="w-full px-3.5 py-2 rounded-xl border border-cream-dark text-xs resize-none"
            />
          </div>

          <div className="flex items-center gap-3 pt-1">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-green hover:bg-green-dark text-white text-xs font-bold uppercase tracking-wider transition disabled:opacity-50"
            >
              <Plus className="w-4 h-4" />
              <span>{saving ? 'Saving...' : editingId ? 'Update Region' : 'Add to Craft Map'}</span>
            </button>

            {editingId && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-cream hover:bg-cream-dark text-brandText text-xs font-bold"
              >
                <X className="w-3.5 h-3.5" />
                <span>Cancel</span>
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Existing & Auto-Detected Regions List */}
      <div className="bg-white rounded-3xl border border-cream-dark p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-serif font-bold text-green">
            Active &amp; Auto-Detected Map Hubs ({regions.length})
          </h2>
        </div>

        {loading ? (
          <div className="h-32 rounded-2xl bg-cream animate-pulse" />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {regions.map((region) => (
              <div
                key={region._id || region.slug}
                className="p-4 rounded-2xl border border-cream-dark bg-cream/30 flex flex-col justify-between space-y-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-green/10 text-green">
                      <MapPin className="w-3 h-3" />
                      {region.province}
                    </span>
                    {region.isAutoDetected ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                        <Sparkles className="w-3 h-3" />
                        Auto-Detected
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                        <CheckCircle2 className="w-3 h-3" />
                        Saved in DB
                      </span>
                    )}
                  </div>

                  <h3 className="text-sm font-serif font-bold text-green">{region.name}</h3>
                  <p className="text-[11px] text-brandText-muted line-clamp-2">
                    {region.tagline || region.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-cream-dark text-xs">
                  <span className="text-[10px] text-brandText-light">
                    Pin: ({region.coords?.x}, {region.coords?.y})
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(region)}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-green hover:text-terracotta"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>{region.isAutoDetected ? 'Save / Customize' : 'Edit'}</span>
                    </button>
                    {region._id && (
                      <button
                        type="button"
                        onClick={() => handleDelete(region)}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-600 hover:underline"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
