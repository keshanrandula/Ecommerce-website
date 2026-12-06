import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ShoppingBag, Heart, Star, Check } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useCurrency } from '../../context/CurrencyContext';

/**
 * ProductCard Component
 * Reusable product card with premium boutique aesthetics.
 * 
 * Features:
 * - High-resolution handcrafted piece image with hover zoom
 * - Category badge and interactive wishlist toggle
 * - Playfair Display serif title with link to product details
 * - Artisan lineage attribution and geographic location
 * - Live currency formatting (LKR / USD) via CurrencyContext
 * - Accessible, interactive Add-to-Cart action
 * 
 * @param {Object} props.product - Handcrafted product data object
 */
export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { format } = useCurrency();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAddedToast, setIsAddedToast] = useState(false);

  const handleAddToCart = () => {
    addToCart(product, 1);
    setIsAddedToast(true);
    toast.success(`Added "${product.name}" to your basket!`);
    setTimeout(() => setIsAddedToast(false), 1800);
  };

  return (
    <article className="group bg-white rounded-2xl border border-cream-dark overflow-hidden hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between relative">
      <div>
        {/* Photo Container */}
        <div className="relative aspect-[4/3] bg-cream overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />

          {/* Category Pill Tag */}
          <span className="absolute bottom-2.5 left-2.5 bg-green-dark/85 backdrop-blur-md text-gold text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md border border-gold/20 shadow-sm">
            {product.category}
          </span>

          {/* Wishlist Button */}
          <button
            onClick={() => {
              const next = !isWishlisted;
              setIsWishlisted(next);
              toast.info(next ? `Saved "${product.name}" to wishlist` : 'Removed from wishlist');
            }}
            className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-cream/90 backdrop-blur-sm flex items-center justify-center text-brandText hover:text-terracotta transition shadow-sm focus-visible:ring-2 focus-visible:ring-terracotta"
            aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                isWishlisted ? 'fill-terracotta text-terracotta' : 'text-brandText-muted'
              }`}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Content Section */}
        <div className="p-4 space-y-1.5">
          {/* Star Rating summary */}
          <div className="flex items-center gap-1.5 text-xs text-gold">
            <div className="flex items-center">
              <Star className="w-3.5 h-3.5 fill-gold text-gold" aria-hidden="true" />
            </div>
            <span className="font-bold text-[11px] text-brandText">{Number(product.rating || 5).toFixed(1)}</span>
            <span className="text-[10px] text-brandText-muted">({product.numReviews ?? 0})</span>
          </div>

          {/* Product Title */}
          <Link to={`/product/${product._id || product.id}`} className="block focus-visible:ring-1 focus-visible:ring-terracotta rounded">
            <h3 className="font-serif font-bold text-brandText text-sm sm:text-base hover:text-terracotta transition line-clamp-1">
              {product.name}
            </h3>
          </Link>

          {/* Artisan & Region Attribution */}
          <p className="text-[11px] text-brandText-muted font-sans">
            By <span className="font-medium text-brandText">{product.artisanName}</span> • {product.location || 'Sri Lanka'}
          </p>
        </div>
      </div>

      {/* Footer: Price & Add to Cart */}
      <div className="p-4 pt-0 flex items-center justify-between border-t border-cream mt-2">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-wider text-brandText-light block">
            Craft Price
          </span>
          <span className="text-base font-serif font-black text-brandText">
            {format(product.price)}
          </span>
        </div>

        <button
          onClick={handleAddToCart}
          className={`h-9 px-3.5 rounded-full flex items-center gap-1.5 text-xs font-bold transition-all duration-200 shadow-sm hover:-translate-y-0.5 active:scale-95 focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-terracotta ${
            isAddedToast
              ? 'bg-green text-gold scale-105'
              : 'bg-terracotta hover:bg-terracotta-hover text-white'
          }`}
          aria-label={`Add ${product.name} to cart`}
        >
          {isAddedToast ? (
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          <span>{isAddedToast ? 'Added!' : 'Add'}</span>
        </button>
      </div>
    </article>
  );
}
