import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { categories } from '../../data/categories';
import productService from '../../services/productService';
import {
  Upload,
  Image as ImageIcon,
  ArrowLeft,
  Sparkles,
  CheckCircle,
} from 'lucide-react';

/**
 * AddProduct / EditProduct Component
 * Unified form supporting both listing a new creation and editing an existing one via backend REST API.
 * Supports local image file upload (multipart FormData) as well as direct photography URLs.
 */
export default function AddProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    name: '',
    category: categories[0]?.name || 'Dumbara Weaving',
    price: '',
    countInStock: '5',
    image: '',
    materials: '',
    dimensions: '',
    region: 'Central Province (Kandy)',
    description: '',
  });

  const [selectedFile, setSelectedFile] = useState(null);
  const [previewImage, setPreviewImage] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const samplePresets = [
    {
      label: 'Dumbara Weaving',
      url: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80',
    },
    {
      label: 'Traditional Mask',
      url: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80',
    },
    {
      label: 'Clay Teapot',
      url: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80',
    },
    {
      label: 'Ceylon Spices',
      url: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
    },
  ];

  // Populate fields when editing an existing product from backend
  useEffect(() => {
    if (!isEditMode) return;
    let isMounted = true;

    async function loadExistingProduct() {
      try {
        const existing = await productService.getById(id);
        if (isMounted && existing) {
          setFormData({
            name: existing.name || '',
            category: existing.category || categories[0]?.name,
            price: existing.price?.toString() || '',
            countInStock: existing.countInStock?.toString() || '5',
            image: existing.image || '',
            materials: Array.isArray(existing.materials)
              ? existing.materials.join(', ')
              : existing.materials || '',
            dimensions: existing.dimensions || '',
            region: existing.location || 'Central Province (Kandy)',
            description: existing.description || '',
          });
          setPreviewImage(existing.image || '');
        }
      } catch (err) {
        if (isMounted) setServerError(err.message || 'Could not load product details.');
      }
    }

    loadExistingProduct();
    return () => {
      isMounted = false;
    };
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
    if (name === 'image') {
      setSelectedFile(null);
      setPreviewImage(value);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Piece title is required.';
    if (!formData.category) errs.category = 'Please select a heritage craft category.';
    if (!formData.price || parseFloat(formData.price) <= 0) errs.price = 'Valid price in LKR is required.';
    if (formData.countInStock === '' || parseInt(formData.countInStock, 10) < 0) {
      errs.countInStock = 'Stock availability is required.';
    }
    if (!formData.materials.trim()) {
      errs.materials = 'Primary materials are required (e.g. Kaduru wood, organic cotton).';
    }
    if (!formData.description.trim()) {
      errs.description = 'Craft story & technique details are required.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      let payload;

      if (selectedFile) {
        payload = new FormData();
        payload.append('name', formData.name.trim());
        payload.append('category', formData.category);
        payload.append('price', parseFloat(formData.price));
        payload.append('countInStock', parseInt(formData.countInStock, 10));
        payload.append('materials', formData.materials);
        payload.append('dimensions', formData.dimensions);
        payload.append('location', formData.region);
        payload.append('description', formData.description.trim());
        payload.append('image', selectedFile);
      } else {
        const imageUrl = formData.image.trim() || previewImage || samplePresets[0].url;
        payload = {
          name: formData.name.trim(),
          category: formData.category,
          price: parseFloat(formData.price),
          countInStock: parseInt(formData.countInStock, 10),
          materials: formData.materials
            .split(',')
            .map((m) => m.trim())
            .filter(Boolean),
          dimensions: formData.dimensions,
          location: formData.region,
          description: formData.description.trim(),
          image: imageUrl,
          images: [imageUrl],
        };
      }

      if (isEditMode) {
        await productService.update(id, payload);
        toast.success(`"${formData.name}" updated successfully!`);
      } else {
        await productService.create(payload);
        toast.success(`"${formData.name}" published to the marketplace!`);
      }

      setTimeout(() => {
        navigate('/artisan/my-products');
      }, 600);
    } catch (err) {
      const msg = err.message || 'Failed to save creation. Please check your inputs.';
      setServerError(msg);
      toast.error(msg);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Link
        to="/artisan/my-products"
        className="inline-flex items-center gap-2 text-xs font-bold text-brandText-muted hover:text-green transition"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Return to Studio Inventory</span>
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-cream-dark pb-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-terracotta block mb-1">
            {isEditMode ? 'Modify Listing' : 'Studio Catalogue Entry'}
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-black text-green tracking-tight">
            {isEditMode ? 'Edit Handcrafted Creation' : 'List a New Handcrafted Work'}
          </h1>
        </div>
        <p className="text-xs text-brandText-muted max-w-xs text-left sm:text-right">
          Showcase ancestral techniques, materials, and fair-trade pricing to world collectors
        </p>
      </div>

      {toastMessage && (
        <div className="p-3 bg-green text-white text-xs font-bold rounded-2xl shadow-md flex items-center gap-2 animate-fade-in">
          <CheckCircle className="w-4 h-4 text-gold" />
          <span>{toastMessage}</span>
        </div>
      )}

      {serverError && (
        <div className="p-3 bg-rose-50 border border-rose-200 rounded-2xl text-xs text-rose-700 font-medium" role="alert">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8" noValidate>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-cream-dark shadow-sm space-y-5">
            <h2 className="text-base font-serif font-bold text-green border-b border-cream pb-3">
              1. Creation Details & Craft Classification
            </h2>

            <div>
              <label htmlFor="craft-name" className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5">
                Piece Title *
              </label>
              <input
                id="craft-name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Handwoven Dumbara Table Tapestry"
                className={`w-full px-3.5 py-2.5 rounded-xl border bg-white text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 ${
                  errors.name ? 'border-rose-400 focus:ring-rose-400' : 'border-cream-dark focus:ring-terracotta'
                }`}
              />
              {errors.name && <p className="mt-1 text-[11px] text-rose-600 font-medium">{errors.name}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="craft-category" className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5">
                  Heritage Category *
                </label>
                <select
                  id="craft-category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-cream-dark bg-white text-xs text-brandText focus:outline-none focus:ring-1 focus:ring-terracotta cursor-pointer"
                >
                  {categories.map((c) => (
                    <option key={c.id || c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="craft-region" className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5">
                  Origin Region
                </label>
                <select
                  id="craft-region"
                  name="region"
                  value={formData.region}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-cream-dark bg-white text-xs text-brandText focus:outline-none focus:ring-1 focus:ring-terracotta cursor-pointer"
                >
                  <option value="Central Province (Kandy)">Central Province (Kandy)</option>
                  <option value="Central Province (Matale)">Central Province (Matale)</option>
                  <option value="Southern Province (Galle)">Southern Province (Galle)</option>
                  <option value="Southern Province (Ambalangoda)">Southern Province (Ambalangoda)</option>
                  <option value="Western Province (Kalutara)">Western Province (Kalutara)</option>
                  <option value="North Western (Kurunegala)">North Western (Kurunegala)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="craft-price" className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5">
                  Price in LKR (Rs.) *
                </label>
                <input
                  id="craft-price"
                  name="price"
                  type="number"
                  min="1"
                  step="100"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="e.g. 18500"
                  className={`w-full px-3.5 py-2.5 rounded-xl border bg-white text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 ${
                    errors.price ? 'border-rose-400 focus:ring-rose-400' : 'border-cream-dark focus:ring-terracotta'
                  }`}
                />
                {errors.price && <p className="mt-1 text-[11px] text-rose-600 font-medium">{errors.price}</p>}
              </div>

              <div>
                <label htmlFor="craft-stock" className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5">
                  Finished Pieces Available *
                </label>
                <input
                  id="craft-stock"
                  name="countInStock"
                  type="number"
                  min="0"
                  value={formData.countInStock}
                  onChange={handleChange}
                  placeholder="e.g. 5"
                  className={`w-full px-3.5 py-2.5 rounded-xl border bg-white text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 ${
                    errors.countInStock ? 'border-rose-400 focus:ring-rose-400' : 'border-cream-dark focus:ring-terracotta'
                  }`}
                />
                {errors.countInStock && <p className="mt-1 text-[11px] text-rose-600 font-medium">{errors.countInStock}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="craft-materials" className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5">
                Authentic Craft Materials (comma separated) *
              </label>
              <input
                id="craft-materials"
                name="materials"
                type="text"
                value={formData.materials}
                onChange={handleChange}
                placeholder="e.g. 100% Handspun Cotton, Natural Indigo Botanical Dye"
                className={`w-full px-3.5 py-2.5 rounded-xl border bg-white text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 ${
                  errors.materials ? 'border-rose-400 focus:ring-rose-400' : 'border-cream-dark focus:ring-terracotta'
                }`}
              />
              {errors.materials && <p className="mt-1 text-[11px] text-rose-600 font-medium">{errors.materials}</p>}
            </div>

            <div>
              <label htmlFor="craft-dimensions" className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5">
                Dimensions / Sizing (Optional)
              </label>
              <input
                id="craft-dimensions"
                name="dimensions"
                type="text"
                value={formData.dimensions}
                onChange={handleChange}
                placeholder="e.g. 45cm x 45cm (18&quot; x 18&quot;)"
                className="w-full px-3.5 py-2.5 rounded-xl border border-cream-dark bg-white text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 focus:ring-terracotta"
              />
            </div>

            <div>
              <label htmlFor="craft-description" className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5">
                Craft Story, Provenance & Techniques *
              </label>
              <textarea
                id="craft-description"
                name="description"
                rows="4"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe how the piece is crafted, ancestral patterns, pit-loom weaving, or wood curing techniques..."
                className={`w-full px-3.5 py-2.5 rounded-xl border bg-white text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 ${
                  errors.description ? 'border-rose-400 focus:ring-rose-400' : 'border-cream-dark focus:ring-terracotta'
                }`}
              />
              {errors.description && <p className="mt-1 text-[11px] text-rose-600 font-medium">{errors.description}</p>}
            </div>
          </div>

          {/* RIGHT COLUMN: IMAGE UPLOAD & PREVIEW */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-cream-dark shadow-sm space-y-5">
              <h2 className="text-base font-serif font-bold text-green border-b border-cream pb-3">
                2. Studio Photography & Live Preview
              </h2>

              <div className="border-2 border-dashed border-cream-dark hover:border-terracotta rounded-2xl p-6 text-center transition bg-cream/40">
                <input
                  type="file"
                  id="image-file-input"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <label htmlFor="image-file-input" className="cursor-pointer space-y-2 block">
                  <div className="w-10 h-10 rounded-2xl bg-white border border-cream-dark text-terracotta flex items-center justify-center mx-auto shadow-sm">
                    <Upload className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-brandText">
                      {selectedFile ? selectedFile.name : 'Click to upload photo'}
                    </span>
                    <p className="text-[10px] text-brandText-muted mt-0.5">PNG, JPG or WebP up to 5MB</p>
                  </div>
                </label>
              </div>

              <div>
                <label htmlFor="image-url-input" className="block text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-1.5">
                  Or Paste Photography URL
                </label>
                <input
                  id="image-url-input"
                  name="image"
                  type="url"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-cream-dark bg-white text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 focus:ring-terracotta"
                />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-brandText-muted mb-2">
                  Heritage Sample Presets:
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {samplePresets.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setSelectedFile(null);
                        setFormData((prev) => ({ ...prev, image: preset.url }));
                        setPreviewImage(preset.url);
                      }}
                      className="text-[10px] font-semibold text-brandText bg-cream hover:bg-cream-dark border border-cream-dark py-1.5 px-2 rounded-xl text-left truncate transition"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-brandText-muted mb-2">
                  Storefront Card Preview:
                </p>
                <div className="bg-cream/60 rounded-2xl p-3 border border-cream-dark">
                  <div className="relative aspect-square rounded-xl overflow-hidden bg-cream mb-3 border border-cream-dark flex items-center justify-center">
                    {previewImage ? (
                      <img src={previewImage} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <div className="text-center p-4 text-brandText-light space-y-1">
                        <ImageIcon className="w-8 h-8 mx-auto" />
                        <span className="text-[11px] block">No image selected yet</span>
                      </div>
                    )}
                  </div>
                  <span className="text-[9px] font-bold uppercase text-terracotta bg-cream px-2 py-0.5 rounded border border-cream-dark">
                    {formData.category}
                  </span>
                  <p className="font-serif font-bold text-brandText text-xs mt-1 truncate">
                    {formData.name || 'Your Creation Title'}
                  </p>
                  <p className="font-serif font-black text-sm text-green mt-0.5">
                    Rs. {formData.price ? parseInt(formData.price, 10).toLocaleString('en-LK') : '0'}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/artisan/my-products')}
                className="w-1/3 py-3 px-4 rounded-xl border border-cream-dark bg-white hover:bg-cream text-xs font-bold text-brandText transition text-center"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-2/3 py-3 px-6 rounded-xl bg-green hover:bg-green-dark text-white text-xs font-bold uppercase tracking-wider transition shadow-sm active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Saving to Catalogue...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-gold" />
                    <span>{isEditMode ? 'Update Creation' : 'Publish to Storefront'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
