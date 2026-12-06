import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import useSeo from '../hooks/useSeo';
import productService from '../services/productService';
import artisanService from '../services/artisanService';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import ProductCard from '../components/product/ProductCard';
import ReviewList from '../components/product/ReviewList';
import HeritageCertificate from '../components/common/HeritageCertificate';
import { Star, Truck, ShieldCheck, Heart, ArrowLeft, Check, Sparkles, Award, X } from 'lucide-react';

/**
 * ProductDetails Component
 * Complete detail view for a handcrafted piece.
 * 
 * Features:
 * - Image gallery with thumbnail switcher
 * - Dynamic price formatting with CurrencyContext
 * - Master artisan info card with direct workshop link
 * - Quantity selector and accessible Add-to-Cart
 * - Tabbed sections: Description, Materials & Specs, Reviews
 * - Related handcrafted pieces carousel/grid
 */
export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { format } = useCurrency();

  const [product, setProduct] = useState(null);
  const [artisan, setArtisan] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Gallery state
  const [activeImage, setActiveImage] = useState('');
  const [selectedQty, setSelectedQty] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedToast, setAddedToast] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);

  useSeo(
    product?.name || 'Handcrafted Piece',
    product?.description?.slice(0, 155) || 'Authentic Sri Lankan handcrafted piece from verified village artisans.'
  );

  useEffect(() => {
    let active = true;
    setLoading(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    Promise.all([
      productService.getById(id).catch(() => null),
      productService.getAll().catch(() => []),
    ])
      .then(async ([fetchedProduct, allList]) => {
        if (!active) return;
        const list = Array.isArray(allList) ? allList : allList?.products || [];
        const resolvedProduct = fetchedProduct || list[0] || null;
        setProduct(resolvedProduct);
        setActiveImage(resolvedProduct?.image || '');
        setSelectedQty(1);

        if (resolvedProduct) {
          const pid = resolvedProduct._id || resolvedProduct.id;
          const rel = list
            .filter(
              (p) =>
                (p._id || p.id) !== pid &&
                (p.category === resolvedProduct.category ||
                  p.artisanName === resolvedProduct.artisanName)
            )
            .slice(0, 4);
          setRelatedProducts(rel);

          if (resolvedProduct.artisan && typeof resolvedProduct.artisan === 'object') {
            setArtisan(resolvedProduct.artisan);
          } else {
            const artId = resolvedProduct.artisan || resolvedProduct.artisanId;
            const art = artId ? await artisanService.getById(artId) : null;
            if (active) setArtisan(art);
          }
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-96 rounded-3xl bg-cream-dark/60 animate-pulse" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="py-20 text-center space-y-4">
        <h1 className="text-2xl font-serif font-bold text-green">Craft Not Found</h1>
        <Link to="/shop" className="text-xs font-bold text-terracotta hover:underline">
          Return to Shop
        </Link>
      </div>
    );
  }

  const resolvedArtisan = artisan || {
    name: product.artisanName,
    brandName: product.brandName || product.artisanName,
    location: product.location || 'Sri Lanka',
    region: product.location || 'Sri Lanka',
    story: 'Crafted in small batches by a verified Sri Lankan village studio.',
  };

  const handleAddToCart = () => {
    addToCart(product, selectedQty);
    setAddedToast(true);
    toast.success(`Added ${selectedQty} × "${product.name}" to basket!`);
    setTimeout(() => setAddedToast(false), 2000);
  };

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-2 text-xs text-brandText-muted">
          <li>
            <Link to="/" className="hover:text-green">Home</Link>
          </li>
          <li>/</li>
          <li>
            <Link to="/shop" className="hover:text-green">Shop</Link>
          </li>
          <li>/</li>
          <li>
            <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-green">
              {product.category}
            </Link>
          </li>
          <li>/</li>
          <li className="font-semibold text-brandText truncate max-w-xs">{product.name}</li>
        </ol>
      </nav>

      {/* Main Product Showcase Box */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-3xl p-6 md:p-10 border border-cream-dark shadow-sm">
        {/* Left: Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-cream border border-cream-dark shadow-inner">
            <img
              src={activeImage}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-500"
            />
          </div>

          {/* Thumbnail Strip */}
          {product.images && product.images.length > 1 && (
            <div className="flex gap-3" role="tablist" aria-label="Product thumbnails">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all focus-visible:ring-2 focus-visible:ring-terracotta ${
                    activeImage === img
                      ? 'border-green ring-2 ring-green/20'
                      : 'border-cream-dark opacity-70 hover:opacity-100'
                  }`}
                  aria-label={`Thumbnail ${idx + 1}`}
                >
                  <img src={img} alt="Thumbnail preview" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Purchase Details */}
        <div className="flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            {/* Category Tag & Rating */}
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold tracking-widest text-gold bg-green px-3 py-1 rounded-md">
                {product.category}
              </span>

              <div className="flex items-center gap-1.5 text-xs">
                <div className="flex items-center text-gold">
                  <Star className="w-4 h-4 fill-gold" aria-hidden="true" />
                </div>
                <span className="font-bold text-brandText">{product.rating.toFixed(1)}</span>
                <span className="text-brandText-muted">({product.numReviews} reviews)</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl font-serif font-black text-green tracking-tight leading-snug">
              {product.name}
            </h1>

            {/* Artisan Info Card */}
            <Link
              to={`/artisan/${artisan.id}`}
              className="group flex items-center justify-between p-3.5 rounded-2xl bg-cream border border-cream-dark hover:border-green transition"
              title="View artisan biography and workshop creations"
            >
              <div className="flex items-center gap-3">
                <img
                  src={artisan.avatar}
                  alt={artisan.name}
                  className="w-11 h-11 rounded-xl object-cover border border-cream-dark"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="text-xs font-bold text-brandText group-hover:text-green transition">
                      {artisan.brandName}
                    </p>
                    <Sparkles className="w-3 h-3 text-gold" aria-hidden="true" />
                  </div>
                  <p className="text-[11px] text-brandText-muted">
                    By {artisan.name} • {artisan.region || artisan.location}
                  </p>
                </div>
              </div>

              <span className="text-xs font-bold text-terracotta group-hover:underline">
                View Studio &rarr;
              </span>
            </Link>

            {/* Price */}
            <div className="text-3xl font-serif font-black text-brandText">
              {format(product.price)}
            </div>

            {/* Short Description */}
            <p className="text-xs sm:text-sm text-brandText-muted leading-relaxed font-sans">
              {product.description}
            </p>

            {/* Quick Material Highlights */}
            {product.materials && (
              <div className="pt-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-brandText-muted mb-2">
                  Materials Sourced
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.materials.map((mat, i) => (
                    <span
                      key={i}
                      className="text-xs font-semibold bg-cream text-brandText px-3 py-1 rounded-lg border border-cream-dark"
                    >
                      {mat}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Row: Quantity & Add to Cart */}
          <div className="space-y-4 pt-6 border-t border-cream">
            <div className="flex items-center gap-4">
              {/* Quantity Selector */}
              <div
                className="flex items-center border border-cream-dark rounded-2xl overflow-hidden bg-cream"
                aria-label="Select quantity"
              >
                <button
                  onClick={() => setSelectedQty((q) => Math.max(1, q - 1))}
                  className="px-3.5 py-2.5 text-brandText hover:bg-cream-dark font-bold text-sm transition focus-visible:ring-1 focus-visible:ring-terracotta"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="px-4 py-2 text-xs font-bold text-brandText min-w-8 text-center">
                  {selectedQty}
                </span>
                <button
                  onClick={() => setSelectedQty((q) => Math.min(product.countInStock || 10, q + 1))}
                  className="px-3.5 py-2.5 text-brandText hover:bg-cream-dark font-bold text-sm transition focus-visible:ring-1 focus-visible:ring-terracotta"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              {/* Add To Cart Button */}
              <button
                onClick={handleAddToCart}
                className={`flex-1 py-3.5 px-6 rounded-2xl text-xs font-bold uppercase tracking-wider transition shadow-sm active:scale-95 flex items-center justify-center gap-2 focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-terracotta ${
                  addedToast
                    ? 'bg-green text-gold'
                    : 'bg-terracotta hover:bg-terracotta-hover text-white'
                }`}
              >
                <Check className={`w-4 h-4 ${addedToast ? 'inline' : 'hidden'}`} />
                <span>
                  {addedToast
                    ? 'Added to Basket!'
                    : `Add to Cart • ${format(product.price * selectedQty)}`}
                </span>
              </button>

              {/* Wishlist Button */}
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className="p-3.5 rounded-2xl border border-cream-dark hover:border-terracotta transition text-brandText hover:text-terracotta focus-visible:ring-2 focus-visible:ring-terracotta"
                aria-label={isWishlisted ? 'Remove from saved' : 'Save piece to wishlist'}
              >
                <Heart
                  className={`w-5 h-5 ${
                    isWishlisted ? 'fill-terracotta text-terracotta' : 'text-brandText-muted'
                  }`}
                />
              </button>
            </div>

            {/* Ethical Value Assurances */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-brandText-muted">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-green shrink-0" aria-hidden="true" />
                <span>Safe air dispatch from {product.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-green shrink-0" aria-hidden="true" />
                <span>85%+ proceeds directly to artisan family</span>
              </div>
            </div>

            {/* Digital Provenance & QR Certificate Trigger */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setShowCertificate(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-cream hover:bg-cream-dark border border-gold/40 text-xs font-bold text-green transition"
              >
                <Award className="w-4 h-4 text-terracotta" aria-hidden="true" />
                <span>View Heritage Certificate &amp; QR</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Heritage Certificate Modal */}
      {showCertificate && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Heritage Authenticity Certificate"
        >
          <div className="bg-white rounded-3xl max-w-3xl w-full p-5 sm:p-7 relative shadow-2xl my-8">
            <button
              type="button"
              onClick={() => setShowCertificate(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-cream hover:bg-cream-dark text-brandText print:hidden"
              aria-label="Close certificate"
            >
              <X className="w-4 h-4" />
            </button>
            <HeritageCertificate product={product} artisan={resolvedArtisan} />
          </div>
        </div>
      )}

      {/* Tabs Section: Description / Materials / Reviews */}
      <section className="mt-12 bg-white rounded-3xl p-6 md:p-10 border border-cream-dark shadow-sm" aria-labelledby="product-tabs-heading">
        <h2 id="product-tabs-heading" className="sr-only">Product Information Tabs</h2>
        {/* Tab Headers */}
        <div className="flex gap-6 sm:gap-8 border-b border-cream pb-4 mb-6" role="tablist">
          {[
            { id: 'description', label: 'Artisan Story & Provenance' },
            { id: 'materials', label: 'Materials & Dimensions' },
            { id: 'reviews', label: `Collector Reviews (${product.numReviews})` },
          ].map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`text-xs sm:text-sm font-serif font-bold pb-2 transition focus-visible:ring-1 focus-visible:ring-terracotta ${
                activeTab === tab.id
                  ? 'border-b-2 border-terracotta text-terracotta font-black'
                  : 'text-brandText-muted hover:text-brandText'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Description & Story */}
        {activeTab === 'description' && (
          <div className="space-y-4 max-w-3xl text-xs sm:text-sm text-brandText leading-relaxed font-sans">
            <p>{product.description}</p>
            <div className="p-4 bg-cream/70 rounded-2xl border border-cream-dark mt-4">
              <h3 className="font-serif font-bold text-green text-sm mb-1">
                The Heritage Behind the Craft
              </h3>
              <p className="text-xs text-brandText-muted leading-relaxed">
                {resolvedArtisan.story}
              </p>
            </div>
          </div>
        )}

        {/* Tab 2: Materials & Specs */}
        {activeTab === 'materials' && (
          <div className="space-y-4 max-w-2xl text-xs sm:text-sm text-brandText">
            {product.dimensions && (
              <div className="flex items-start gap-4 py-2 border-b border-cream">
                <span className="font-bold text-brandText-muted min-w-32">Dimensions:</span>
                <span className="font-semibold text-brandText">{product.dimensions}</span>
              </div>
            )}

            <div className="flex items-start gap-4 py-2 border-b border-cream">
              <span className="font-bold text-brandText-muted min-w-32">Artisan Workshop:</span>
              <span className="font-semibold text-brandText">{resolvedArtisan.brandName} ({resolvedArtisan.region || resolvedArtisan.location})</span>
            </div>

            <div className="flex items-start gap-4 py-2 border-b border-cream">
              <span className="font-bold text-brandText-muted min-w-32">Stock Availability:</span>
              <span className="font-semibold text-green font-bold">
                {product.countInStock} handcrafted units available
              </span>
            </div>

            {product.materials && (
              <div className="py-2">
                <span className="font-bold text-brandText-muted block mb-2">Natural Components:</span>
                <ul className="list-disc list-inside space-y-1 text-xs text-brandText-muted">
                  {product.materials.map((m, idx) => (
                    <li key={idx}>{m}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Customer Reviews */}
        {activeTab === 'reviews' && (
          <ReviewList productId={product._id || product.id} />
        )}
      </section>

      {/* Related Products Carousel / Grid */}
      {relatedProducts.length > 0 && (
        <section className="mt-16" aria-labelledby="related-products-heading">
          <div className="flex items-center justify-between mb-8">
            <h2 id="related-products-heading" className="text-2xl font-serif font-black text-green tracking-tight">
              Related Masterworks
            </h2>
            <Link to="/shop" className="text-xs font-bold text-terracotta hover:underline">
              Explore All &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relProduct) => (
              <ProductCard key={relProduct._id || relProduct.id} product={relProduct} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
